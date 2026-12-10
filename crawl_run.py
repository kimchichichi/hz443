#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""크롤 메인 루프: 학교 순회 · 저장 · 이메일."""

from __future__ import annotations

import time
from datetime import datetime

from crawl_claude_extract import extract_with_claude
from crawl_logging import log
from crawl_pipeline import (
    HASH_FILE,
    LOG_FILE,
    OUTPUT_FILE,
    UNIVERSITIES_FILE,
    apply_fee_refundable_keyword_hint,
    detect_changes,
    fetch_text,
    find_pdf_links,
    load_json,
    save_json,
    send_email,
)


# ══════════════════════════════════════════════════
# 헤더 · 입력 로드 · 카운터 초기화
# ══════════════════════════════════════════════════


def _log_run_header(start_time: datetime) -> None:
    log("=" * 60)
    log("독일 음대 입시 크롤링 파이프라인 시작")
    log(f"실행 시각: {start_time.strftime('%Y-%m-%d %H:%M:%S')}")
    log("=" * 60)


def _load_pipeline_inputs() -> tuple[dict, list, dict] | None:
    """universities.json + page_hashes.json 로드. 형식 오류 시 None."""
    data = load_json(UNIVERSITIES_FILE)
    if not data or "universities" not in data:
        log("universities.json 파일 없음 또는 형식 오류!", "ERR")
        return None

    universities = data["universities"]
    prev_hashes = load_json(HASH_FILE)
    return data, universities, prev_hashes


def _init_results(total: int) -> dict:
    return {
        "total": total,
        "success": 0,
        "changed": 0,
        "failed": 0,
        "skipped": 0,
    }


# ══════════════════════════════════════════════════
# 학교 1개 처리 + AI 추출
# ══════════════════════════════════════════════════


def _process_school(
    i: int,
    total: int,
    school: dict,
    prev_hashes: dict,
    curr_hashes: dict,
    results: dict,
    changed_schools: list,
    crawl_meta: dict,
) -> None:
    """학교 한 곳: 크롤링 → 변경 감지 → PDF → AI → 메타데이터 갱신."""
    sid = school["id"]
    name = school["name"]
    city = school["city"]
    burl = school["bewerbung_url"]

    log(f"\n[{i:02d}/{total}] {name} ({city})")
    log(f"  URL: {burl}")

    # 1단계: 페이지 크롤링
    text = fetch_text(burl)
    if not text:
        log("  크롤링 실패 — 건너뜀", "WARN")
        results["failed"] += 1
        crawl_meta[str(sid)] = {
            "name": name,
            "city": city,
            "url": burl,
            "crawl_status": "failed",
            "last_crawled": datetime.now().isoformat(),
            "page_changed": None,
        }
        time.sleep(2)
        return

    log(f"  본문 {len(text)}자 추출", "OK")
    results["success"] += 1

    # 2단계: 변경 감지
    changed, curr_hash = detect_changes(sid, burl, text, prev_hashes)
    curr_hashes[f"{sid}_{burl}"] = curr_hash

    if changed:
        log(f"  페이지 변경 감지!", "CHANGE")
        results["changed"] += 1
    else:
        log("  변경 없음")

    # 3단계: PDF 링크 수집(기존 수동·이전 크롤 URL과 합집합, 중복 제거, 최대 10개)
    pdfs = find_pdf_links(burl)
    existing_pdf = school.get("pdf_links") or []
    merged_pdf = list(dict.fromkeys([*existing_pdf, *pdfs]))[:10]
    school["pdf_links"] = merged_pdf
    if pdfs:
        log(f"  PDF 이번에 {len(pdfs)}개 발견 → 저장 {len(merged_pdf)}개 (첫 URL {pdfs[0][:55]}...)", "OK")

    # 4단계: AI로 정보 추출
    ai_data = _run_ai_extraction(school, text, changed, results, changed_schools)

    # 5단계: AI가 비운 fee_refundable만 본문 키워드로 좁게 보충(Gebühr 미문구 시 None 유지)
    apply_fee_refundable_keyword_hint(school, text)

    crawl_meta[str(sid)] = {
        "name": name,
        "city": city,
        "url": burl,
        "crawl_status": "success",
        "last_crawled": datetime.now().isoformat(),
        "page_changed": changed,
        "pdf_links_found": pdfs,
        "ai_extracted_data": ai_data,
    }

    # 요청 간격 (서버 부하 방지)
    time.sleep(2)


