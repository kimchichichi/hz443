// 결제 승인 + 활성화 코드 생성 + (선택) 이메일 발송
// 서류 에디터(plan 있음): activation_code_cv + CV-/AN-/PK-
// 랜딩/검색(plan 없음, 25€): activation_codes MUSIC-… + 같은 코드를 CV에서도 쓸 수 있게 함
// 배포 전: supabase/migrations/cv_activation_server.sql 을 SQL Editor 에서 실행
// 배포: supabase functions deploy confirm-payment --no-verify-jwt

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

function corsHeaders(req: Request) {
  const allowed = (Deno.env.get('ALLOWED_ORIGINS') || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const origin = req.headers.get('Origin') || '';
  const allow = !allowed.length
    ? '*'
    : (allowed.includes(origin) ? origin : allowed[0]);
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Vary': 'Origin',
  };
}

// 브라우저가 보낸 금액은 믿지 않고 이 표만 쓴다
const PLAN_PRICE: Record<string, string> = {
  cv: '15.00',
  anschreiben: '15.00',
  packet: '25.00',
};
const LANDING_PRICE = '25.00';

// 코드 대입 시도 제한 (인스턴스 메모리 — 완전 차단은 아니고 남용만 줄임)
const redeemHits = new Map<string, { count: number; resetAt: number }>();
function allowRedeem(key: string, limit = 20, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const row = redeemHits.get(key);
  if (!row || now > row.resetAt) {
    redeemHits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (row.count >= limit) return false;
  row.count += 1;
  return true;
}

serve(async (req) => {
  const CORS = corsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  try {
    assertEnv();
    const body = await req.json();

    // 코드 사용은 결제와 따로, 서비스 권한으로만 처리한다
    if (body.action === 'redeem') {
      const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
      if (!allowRedeem('redeem:' + ip)) {
        return json({ error: '시도가 너무 많아요. 잠시 후 다시 해 주세요.' }, 429, CORS);
      }
      return await redeemCode(body.code, CORS);
    }

    const { provider, buyerEmail, plan } = body;
    if (!provider) return json({ error: 'provider 가 없어요.' }, 400, CORS);

    // 서류 에디터: 선택한 상품 금액이 맞을 때만 activation_code_cv 에 저장
    if (plan) {
      if (!PLAN_PRICE[plan]) return json({ error: '지원하지 않는 상품이에요.' }, 400, CORS);
      if (provider !== 'paypal') return json({ error: '지원하지 않는 결제 수단이에요.' }, 400, CORS);
      const orderId = await approvePaypal(body.paypalOrderId, PLAN_PRICE[plan]);
      return await issueCvCode(orderId, plan, buyerEmail || '', CORS);
    }

    // 랜딩/검색 25€ 패키지 → activation_codes (MUSIC-…)
    let orderId: string;
    if (provider === 'kakao') {
      orderId = await approveKakao(body);
    } else if (provider === 'paypal') {
      orderId = await approvePaypal(body.paypalOrderId, LANDING_PRICE);
    } else {
      return json({ error: '지원하지 않는 결제 수단이에요.' }, 400, CORS);
    }

    return await issueLandingCode(orderId, buyerEmail || '', CORS);
  } catch (e) {
    return json({ error: (e as Error).message || '서버 오류' }, 500, corsHeaders(req));
  }
});

function assertEnv() {
  const need = ['SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'PAYPAL_CLIENT_ID', 'PAYPAL_CLIENT_SECRET'];
  const missing = need.filter((key) => !(Deno.env.get(key) || '').trim());
  if (missing.length) {
    throw new Error('서버 설정이 덜 됐어요: ' + missing.join(', '));
  }
}

function serviceDb() {
  return createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );
}

type Cors = Record<string, string>;

// 서류 에디터 코드. 같은 PayPal 주문이면 이미 만든 코드를 다시 돌려준다
async function issueCvCode(orderId: string, plan: string, buyerEmail: string, cors: Cors = {}) {
  const db = serviceDb();
  const found = await db
    .from('activation_code_cv')
    .select('code')
    .eq('order_id', orderId)
    .maybeSingle();

  if (!found.error && found.data?.code) {
    return json({ success: true, code: found.data.code, plan: planFromCode(found.data.code) }, 200, cors);
  }

  const code = makePlanCode(plan);
  let inserted = await db
    .from('activation_code_cv')
    .insert({
      code,
      is_used: false,
      order_id: orderId,
      buyer_email: buyerEmail || null,
    })
    .select('code')
    .single();

  // order_id / buyer_email 열이 아직 없으면 있는 열만으로 다시 넣는다
  if (inserted.error && /order_id|buyer_email/.test(inserted.error.message || '')) {
    inserted = await db
      .from('activation_code_cv')
      .insert({ code, is_used: false, order_id: orderId })
      .select('code')
      .single();
  }
  if (inserted.error && /order_id/.test(inserted.error.message || '')) {
    inserted = await db
      .from('activation_code_cv')
      .insert({ code, is_used: false })
      .select('code')
      .single();
  }

  if (inserted.error) {
    const again = await db
      .from('activation_code_cv')
      .select('code')
      .eq('order_id', orderId)
      .maybeSingle();
    if (!again.error && again.data?.code) {
      return json({ success: true, code: again.data.code, plan: planFromCode(again.data.code) }, 200, cors);
    }
    return json({ error: '결제는 됐지만 코드 저장에 실패했어요. 결제 시각을 적어 문의해 주세요.' }, 500, cors);
  }

  await sendCodeEmail(buyerEmail, code);
  return json({ success: true, code, plan }, 200, cors);
}

// 랜딩 25€. 코드는 화면에 보여주고, 메일에도 보낸다. CV 에디터에서도 같은 코드로 연다
async function issueLandingCode(orderId: string, buyerEmail: string, cors: Cors = {}) {
  const db = serviceDb();
  const existing = await db
    .from('activation_codes')
    .select('code')
    .eq('order_id', orderId)
    .maybeSingle();

  if (!existing.error && existing.data?.code) {
    return json({ success: true, code: existing.data.code, plan: 'packet' }, 200, cors);
  }

  const code = 'MUSIC-' + randomStr(4) + '-' + randomStr(4);
  const { error: insertErr } = await db
    .from('activation_codes')
    .insert({ code, is_used: false, buyer_email: buyerEmail || null, order_id: orderId });

  if (insertErr) {
    if (/duplicate|unique/i.test(insertErr.message || '')) {
      const again = await db
        .from('activation_codes')
        .select('code')
        .eq('order_id', orderId)
        .maybeSingle();
      if (!again.error && again.data?.code) {
        return json({ success: true, code: again.data.code, plan: 'packet' }, 200, cors);
      }
    }
    return json({ error: 'DB 저장 실패: ' + insertErr.message }, 500, cors);
  }

  await sendCodeEmail(buyerEmail, code);
  return json({ success: true, code, plan: 'packet' }, 200, cors);
}

// CV-/AN-/PK- 는 activation_code_cv, MUSIC- 는 activation_codes. 둘 다 패키지로 연다
async function redeemCode(rawCode: unknown, cors: Cors = {}) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return json({ error: '코드를 입력해 주세요.' }, 400, cors);

  const db = serviceDb();

  // 1) 서류 에디터 전용 테이블
  const cv = await db
    .from('activation_code_cv')
    .select('id, code')
    .eq('code', code)
    .eq('is_used', false)
    .maybeSingle();

  if (!cv.error && cv.data) {
    const marked = await markUsed(db, 'activation_code_cv', cv.data.id);
    if (!marked) return json({ error: '유효하지 않거나 이미 사용된 코드예요.' }, 400, cors);
    return json({ success: true, plan: planFromCode(code) }, 200, cors);
  }

  // 2) 랜딩/검색에서 산 MUSIC- 코드
  const landing = await db
    .from('activation_codes')
    .select('id, code')
    .eq('code', code)
    .eq('is_used', false)
    .maybeSingle();

  if (landing.error || !landing.data) {
    return json({ error: '유효하지 않거나 이미 사용된 코드예요.' }, 400, cors);
  }

  const marked = await markUsed(db, 'activation_codes', landing.data.id);
  if (!marked) return json({ error: '유효하지 않거나 이미 사용된 코드예요.' }, 400, cors);
  return json({ success: true, plan: 'packet' }, 200, cors);
}

