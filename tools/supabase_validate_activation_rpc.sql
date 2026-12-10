-- ============================================================
-- Supabase SQL Editor용 — validate_activation_code 함수 점검
-- 프론트(dashboard.html · cv.html)는 아래 JSON 본문으로 호출함:
--   { "p_code": "사용자입력", "p_email": "소문자이메일" }
-- 따라서 Postgres 함수 인자 이름은 반드시 p_code, p_email 이어야 함.
-- ============================================================

-- ── ① anon 이 함수를 실행할 수 있도록(없으면 401/실패 가능)
-- GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- ── ② 예시 A: 코드 문자열만 보며 이메일은 무시(테스트용)
-- activation_codes 에 code(TEXT), 사용 여부 is_used(BOOL, 선택) 같은 컬럼이 있다고 가정하고
-- 실제 컬럼명(code / activation_key 등)과 맞춰 수정할 것.

/*
CREATE OR REPLACE FUNCTION public.validate_activation_code(p_code text, p_email text)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.activation_codes ac
    WHERE lower(trim(ac.code::text)) = lower(trim(p_code::text))
      AND COALESCE(ac.is_used, false) = false
  );
$$;

GRANT EXECUTE ON FUNCTION public.validate_activation_code(text, text) TO anon, authenticated;
*/

-- ── ③ 예시 B: 코드 + 해당 이메일이 같은 행에 묶여 있을 때 (일반적인 “결제별 코드” 패턴)

/*
CREATE OR REPLACE FUNCTION public.validate_activation_code(p_code text, p_email text)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.activation_codes ac
    WHERE lower(trim(ac.code::text)) = lower(trim(p_code::text))
      AND lower(trim(ac.email::text)) = lower(trim(p_email::text))
      AND COALESCE(ac.is_used, false) = false
  );
$$;

GRANT EXECUTE ON FUNCTION public.validate_activation_code(text, text) TO anon, authenticated;
*/

-- ============================================================
-- 자주 발생하는 불일치
-- ─ SQL Editor 에서 SELECT * 행만 있고, 위 RPC 가 없거나 이름 인자 불일치
-- ─ RLS 로 인해 activation_codes 를 읽지 못함 → SECURITY DEFINER 함수 안에서 처리
-- ─ 이메일 컬럼이 비어 있는데 함수는 email 일치 필수 조건 포함
-- ─ 코드에 공백/대소문자 저장 방식 차이 → trim(lower(...)) 로 맞춤
-- ============================================================
