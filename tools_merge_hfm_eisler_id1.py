#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
hfm_eisler_parsed.json 결과를 universities.json id=1 레퍼토리 객체로 병합한다.
Junior Scholars 학제 블록은 생략한다.
"""

from __future__ import annotations

import json
from pathlib import Path

SKIP_DEGREES = {"Junior Scholars"}
JSON_PATH = Path("universities.json")
SRC_PATH = Path("hfm_eisler_parsed.json")


def prune_degrees(branch: dict) -> dict[str, object]:
    return {deg: blob for deg, blob in branch.items() if deg not in SKIP_DEGREES}


def main() -> None:
    with SRC_PATH.open(encoding="utf-8") as f:
        raw = json.load(f)

    pattern = raw.pop("출처_패턴")

    repertoire: dict[str, object] = {
        "출처": pattern
        + " — 목록 페이지: https://www.hfm-berlin.de/en/application/our-study-programmes/",
        "비고": "각 전공 키는 영문 페이지 Pre-selection(Requirements Recordings, Requirements Repertoire) 및 Audition Exam Programme(Audition Programme) 블록을 그대로 옮긴 구조이다; Junior Scholars 블록은 카드 전공 목록에 없어 제외. 언어별 학사 요건 등 General Information 표의 내용은 여기 포함하지 않는다.",
    }

    for ko_name, pack in raw.items():
        학제별 = pack.get("학제별")
        if not isinstance(학제별, dict):
            continue
        repertoire[ko_name] = prune_degrees(학제별)

    with JSON_PATH.open(encoding="utf-8") as f:
        data = json.load(f)

    touched = False
    for uni in data.get("universities", []):
        if uni.get("id") == 1:
            uni["repertoire"] = repertoire
            touched = True
            break

    if not touched:
        raise SystemExit("id=1 항목을 찾지 못함.")

    with JSON_PATH.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")

    print("updated universities.json id=1 repertoire keys:", len(repertoire))


if __name__ == "__main__":
    main()