async function markUsed(db: ReturnType<typeof serviceDb>, table: string, id: string): Promise<boolean> {
  const now = new Date().toISOString();
  let updated = await db
    .from(table)
    .update({ is_used: true, used_at: now })
    .eq('id', id)
    .eq('is_used', false)
    .select('id');

  if (updated.error && /used_at/.test(updated.error.message || '')) {
    updated = await db
      .from(table)
      .update({ is_used: true })
      .eq('id', id)
      .eq('is_used', false)
      .select('id');
  }

  return !updated.error && !!updated.data?.length;
}

// ── 카카오페이 승인 ────────────────────────────────────────────
async function approveKakao({ pg_token, tid, orderId }: Record<string, string>): Promise<string> {
  if (!pg_token || !tid) throw new Error('카카오페이 승인 정보가 부족해요.');

  const adminKey = Deno.env.get('KAKAO_ADMIN_KEY') ?? '';
  if (!adminKey) throw new Error('카카오페이 서버 키가 없어요.');

  const body = new URLSearchParams({
    cid: Deno.env.get('KAKAO_CID') ?? 'TC0ONETIME',
    tid,
    partner_order_id: orderId || 'order',
    partner_user_id: 'user',
    pg_token,
  });

  const res = await fetch('https://open-api.kakaopay.com/online/v1/payment/approve', {
    method: 'POST',
    headers: {
      'Authorization': `SECRET_KEY ${adminKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: body.toString(),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`카카오 승인 실패: ${err.msg || res.status}`);
  }

  const data = await res.json();
  return data.partner_order_id || orderId || tid;
}

// ── PayPal 승인 ────────────────────────────────────────────────
// 캡처 전에 주문 금액이 expectedAmount 와 같은지 확인한다
async function approvePaypal(paypalOrderId: string, expectedAmount: string): Promise<string> {
  if (!paypalOrderId) throw new Error('PayPal 주문 ID가 없어요.');

  const clientId = Deno.env.get('PAYPAL_CLIENT_ID') ?? '';
  const clientSecret = Deno.env.get('PAYPAL_CLIENT_SECRET') ?? '';
  const encoded = btoa(`${clientId}:${clientSecret}`);
  // 테스트면 PAYPAL_API_BASE=https://api-m.sandbox.paypal.com
  const base = (Deno.env.get('PAYPAL_API_BASE') || 'https://api-m.paypal.com').replace(/\/$/, '');
  const token = await paypalAccessToken(base, encoded);

  const orderRes = await fetch(`${base}/v2/checkout/orders/${paypalOrderId}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  const order = await orderRes.json();
  if (!orderRes.ok) throw new Error('PayPal 주문을 확인하지 못했어요.');

  const amount = order.purchase_units?.[0]?.amount;
  if (!sameMoney(amount?.currency_code, amount?.value, expectedAmount)) {
    throw new Error('결제 금액이 상품 가격과 달라 코드를 만들지 않았어요.');
  }

  if (order.status === 'COMPLETED') return paypalOrderId;
  if (order.status !== 'APPROVED') throw new Error('결제가 아직 승인되지 않았어요.');

  const captureRes = await fetch(`${base}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
  });
  const captured = await captureRes.json();

  if (!captureRes.ok) {
    const issue = captured?.details?.[0]?.issue;
    if (issue === 'ORDER_ALREADY_CAPTURED') return paypalOrderId;
    throw new Error('PayPal 결제 확정에 실패했어요.');
  }

  const capturedAmount = captured.purchase_units?.[0]?.payments?.captures?.[0]?.amount;
  if (!sameMoney(capturedAmount?.currency_code, capturedAmount?.value, expectedAmount)) {
    throw new Error('결제 금액이 상품 가격과 달라 코드를 만들지 않았어요.');
  }

  return paypalOrderId;
}

function sameMoney(currency: unknown, value: unknown, expected: string): boolean {
  if (currency !== 'EUR') return false;
  const a = Number(value);
  const b = Number(expected);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
  return Math.abs(a - b) < 0.001;
}

async function paypalAccessToken(base: string, encoded: string): Promise<string> {
  const tokenRes = await fetch(`${base}/v1/oauth2/token`, {
    method: 'POST',
    headers: { 'Authorization': `Basic ${encoded}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  const tokenJson = await tokenRes.json();
  if (!tokenRes.ok || !tokenJson.access_token) throw new Error('PayPal 인증에 실패했어요.');
  return tokenJson.access_token;
}

async function sendCodeEmail(buyerEmail: string, code: string) {
  if (!buyerEmail) return;
  const key = (Deno.env.get('RESEND_API_KEY') ?? '').trim();
  const from = (Deno.env.get('FROM_EMAIL') ?? '').trim();
  if (!key || !from || from.includes('yourdomain')) return;
  const contact = (Deno.env.get('CONTACT_EMAIL') ?? '').trim();
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: buyerEmail,
      subject: '[독일 음대 입시 판별기] 활성화 코드',
      html: emailHtml(code, contact),
    }),
  });
}

