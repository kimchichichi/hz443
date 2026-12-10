#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
부분확인(data_status == '부분확인') 학교를 대상으로,
사용자 대면 필드 중 빈 칸 개수와 검증 우선순위를 출력한다.

universities.json은 읽기만 하며 수정하지 않는다.
"""

from __future__ import annotations

import json
from pathlib import Path
from urllib.parse import urlparse

# sync_html_data.transform_school 기준 사용자 대면 필드 (메타 제외)
TRACKED_FIELDS = [
    "deadline_winter",
    "deadline_summer",
    "deadline_winter_start",
    "deadline_summer_start",
    "deadline_note",
    "audition_dates",
    "semester",
    "lang_level",
    "lang_text",
    "lang_timing",
    "lang_timing_text",
    "portal",
    "portal_type",
    "method_text",
    "fee",
    "fee_refundable",
    "fee_note",
    "round1_type",
    "round1_text",
    "round1_detail",
    "round2_required",
    "round2_note",
    "repertoire",
    "docs_common",
    "docs_master",
    "pdf_links",
    "note",
]

FIELD_LABEL_KO = {
    "deadline_winter": "겨울학기 마감일",
    "deadline_summer": "여름학기 마감일",
    "deadline_winter_start": "겨울학기 지원 시작",
    "deadline_summer_start": "여름학기 지원 시작",
    "deadline_note": "마감 예외·비고",
    "audition_dates": "실기시험일",
    "semester": "입학가능 학기",
    "lang_level": "언어조건 레벨",
    "lang_text": "언어조건 상세",
    "lang_timing": "언어증명 제출 시점",
    "lang_timing_text": "언어 제출 시점 설명",
    "portal": "지원 플랫폼(표시명)",
    "portal_type": "포털 유형",
    "method_text": "지원 방식 설명",
    "fee": "지원비",
    "fee_refundable": "지원비 환불 가능",
    "fee_note": "지원비 비고",
    "round1_type": "1차 전형 방식",
    "round1_text": "1차 전형 설명",
    "round1_detail": "1차 전형 상세",
    "round2_required": "2차 실기 필수과목",
    "round2_note": "2차 실기 비고",
    "repertoire": "실기곡 요구사항",
    "docs_common": "제출서류(공통)",
    "docs_master": "제출서류(마스터)",
    "pdf_links": "PDF 링크 목록",
    "note": "기타 비고",
}

LIST_FIELDS = frozenset({"round2_required", "docs_common", "docs_master", "pdf_links"})

# 지은님 검증 시간이 가장 크게 줄어드는 필드에 가중치를 둔다.
FIELD_PRIORITY = {
    "deadline_winter": 5,
    "deadline_summer": 5,
    "deadline_winter_start": 3,
    "deadline_summer_start": 3,
    "audition_dates": 4,
    "lang_level": 5,
    "lang_text": 4,
    "lang_timing": 5,
    "lang_timing_text": 4,
    "portal": 4,
    "portal_type": 4,
    "method_text": 3,
    "fee": 4,
    "fee_refundable": 2,
    "fee_note": 2,
    "round1_type": 5,
    "round1_text": 4,
    "round1_detail": 3,
    "round2_required": 3,
    "round2_note": 2,
    "repertoire": 4,
    "docs_common": 4,
    "docs_master": 3,
    "pdf_links": 2,
    "deadline_note": 2,
    "semester": 2,
    "note": 1,
}

QUICK_WIN_FIELDS = {
    "deadline_winter_start",
    "deadline_summer_start",
    "fee_refundable",
    "fee_note",
    "deadline_note",
    "pdf_links",
}

DEEP_CHECK_FIELDS = {
    "audition_dates",
    "round1_detail",
    "round2_required",
    "round2_note",
    "repertoire",
    "docs_common",
    "docs_master",
}


def field_is_missing(field: str, value) -> bool:
    """플랜 규칙: 스칼라는 None만, 리스트는 None 또는 [], fee_refundable은 None만 미확인."""
    if field == "fee_refundable":
        return value is None
    if field in LIST_FIELDS:
        return value is None or value == []
    return value is None


def priority_score(missing: list[str]) -> int:
    """빈 필드의 중요도 점수를 합산한다."""
    return sum(FIELD_PRIORITY.get(field, 1) for field in missing)


def verification_type(missing: list[str]) -> str:
    """검증 난이도를 빠른 확인/원문 정독으로 나눈다."""
    if any(field in DEEP_CHECK_FIELDS for field in missing):
        return "PDF·전공별 원문 정독"
    if any(field in QUICK_WIN_FIELDS for field in missing):
        return "공식 지원 페이지 빠른 확인"
    return "기본 정보 재확인"


def short_domain(url: str | None) -> str:
    """긴 URL 대신 도메인만 요약해서 표에 넣는다."""
    if not url:
        return "-"
    parsed = urlparse(url)
    return parsed.netloc or url


def main() -> None:
    root = Path(__file__).resolve().parent
    path = root / "universities.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    universities = data.get("universities", [])

    partial = [s for s in universities if s.get("data_status") == "부분확인"]
    rows: list[dict] = []
    field_counts = {field: 0 for field in TRACKED_FIELDS}

    for s in partial:
        missing_names: list[str] = []
        for f in TRACKED_FIELDS:
            if field_is_missing(f, s.get(f)):
                missing_names.append(f)
                field_counts[f] += 1
        cnt = len(missing_names)
        rows.append({
            "id": s.get("id", -1),
            "name": s.get("name", "?"),
            "city": s.get("city", "?"),
            "count": cnt,
            "score": priority_score(missing_names),
            "missing": missing_names,
            "url": s.get("bewerbung_url"),
            "domain": short_domain(s.get("bewerbung_url")),
            "type": verification_type(missing_names),
        })

    rows.sort(key=lambda r: (-r["score"], -r["count"], r["id"]))

    total_missing = sum(row["count"] for row in rows)

    print("# 부분확인 학교 null 보강 리포트\n")
    print(f"- 대상: 부분확인 학교 {len(partial)}개")
    print(f"- 빈 필드 합계: {total_missing}개")
    print("- 정렬 기준: 중요도 점수 → 빈 칸 수 → 학교 id")
    print("- 규칙: 확인 안 된 값은 계속 null, 공식 원문 확인 후에만 입력\n")

    print("## 1. 오늘 먼저 볼 학교 TOP 5\n")
    print("| 순위 | id | 학교명 | city | 빈 칸 | 점수 | 검증 방식 | 공식 도메인 |")
    print("|---:|---:|---|---|---:|---:|---|---|")
    for rank, row in enumerate(rows[:5], start=1):
        print(
            f"| {rank} | {row['id']} | {row['name']} | {row['city']} | "
            f"{row['count']} | {row['score']} | {row['type']} | {row['domain']} |"
        )

    print("\n## 2. 필드별 빈도 TOP 12\n")
    print("| 순위 | 필드 | 한글 라벨 | 빈 학교 수 |")
    print("|---:|---|---|---:|")
    field_rows = [
        (field, count)
        for field, count in field_counts.items()
        if count > 0
    ]
    field_rows.sort(key=lambda item: (-item[1], -FIELD_PRIORITY.get(item[0], 1), item[0]))
    for rank, (field, count) in enumerate(field_rows[:12], start=1):
        print(f"| {rank} | `{field}` | {FIELD_LABEL_KO.get(field, field)} | {count} |")

    print("\n## 3. 학교별 빈 필드 상세\n")
    for row in rows:
        print(
            f"### [{row['id']}] {row['name']} ({row['city']})"
            f" — 빈 칸 {row['count']}개 / 점수 {row['score']}"
        )
        print(f"- 공식 지원 페이지: {row['url'] or '미확인'}")
        print(f"- 추천 검증 방식: {row['type']}")
        missing = row["missing"]
        if not missing:
            print("- 빈 필드: 없음")
        else:
            print("- 빈 필드:")
            for f in missing:
                ko = FIELD_LABEL_KO.get(f, f)
                print(f"  - `{f}` — {ko}")
        print()

    print("## 4. 검증 메모")
    print("- `fee_refundable`은 환불 가능 여부가 공식적으로 확인되지 않으면 null 유지.")
    print("- `round1_detail`, `round2_note`, `repertoire`는 전공별 PDF에서 갈리는 경우가 많아 원문 정독 대상으로 분류.")
    print("- `deadline_*_start`는 포털 오픈일이 없으면 null, 명시적으로 기간이 없다고 확인되면 \"없음\" 입력.")


if __name__ == "__main__":
    main()
