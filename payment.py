# payment.py
# PayPal·카카오 결제는 브라우저 + Supabase Edge Function 이 처리합니다.
# (별도 Flask 서버 불필요)
#
# 오픈 준비:
#   python3 tools/payment_setup.py checklist
# 테스트 코드 SQL:
#   python3 tools/payment_setup.py make-code --plan packet
#
# 서버 함수:
#   supabase/functions/confirm-payment/
#   supabase/functions/kakao-ready/
# 스위치:
#   cv.html / search.html 의 PAYMENTS_OPEN  (지금은 false 유지)