function json(body: object, status = 200, cors: Cors = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}

function randomStr(len: number): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => chars[b % chars.length]).join('');
}

function makePlanCode(plan: string): string {
  const prefix = plan === 'cv' ? 'CV' : plan === 'anschreiben' ? 'AN' : 'PK';
  return prefix + '-' + randomStr(6);
}

function planFromCode(code: string): string {
  if (code.indexOf('CV-') === 0) return 'cv';
  if (code.indexOf('AN-') === 0) return 'anschreiben';
  if (code.indexOf('PK-') === 0) return 'packet';
  return 'packet';
}

function emailHtml(code: string, contactEmail = ''): string {
  const contactLine = contactEmail
    ? `1회 사용 가능 · 문의: ${contactEmail}`
    : '1회 사용 가능 · 문의는 사이트 푸터의 안내를 확인하세요';
  return `<!DOCTYPE html><html lang="ko"><body style="font-family:Inter,sans-serif;background:#fafafa;margin:0;padding:40px 16px;">
  <div style="max-width:480px;margin:0 auto;background:#fff;border-radius:16px;padding:40px 36px;box-shadow:0 4px 24px rgba(0,0,0,.08);">
    <div style="font-size:13px;font-weight:700;letter-spacing:.1em;color:#3D6363;text-transform:uppercase;margin-bottom:8px;">독일 음대 입시 판별기</div>
    <h1 style="font-size:22px;font-weight:800;color:#121E1E;letter-spacing:-.03em;margin:0 0 16px;">활성화 코드</h1>
    <p style="font-size:14px;color:#3D6363;line-height:1.7;margin:0 0 28px;">결제해 주셔서 감사합니다.<br>아래 코드를 서류 에디터에서 입력하면 PDF 저장이 열려요.</p>
    <div style="background:#f0f5f5;border:1.5px solid #2B4A4A;border-radius:12px;padding:20px;text-align:center;margin-bottom:28px;">
      <div style="font-size:11px;font-weight:700;letter-spacing:.1em;color:#3D6363;margin-bottom:8px;">활성화 코드</div>
      <div style="font-size:26px;font-weight:800;color:#121E1E;letter-spacing:.12em;">${code}</div>
    </div>
    <p style="font-size:12px;color:rgba(43,74,74,.5);margin:0;line-height:1.6;">${contactLine}</p>
  </div></body></html>`;
}
