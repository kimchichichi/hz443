#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
╔══════════════════════════════════════════════════════════════════╗
║   부분확인 학교 심화 크롤 — crawl_partial.py                       ║
║                                                                  ║
║   대상: universities.json 의 data_status == "부분확인" 학교        ║
║   동작: 메인 + 하위 페이지 + PDF 코퍼스 → Claude 참고 추출          ║
║         → crawl_log.json에만 기록                                  ║
║                                                                  ║
║   실행:  python crawl_partial.py                                  ║
║                                                                  ║
║   주의: data_status 자체는 변경하지 않음 (지은님 수동 승격 규칙).    ║
╚══════════════════════════════════════════════════════════════════╝
"""

from __future__ import annotations

import time
from datetime import datetime

from crawl_claude_extract import extract_with_claude
from crawl_deep_fetch import deep_crawl_school
from crawl_logging import log
from crawl_pipeline import (
    LOG_FILE,
    UNIVERSITIES_FILE,
    load_json,
    save_json,
)

# 학교 사이클 사이 휴식 (서버 부하 방지 — CLAUDE_CRAWLER.md 규칙)
SCHOOL_SLEEP = 2

# data_status가 이 값인 학교만 대상
TARGET_STATUS = "부분확인"


def _missing_candidate_keys(school: dict) -> list[str]:
    """AI 참고 추출 전에 비어있는 후보 키를 반환한다."""
    target_keys = [
        "degrees", "deadline_winter_start", "deadline_winter",
        "deadline_summer_start", "deadline_summer", "deadline_note",
        "audition_dates", "semester", "lang_level", "lang_text",
        "lang_timing", "lang_timing_text", "method_text", "portal",
        "fee", "round1_type", "round1_text", "round2_required",
        "repertoire", "note",
    ]
    empty = []
    for k in target_keys:
        v = school.get(k)
        if v is None or v in ("미확인", "unknown", "", []):
            empty.append(k)
    return empty

def _process_one(idx: int, total: int, school: dict, summary: list[dict]) -> None:
    """학교 1곳: 심화 크롤 → AI 참고 추출 → 로그 요약."""
    sid = school.get("id")
    name = school.get("name", "?")
    city = school.get("city", "?")

    log("")
    log(f"[{idx:02d}/{total}] (id={sid}) {name} ({city})")

    # 메모용: 참고 추출 전에 비어있던 칸들
    pre_empty = _missing_candidate_keys(school)
    log(f"  비어있는 후보 필드 {len(pre_empty)}개")

    # 1) 심화 코퍼스 수집
    corpus = deep_crawl_school(school)
    if not corpus:
        log("  코퍼스 비어있음 → 건너뜀", "WARN")
        summary.append({
            "id": sid, "name": name, "missing_candidates": pre_empty, "status": "no_corpus",
        })
        return

    # 2) Claude 추출 (악기 1개를 대표로 — 기존 패턴 그대로)
    instrument = (
        school.get("instruments", ["전공"])[0] if school.get("instruments") else "전공"
    )
    log("  Claude로 정보 추출 중...")
    ai_data = extract_with_claude(corpus, name, instrument, {})

    if not ai_data:
        log("  AI 결과 없음 (API 키 미설정이거나 응답 실패)", "WARN")
        summary.append({
            "id": sid, "name": name, "missing_candidates": pre_empty, "status": "no_ai",
        })
        return

    log("  AI 참고 추출 완료 — universities.json에는 자동 반영하지 않음", "OK")

    summary.append({
        "id": sid,
        "name": name,
        "city": city,
        "missing_candidates": pre_empty,
        "ai_extracted_data": ai_data,
        "ai_confidence": ai_data.get("데이터_신뢰도"),
        "status": "ok",
    })


def run() -> None:
    start = datetime.now()
    log("=" * 60)
    log("부분확인 학교 심화 크롤 시작")
    log(f"실행 시각: {start.strftime('%Y-%m-%d %H:%M:%S')}")
    log("=" * 60)

    data = load_json(UNIVERSITIES_FILE)
    if not data or "universities" not in data:
        log("universities.json 형식 오류 또는 없음", "ERR")
        return

    universities = data["universities"]
    targets = [s for s in universities if s.get("data_status") == TARGET_STATUS]
    log(f"대상 학교: {len(targets)}개 (전체 {len(universities)}개 중 '{TARGET_STATUS}')")
    if not targets:
        log("부분확인 학교 없음 → 종료")
        return

    summary: list[dict] = []
    total = len(targets)
    for i, school in enumerate(targets, 1):
        _process_one(i, total, school, summary)
        time.sleep(SCHOOL_SLEEP)

    # 5) crawl_log.json 에 partial_run 키로 기록 (기존 정기 로그 형식과 분리)
    existing_log = load_json(LOG_FILE) or {}
    if not isinstance(existing_log, dict):
        # 기존 로그가 dict가 아니면(과거 형식) 새 dict로 시작
        existing_log = {}
    existing_log["partial_run"] = {
        "run_at": start.isoformat(),
        "duration_sec": (datetime.now() - start).seconds,
        "target_status": TARGET_STATUS,
        "targets": total,
        "results": summary,
    }
    save_json(existing_log, LOG_FILE)

    # 6) 콘솔 요약
    log("")
    log("=" * 60)
    log("심화 크롤 완료")
    no_corpus = sum(1 for s in summary if s.get("status") == "no_corpus")
    no_ai = sum(1 for s in summary if s.get("status") == "no_ai")
    log(f"  대상: {total} | 코퍼스 실패: {no_corpus} | AI 미수행: {no_ai}")
    log("=" * 60)
    log("다음 단계: crawl_log.json의 partial_run 결과를 참고해")
    log("           공식 원문 확인 후 필요한 필드만 직접 반영하세요.")


if __name__ == "__main__":
    run()
