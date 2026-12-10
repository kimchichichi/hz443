-- 서류 에디터·랜딩 결제 코드를 서버(service role)만 다루게 한다.
-- Supabase 대시보드 → SQL Editor 에서 이 파일 전체를 실행한 뒤
--   supabase functions deploy confirm-payment --no-verify-jwt
-- 를 실행하세요.

-- 서류 에디터 코드 테이블
ALTER TABLE activation_code_cv
  ADD COLUMN IF NOT EXISTS order_id text;

ALTER TABLE activation_code_cv
  ADD COLUMN IF NOT EXISTS buyer_email text;

ALTER TABLE activation_code_cv
  ADD COLUMN IF NOT EXISTS used_at timestamptz;

CREATE UNIQUE INDEX IF NOT EXISTS activation_code_cv_order_id_key
  ON activation_code_cv (order_id)
  WHERE order_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS activation_code_cv_code_key
  ON activation_code_cv (code);

-- 랜딩/검색 MUSIC- 코드 테이블
ALTER TABLE activation_codes
  ADD COLUMN IF NOT EXISTS order_id text;

ALTER TABLE activation_codes
  ADD COLUMN IF NOT EXISTS used_at timestamptz;

CREATE UNIQUE INDEX IF NOT EXISTS activation_codes_order_id_key
  ON activation_codes (order_id)
  WHERE order_id IS NOT NULL;

-- 브라우저는 코드를 직접 읽거나 쓰지 못한다. confirm-payment 만 한다.
REVOKE SELECT, INSERT, UPDATE, DELETE ON TABLE activation_code_cv FROM anon, authenticated;
REVOKE SELECT, INSERT, UPDATE, DELETE ON TABLE activation_codes FROM anon, authenticated;
