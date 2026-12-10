// 카카오페이 결제 준비 Edge Function
// 배포: supabase functions deploy kakao-ready --no-verify-jwt
// 필수 시크릿: KAKAO_ADMIN_KEY, SERVICE_BASE_URL, KAKAO_TOTAL_AMOUNT
// 선택: KAKAO_CID (없으면 테스트 CID TC0ONETIME)

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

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

serve(async (req) => {
  const CORS = corsHeaders(req);
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });

  try {
    const { orderId, buyerEmail } = await req.json();
    if (!orderId) return json({ error: '주문번호가 없어요.' }, 400, CORS);

    const adminKey = (Deno.env.get('KAKAO_ADMIN_KEY') ?? '').trim();
    if (!adminKey) return json({ error: '카카오페이 서버 키가 없어요.' }, 500, CORS);

    const BASE_URL = (Deno.env.get('SERVICE_BASE_URL') ?? '').replace(/\/$/, '');
    if (!BASE_URL || BASE_URL.includes('yourdomain')) {
      return json({ error: 'SERVICE_BASE_URL 을 실제 도메인으로 설정해 주세요.' }, 500, CORS);
    }

    // 카카오페이는 보통 KRW. 사이트 표시 가격(25€)과 맞추려면 운영자가 KRW 환산액을 시크릿에 넣는다.
    const totalAmount = (Deno.env.get('KAKAO_TOTAL_AMOUNT') ?? '').trim();
    if (!/^\d+$/.test(totalAmount)) {
      return json({ error: 'KAKAO_TOTAL_AMOUNT(원화 정수) 시크릿이 필요해요.' }, 500, CORS);
    }

    const cid = (Deno.env.get('KAKAO_CID') ?? 'TC0ONETIME').trim();

    const body = new URLSearchParams({
      cid,
      partner_order_id: orderId,
      partner_user_id: buyerEmail || 'user',
      item_name: '입시 서류 PDF 패키지',
      quantity: '1',
      total_amount: totalAmount,
      vat_amount: '0',
      tax_free_amount: totalAmount,
      approval_url: `${BASE_URL}/payment-success.html?provider=kakao`,
      fail_url:     `${BASE_URL}/landing.html#pricing`,
      cancel_url:   `${BASE_URL}/landing.html#pricing`,
    });

    const kakaoRes = await fetch('https://open-api.kakaopay.com/online/v1/payment/ready', {
      method: 'POST',
      headers: {
        'Authorization': `SECRET_KEY ${adminKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    });

    if (!kakaoRes.ok) {
      const err = await kakaoRes.json();
      return json({ error: `카카오페이 오류: ${err.msg || err.extras?.method_result_msg}` }, 400, CORS);
    }

    const data = await kakaoRes.json();

    return json({
      tid:       data.tid,
      pcUrl:     data.next_redirect_pc_url,
      mobileUrl: data.next_redirect_mobile_url,
    }, 200, CORS);

  } catch (e) {
    return json({ error: (e as Error).message || '서버 오류' }, 500, corsHeaders(req));
  }
});

function json(body: object, status = 200, cors: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
}
