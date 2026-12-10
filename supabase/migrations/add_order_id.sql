-- activation_codes 테이블에 order_id 컬럼 추가 (중복 결제 방지용)
-- Supabase 대시보드 → SQL Editor 에서 실행하세요

ALTER TABLE activation_codes
  ADD COLUMN IF NOT EXISTS order_id text UNIQUE;