def _run_ai_extraction(
    school: dict,
    text: str,
    changed: bool,
    results: dict,
    changed_schools: list,
) -> dict | None:
    """변경됐을 때만 Claude 참고 추출을 실행하고 결과를 로그용으로 반환."""
    if not changed:
        log("  변경 없음 → AI 참고 추출 건너뜀")
        results["skipped"] += 1
        return None

    log("  AI 정보 추출 중...")
    # 첫 번째 악기로 대표 추출 (악기별 상세는 별도 파이프라인)
    instrument = (
        school.get("instruments", ["전공"])[0] if school.get("instruments") else "전공"
    )
    ai_data = extract_with_claude(text, school["name"], instrument, {})

    if not ai_data:
        return None

    log(f"  AI 추출 완료 (신뢰도: {ai_data.get('데이터_신뢰도', '?')})", "OK")

    if changed:
        changed_schools.append({
            "name": school["name"],
            "city": school["city"],
            "url": school["bewerbung_url"],
            "changed_fields": "페이지 변경 감지 → AI 재추출 완료",
        })
    return ai_data


# ══════════════════════════════════════════════════
# 저장 · 요약 · 이메일
# ══════════════════════════════════════════════════


def _save_pipeline_outputs(
    data: dict,
    universities: list,
    curr_hashes: dict,
    start_time: datetime,
    results: dict,
    changed_schools: list,
    crawl_meta: dict,
) -> None:
    """universities.json · page_hashes.json · crawl_log.json 저장."""
    data["last_updated"] = datetime.now().strftime("%Y-%m-%d")
    data["universities"] = universities
    save_json(data, OUTPUT_FILE)

    save_json(curr_hashes, HASH_FILE)

    log_data = {
        "run_at": start_time.isoformat(),
        "results": results,
        "changed": [c["name"] for c in changed_schools],
        "schools": crawl_meta,
        "duration_sec": (datetime.now() - start_time).seconds,
    }
    save_json(log_data, LOG_FILE)


def _log_summary(results: dict) -> None:
    log("\n" + "=" * 60)
    log(f"크롤링 완료!")
    log(
        f"  총: {results['total']} | 성공: {results['success']} | 변경: {results['changed']} | 실패: {results['failed']}"
    )
    log("=" * 60)


def _dispatch_email(changed_schools: list, results: dict) -> None:
    if changed_schools or results["failed"] > 0:
        send_email(changed_schools, results)
    else:
        log("변경 없음 → 이메일 발송 건너뜀")


# ══════════════════════════════════════════════════
# 오케스트레이터
# ══════════════════════════════════════════════════


def run():
    """universities.json 기준 전체 학교 크롤 → 해시 비교 → AI 참고 추출 → 저장"""
    start_time = datetime.now()
    _log_run_header(start_time)

    inputs = _load_pipeline_inputs()
    if inputs is None:
        return
    data, universities, prev_hashes = inputs

    curr_hashes: dict = {}
    changed_schools: list = []
    crawl_meta: dict = {}
    results = _init_results(len(universities))

    total = len(universities)
    for i, school in enumerate(universities, 1):
        _process_school(
            i, total, school, prev_hashes, curr_hashes, results, changed_schools, crawl_meta
        )

    _save_pipeline_outputs(
        data, universities, curr_hashes, start_time, results, changed_schools, crawl_meta
    )
    _log_summary(results)
    _dispatch_email(changed_schools, results)
