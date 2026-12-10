#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""PDF URL → 본문 텍스트 추출 유틸.

심화 크롤(crawl_partial.py)에서 입시요강 PDF 본문을 함께 분석하기 위해 사용한다.
Claude 토큰 절약을 위해 max_chars 컷이 필수.
"""

from __future__ import annotations

from io import BytesIO

import requests

from crawl_logging import log

# 일부 학교가 봇 차단을 하므로 일반 브라우저 UA로 위장
HEADERS = {"User-Agent": "Mozilla/5.0"}


def extract_pdf_text(
    url: str,
    timeout: int = 20,
    max_chars: int = 4000,
) -> str | None:
    """PDF URL을 다운로드해 본문 텍스트를 추출한다.

    - 실패(네트워크·파싱 등) 시 None 반환 + 로그만 남기고 호출부로 제어 반환.
    - max_chars 컷으로 토큰 비용 제한.
    """
    try:
        # pypdf는 import 비용이 작아 호출 시점에 lazy import (없을 때 모듈 전체가 죽지 않도록)
        from pypdf import PdfReader

        resp = requests.get(url, headers=HEADERS, timeout=timeout)
        resp.raise_for_status()

        reader = PdfReader(BytesIO(resp.content))
        chunks: list[str] = []
        total = 0
        for page in reader.pages:
            try:
                txt = page.extract_text() or ""
            except Exception:
                # 한 페이지 추출 실패는 무시하고 계속
                txt = ""
            if not txt:
                continue
            chunks.append(txt)
            total += len(txt)
            if total >= max_chars:
                break

        if not chunks:
            log(f"PDF 텍스트 없음: {url}", "WARN")
            return None

        text = "\n".join(chunks)
        return text[:max_chars] if len(text) > max_chars else text

    except ImportError:
        log("pypdf 미설치 → PDF 추출 건너뜀 (pip install pypdf)", "WARN")
        return None
    except requests.exceptions.Timeout:
        log(f"PDF 타임아웃: {url}", "WARN")
        return None
    except requests.exceptions.HTTPError as e:
        log(f"PDF HTTP 오류 {e.response.status_code}: {url}", "WARN")
        return None
    except Exception as e:
        log(f"PDF 파싱 실패: {url} → {e}", "WARN")
        return None
