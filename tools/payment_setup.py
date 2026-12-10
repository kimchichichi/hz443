#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
결제 오픈 준비 도우미 (지은님용)

이 스크립트는 돈을 받지 않습니다.
- 체크리스트를 보여 주고
- 테스트용 활성화 코드 SQL 을 만들어 줍니다.

사용법:
  python3 tools/payment_setup.py checklist
  python3 tools/payment_setup.py make-code --plan packet
  python3 tools/payment_setup.py make-code --plan cv
  python3 tools/payment_setup.py make-code --plan anschreiben
"""

from __future__ import annotations

import argparse
import secrets
import string
import sys


def _rand4() -> str:
    alphabet = string.ascii_uppercase + string.digits
    return "".join(secrets.choice(alphabet) for _ in range(4))


def make_code(plan: str) -> str:
    """상품별 코드 형식 — confirm-payment 과 맞춤."""
    if plan == "cv":
        return f"CV-{_rand4()}-{_rand4()}"
    if plan == "anschreiben":
        return f"AN-{_rand4()}-{_rand4()}"
    if plan == "packet":
        return f"PK-{_rand4()}-{_rand4()}"
    raise SystemExit("plan 은 cv / anschreiben / packet 중 하나여야 합니다.")


def sql_for_code(plan: str, code: str) -> str:
    """Supabase SQL Editor 에 붙여 넣을 문장."""
    table = "activation_code_cv"
    return f"""-- 테스트용 활성화 코드 (1회용)
-- 1) Supabase → SQL Editor 에 붙여넣기 → Run
-- 2) cv.html 에서 코드 입력 (PAYMENTS_OPEN 이 false 여도 게이트에서 열 수 있게 하려면
--    잠깐 true 로 바꾸거나, 개발자 콘솔에서 강제 해제 경로를 쓰세요)
-- plan={plan}

INSERT INTO {table} (code, is_used)
VALUES ('{code}', false);
"""


def print_checklist() -> None:
    print(
        """
════════════════════════════════════════
HZ443 결제 오픈 — 따라 하는 순서
════════════════════════════════════════

■ 0. 아직 하지 말 것
  - cv.html / search.html 의 PAYMENTS_OPEN = true
  - 실결제(Live) PayPal 로 손님 받기

■ 1. 법·연락 (공개 판매 전)
  [ ] nav.js  SITE_CONFIG.contactEmail 채우기
  [ ] impressum.html 운영자 이름·주소
  [ ] refund.html 환불 문구 확인

■ 2. PayPal 샌드박스 (테스트)
  [ ] https://developer.paypal.com 가입
  [ ] Sandbox → Apps → Client ID / Secret 복사
  [ ] (프론트) cv.html · search.html 의 PAYPAL_CLIENT_ID = 샌드박스 Client ID
  [ ] (서버) Supabase Secrets:
        PAYPAL_CLIENT_ID
        PAYPAL_CLIENT_SECRET
        PAYPAL_API_BASE = https://api-m.sandbox.paypal.com
      설정 위치: Supabase 대시보드 → Edge Functions → Secrets
      또는 CLI: supabase secrets set PAYPAL_CLIENT_ID=... PAYPAL_CLIENT_SECRET=... PAYPAL_API_BASE=https://api-m.sandbox.paypal.com

■ 3. Supabase DB + 함수
  [ ] SQL Editor 에서 supabase/migrations/cv_activation_server.sql 전체 실행
  [ ] (로컬에 supabase CLI 설치 후)
        supabase functions deploy confirm-payment --no-verify-jwt
        supabase functions deploy kakao-ready --no-verify-jwt
  [ ] 추가 시크릿:
        SUPABASE_URL
        SUPABASE_SERVICE_ROLE_KEY   ← anon 키 아님! service_role
        ALLOWED_ORIGINS = https://내도메인,http://127.0.0.1:8765

■ 4. (선택) 카카오페이는 나중에
  유럽 손님만이면 PayPal만으로도 됩니다.
  카카오를 쓸 때만:
  [ ] KAKAO_ADMIN_KEY
  [ ] KAKAO_TOTAL_AMOUNT  (원화 정수, 예: 35000)
  [ ] SERVICE_BASE_URL = https://내도메인
  [ ] KAKAO_CID = TC0ONETIME  (테스트)

■ 5. 결제 없이 코드만 먼저 테스트
  python3 tools/payment_setup.py make-code --plan packet
  → 나온 SQL 을 Supabase 에 실행 → 코드로 cv.html 잠금 해제 확인

■ 6. 샌드박스 E2E (PAYMENTS_OPEN 잠깐 true)
  [ ] 로컬 또는 스테이징에서 PAYMENTS_OPEN = true
  [ ] 서류 에디터 → PDF → PayPal 샌드박스 계정으로 결제
  [ ] 코드 표시 / payment-success.html
  [ ] 코드 입력 → PDF 저장
  [ ] 같은 주문 두 번 눌러도 코드 하나인지 확인
  [ ] 테스트 끝나면 다시 PAYMENTS_OPEN = false

■ 7. 실결제 전환 (준비 끝났을 때만)
  [ ] PayPal Live Client ID/Secret
  [ ] PAYPAL_API_BASE 삭제 또는 https://api-m.paypal.com
  [ ] 프론트 PAYPAL_CLIENT_ID 를 Live 로 교체
  [ ] PAYMENTS_OPEN = true 배포

도움말:
  python3 tools/payment_setup.py make-code --plan cv
  python3 tools/payment_setup.py make-code --plan anschreiben
  python3 tools/payment_setup.py make-code --plan packet
""".strip()
    )


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="HZ443 결제 오픈 도우미")
    sub = parser.add_subparsers(dest="cmd", required=True)

    sub.add_parser("checklist", help="할 일 목록 출력")

    p_code = sub.add_parser("make-code", help="테스트용 활성화 코드 SQL 생성")
    p_code.add_argument(
        "--plan",
        choices=("cv", "anschreiben", "packet"),
        default="packet",
        help="상품 (기본 packet=묶음)",
    )

    args = parser.parse_args(argv)

    if args.cmd == "checklist":
        print_checklist()
        return 0

    if args.cmd == "make-code":
        code = make_code(args.plan)
        print(f"# 생성된 코드: {code}")
        print(f"# 상품: {args.plan} (cv=15€ / anschreiben=15€ / packet=25€)")
        print()
        print(sql_for_code(args.plan, code))
        return 0

    return 1


if __name__ == "__main__":
    sys.exit(main())
