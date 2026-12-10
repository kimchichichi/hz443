#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""크롤러 공통 로깅."""

from datetime import datetime


def log(msg: str, level: str = "INFO"):
    """타임스탬프와 함께 로그 출력"""
    ts = datetime.now().strftime("%H:%M:%S")
    prefix = {"INFO": "ℹ", "OK": "✅", "WARN": "⚠️", "ERR": "❌", "CHANGE": "⚡"}
    print(f"[{ts}] {prefix.get(level, '•')} {msg}")
