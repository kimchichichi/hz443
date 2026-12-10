#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Claude API로 크롤 텍스트에서 입시 정보 JSON 추출.
추출 결과는 참고용이며, 크롤러는 universities.json에 자동 병합하지 않는다.
"""

from __future__ import annotations

import json
import os
import re

import requests

from crawl_logging import log

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "").strip()
ANTHROPIC_HEADERS = {
    "x-api-key": ANTHROPIC_API_KEY,
    "anthropic-version": "2023-06-01",
    "content-type": "application/json",
}

CLAUDE_MODEL = "claude-3-5-sonnet-20241022"


def build_extraction_prompt(
    raw_text: str,
    school_name: str,
    instrument: str,
    existing_data: dict,
) -> str:
    """Claude에게 보낼 사용자 프롬프트 문자열 생성"""
    existing_str = (
        json.dumps(existing_data, ensure_ascii=False, indent=2) if existing_data else "없음"
    )
    return f"""
너는 독일 음대 입시 전문가다. 아래 텍스트를 분석하여 {school_name}의 {instrument} 전공 입시 정보를 추출해라.

기존 데이터 (변경 여부 비교용):
{existing_str}

크롤링된 텍스트:
{raw_text}

다음 JSON 형식으로만 답해라. 확인된 정보만 채우고, 텍스트에 없으면 반드시 null로 남겨라. 절대 추측하지 마라.

{{
  "학위": ["Bachelor", "Master", "Konzertexamen"] 중 해당하는 것들 또는 null,
  "지원시작일_겨울": "예: 2월 15일" 또는 null,
  "지원마감일_겨울": "예: 4월 8일" 또는 null,
  "지원시작일_여름": "예: 10월 1일" 또는 null,
  "지원마감일_여름": "예: 11월 8일" 또는 null,
  "마감일_예외": "예: Master 성악은 12월 31일" 또는 null,
  "실기시험일": "예: 6월 8~13일" 또는 null,
  "입학가능학기": "겨울만" 또는 "겨울·여름" 또는 null,
  "언어조건_레벨": "없음" 또는 "A2" 또는 "B1" 또는 "B2" 또는 "C1" 또는 "TestDaF TDN3" 또는 "DSH-1" 또는 null,
  "언어조건_상세": "구체적 설명" 또는 null,
  "언어조건_제출시점": "지원전" 또는 "조건부" 또는 "등록전" 또는 "없음" 또는 null,
  "언어조건_제출시점_설명": "구체적 설명" 또는 null,
  "지원방식": "온라인" 또는 "우편" 또는 "온라인+우편" 또는 null,
  "지원플랫폼": "muvac" 또는 "BEMUS" 또는 "자체포털" 또는 구체적 URL 또는 null,
  "지원비": "예: 60 EUR" 또는 null,
  "지원비_환불": true 또는 false 또는 null,
  "1차전형방식": "영상" 또는 "서류" 또는 "영상+서류" 또는 "없음(바로현장)" 또는 null,
  "1차전형_상세": "구체적 설명" 또는 null,
  "2차실기_필수과목": ["청음", "화성법", "피아노부전공"] 해당하는 것들 또는 null,
  "실기곡_요구사항": "구체적 레파토어 요구사항" 또는 null,
  "제출서류": ["신분증", "영상링크", "자기소개서"] 등 또는 null,
  "비고": "기타 중요 정보" 또는 null,
  "데이터_신뢰도": "확인됨" 또는 "부분확인" 또는 "미확인"
}}

JSON만 출력. 설명 없이.
"""


def call_claude_messages_api(prompt: str, timeout: int = 40) -> str:
    """메시지 API 호출 후 응답 본문 텍스트 반환"""
    resp = requests.post(
        "https://api.anthropic.com/v1/messages",
        headers=ANTHROPIC_HEADERS,
        json={
            "model": CLAUDE_MODEL,
            "max_tokens": 1500,
            "messages": [{"role": "user", "content": prompt}],
        },
        timeout=timeout,
    )
    resp.raise_for_status()
    return resp.json()["content"][0]["text"].strip()


def parse_ai_json(raw: str) -> dict:
    """펜스 제거 후 JSON 파싱"""
    cleaned = re.sub(r"```json|```", "", raw).strip()
    return json.loads(cleaned)


def extract_with_claude(
    raw_text: str,
    school_name: str,
    instrument: str,
    existing_data: dict,
) -> dict:
    """
    Claude API에 크롤링된 텍스트를 보내서
    구조화된 입시 정보 JSON으로 추출.
    기존 데이터를 함께 보내서 변경된 항목만 업데이트.
    """
    if not ANTHROPIC_API_KEY:
        log("ANTHROPIC_API_KEY 없음 → AI 추출 건너뜀", "WARN")
        return {}

    prompt = build_extraction_prompt(raw_text, school_name, instrument, existing_data)

    try:
        raw = call_claude_messages_api(prompt)
        return parse_ai_json(raw)
    except json.JSONDecodeError as e:
        log(f"AI 응답 JSON 파싱 실패: {e}", "ERR")
        return {}
    except requests.exceptions.HTTPError as e:
        # Anthropic의 실제 오류 메시지(잔액 부족·모델 deprecated 등)까지 출력
        body = ""
        try:
            body = e.response.text[:300] if e.response is not None else ""
        except Exception:
            pass
        log(f"Claude API HTTP 오류: {e} | body: {body}", "ERR")
        return {}
    except Exception as e:
        log(f"Claude API 오류: {e}", "ERR")
        return {}
