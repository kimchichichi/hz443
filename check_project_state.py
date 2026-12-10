#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
작업 전후 프로젝트 상태를 빠르게 확인하는 스크립트.

역할:
  1. universities.json 문법과 학교 수 확인
  2. data_status 개수 자동 집계
  3. 보호 파일의 git 변경 여부 표시

파일을 수정하지 않고 읽기만 한다.
"""

from __future__ import annotations

import json
import subprocess
from collections import Counter
from pathlib import Path


PROTECTED_PATHS = (
    "universities.json",
    "AGENTS.md",
    "docs/",
    ".github/workflows/crawl.yml",
    "snapshots/",
)


def load_universities(path: Path) -> dict:
    """universities.json을 읽고 기본 구조를 검사한다."""
    data = json.loads(path.read_text(encoding="utf-8"))
    if "universities" not in data or not isinstance(data["universities"], list):
        raise ValueError("universities 배열이 없습니다.")
    return data


def get_git_status() -> list[str]:
    """git status --short 결과를 줄 단위로 가져온다."""
    result = subprocess.run(
        ["git", "status", "--short"],
        check=True,
        text=True,
        capture_output=True,
    )
    return [line for line in result.stdout.splitlines() if line.strip()]


def is_protected_change(status_line: str) -> bool:
    """git status 한 줄이 보호 경로에 해당하는지 확인한다."""
    path = status_line[3:].strip()
    if " -> " in path:
        path = path.split(" -> ", 1)[1].strip()
    return any(path == p.rstrip("/") or path.startswith(p) for p in PROTECTED_PATHS)


def main() -> None:
    root = Path(__file__).resolve().parent
    data = load_universities(root / "universities.json")
    universities = data["universities"]
    counts = Counter(s.get("data_status", "미확인") for s in universities)

    print("# 프로젝트 상태 확인\n")
    print(f"- 학교 수: {len(universities)}")
    print(f"- 확인됨: {counts.get('확인됨', 0)}")
    print(f"- 부분확인: {counts.get('부분확인', 0)}")
    print(f"- 미확인: {counts.get('미확인', 0)}")

    status_lines = get_git_status()
    protected = [line for line in status_lines if is_protected_change(line)]

    print("\n## 보호 파일 변경")
    if not protected:
        print("- 보호 파일 변경 없음")
    else:
        for line in protected:
            print(f"- {line}")

    print("\n## 전체 git 변경 수")
    print(f"- {len(status_lines)}개")


if __name__ == "__main__":
    main()
