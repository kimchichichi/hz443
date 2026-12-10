# 07–15. 결제·보안·디자인·SEO·접근성·성능·운영·BLOCKER·최종승인

**일시:** 2026-12-10  
**환경:** 로컬 `http://127.0.0.1:8765` + 소스/엣지함수 코드 리뷰 (Chromium)  
**결제 정책:** `PAYMENTS_OPEN=false` → 07은 **출시 필수에서 제외(닫힌 상태)** 로 판정하되, 코드 설계는 기록함.

| 섹션 | 판정 |
|------|------|
| **07 결제** | **N/A (닫힘)** — 열기 전 E2E 필수 |
| **08 개인정보·보안** | **NO-GO** — 문의/Impressum·삭제요청 채널 부재 |
| **09 디자인·반응형** | **CONDITIONAL GO** — 375~1440 가로스크롤 없음, 디자인 토큰 정합 |
| **10 SEO·공유** | **CONDITIONAL** — title/desc/favicon/OG(기본) OK, sitemap 상대경로·og:image 부재 |
| **11 접근성** | **PARTIAL** — 라벨·focus-visible·lang OK, 전면 WCAG·스크린리더 미실시 |
| **12 성능·브라우저** | **PARTIAL** — Chromium만, CWV 미측정, 대용량 HTML |
| **13 운영** | **NO-GO** — 도메인/SSL/모니터링/문의수신/롤백 미검증 |
| **14 BLOCKER** | **활성 BLOCKER 있음** → 출시 보류 |
| **15 최종승인** | **NO-GO · 6 / 22** |

---

## 07. 결제 및 수익 모델

> 체크리스트 지시: 결제 활성화 시에만 출시 필수. 현재 **비활성**.

| 항목 | 결과 | 근거 |
|------|------|------|
| 실제 결제 금액 = 표시 금액 | **CODE OK / NOT LIVE** | 서버 `PLAN_PRICE` 15/15/25, 랜딩 25 — 브라우저 금액 무시 |
| 통화 EUR | **CODE OK** | `sameMoney`가 `currency !== 'EUR'` 거부; SDK `currency=EUR` |
| 결제 성공 서버 검증 | **CODE OK / NOT LIVE** | `approvePaypal` capture 후 금액 재검증 |
| 결제 실패 처리 | **NOT TESTED** | UI 에러 문자열 존재, 실결제 미실시 |
| 결제 취소 처리 | **NOT TESTED** | |
| 중복 결제 방지 | **CODE OK / NOT LIVE** | 동일 `order_id`면 기존 코드 재반환 |
| 결제 후 기능 자동 활성화 | **CODE OK / NOT LIVE** | 코드 발급 → redeem/unlock. **클라 localStorage만으로도 우회 가능(P1)** |
| 결제 내역 확인 | **FAIL / 없음** | 사용자용 내역 UI 없음 |
| 환불 절차 | **FAIL (미작성)** | `refund.html`이 오픈 전·조건 미약속 명시 |
| 결제 완료 이메일 | **NOT TESTED** | Resend 경로 코드상 선택, 키 미검증 |
| 테스트 모드가 운영에 잔존 | **PASS (현재)** | 결제 버튼 닫힘. PayPal sandbox base는 env |
| 결제 비밀키 프론트 비노출 | **PASS** | `PAYPAL_CLIENT_SECRET`·service role은 Deno env. 프론트는 **client id + anon key**만 |

**중요 규칙 준수:** `payment-success.html`만으로 unlock하지 않음 — `confirm-payment` 호출 경로 존재.  
**07 판정:** 결제 닫힌 soft launch에는 막지 않음. **결제 오픈 = 별도 NO-GO까지 E2E 필수.**

---

## 08. 개인정보 보호 및 보안

| 항목 | 결과 | 근거 |
|------|------|------|
| 처리방침 ↔ 실제 기능 | **부분 PASS** | 무료=로컬, 결제 닫힘 명시와 코드 일치 |
| 수집 정보만 명시 | **PASS** | 추적 픽셀 없음(스캔) |
| 보관 기간 명시 | **FAIL** | 서버 데이터 보관기간「결제 연 뒤」로 미기재 |
| 삭제 요청 처리 | **FAIL** | 문의 메일 공란 → 요청 채널 없음 |
| 동의 절차 | **N/A/부분** | 비필수 추적 없음. 결제·계정 열리면 재검토 |
| 쿠키·추적 | **PASS** | gtag/plausible/hotjar 없음. 글꼴·파비콘 외부 연결만 |
| 동의 전 추적 차단 | **PASS** | 차단할 비필수 추적 없음 |
| 처리 업체 명시 | **부분** | 예정: PayPal/Kakao/Supabase/Resend. 현재 글꼴·favicon CDN |
| API/비밀키 서버 보관 | **PASS (의도)** | secret은 env. anon·PayPal client id는 공개 키 |
| SQLi 등 입력 공격 | **부분** | 정적+Supabase 클라이언트. Edge는 파라미터화 클라이언트 사용 |
| XSS | **부분 RISK** | `innerHTML` 다수(search/dashboard). 전수 새니타이즈 감사 미실시 |
| CSRF·세션 | **N/A/부분** | 실세션 계정 미오픈. Edge `--no-verify-jwt` + origin 허용 목록 |
| 권한 검증 | **FAIL if accounts** | 계정 로컬. 데모/가입 잠금 |
| 관리자 페이지 | **PASS** | admin 경로 없음 |
| DB 백업·복구 테스트 | **NOT TESTED** | `backup.py` 존재, 복원 드릴 미실시 |
| 오류 로그 PII | **NOT TESTED** | 프로덕션 로그 없음 |

**08 판정: NO-GO** — GDPR상 연락 가능한 컨트롤러·삭제요청 경로가 없음.

---

## 09. 디자인 및 반응형

### 디자인 시스템

| 항목 | 결과 |
|------|------|
| 공통 상단 바 | **PASS** — `nav.js` 주입, Ink 바 + Signal 하단 |
| 로고·타이포 | **PASS** — HZ443 워드마크, Pretendard |
| Ink/Paper/Signal/Link | **PASS** — `--hz-ink #0A0A0A`, `--hz-paper #F2EFE6`, `--hz-signal #C8FF2E`, `--hz-blue #315CFF` |
| 불필요 라운드·알약 | **PASS** — `--radius-pill: 0px` 등 |
| 랜딩 포스터 / 검색 표 / 대시보드 D-day / CV 도구 / 가이드 잡지 / 법률 문서 | **PASS (역할)** |
| 미확인 회색 / 긴급만 빨강 | **PASS (원칙)** |
| 모바일 글자 잘림·터치·가로스크롤 | **부분** — 가로스크롤 PASS(법률 푸터 수정). 터치 타깃 P2 잔여 |

### 뷰포트 실측

6종(375·430·768·1024·1440·1920) × 8페이지 = 48셀 전수 → **`PRE-LAUNCH-09.md`**

- 법률/개인정보 푸터 `box-sizing` 누락으로 전 폭에서 +40px 가로스크롤 → **`nav.js` 수정 완료**
- 검색·CV·용어집 일부 컨트롤 높이 14–30px → P2

**09 판정: CONDITIONAL GO**

---

## 10. SEO 및 외부 공유

| 항목 | 결과 | 근거 |
|------|------|------|
| 고유 Title | **PASS** | 점검 20 HTML 모두 고유 title |
| Meta Description | **PASS** | 모두 존재 |
| Canonical | **부분** | `nav.js`가 origin 기준 주입. `baseUrl` 비면 로컬/배포 호스트에 의존. `index`→landing refresh + canonical |
| Open Graph 제목·설명 | **PASS** | nav.js 주입 확인 |
| 공유 이미지 | **FAIL** | `og:image` 없음 |
| Favicon | **PASS** | `favicon.svg` |
| robots.txt | **PASS** | Allow 공개, Disallow `_unpublished`/`supabase`/`payment-success` 등 |
| XML Sitemap | **FAIL (소스)** | 상대 `<loc>` — `BASE_URL` 빌드 시에만 절대화 |
| 색인 허용 | **PASS** | 공개 페이지 Allow |
| 테스트 페이지 차단 | **PASS** | unpublished/tools/snapshots/py |
| 404 상태코드 | **부분** | 로컬 python=404 본문 없음. `netlify.toml` → `/404.html` status 404 (배포 후 재검증) |
| `lang` | **PASS** | `ko` |
| 중복 URL | **부분** | index↔landing 리디렉트 |
| SERP 개인정보 | **PASS** | 개인 CV는 로컬 |

**10 판정: CONDITIONAL** — 도메인+BASE_URL+og:image 필요.

---

## 11. 접근성과 사용성

| 항목 | 결과 |
|------|------|
| 키보드 주요 기능 | **부분** — 검색 포커스 가능 요소·카드 `tabindex`/keydown 존재. 전 플로우 키보드만 E2E 미실시 |
| Tab 순서 | **부분 PASS** — nav → 필터 순 자연스러움(샘플) |
| 포커스 표시 | **PASS** — `:focus-visible` 3px 블루 전역 |
| 이미지 alt | **부분** — 랜딩 히어로 이미지 없음; 학교 로고 등 스팟만 |
| 폼 라벨 | **PASS** — CV 대부분 label. 파일 input 1건 unlabeled |
| 색만으로 상태 구분 금지 | **부분 PASS** — 상태 텍스트·배지 병행 |
| 대비 | **NOT FULLY TESTED** — Ink/Paper 고대비 의도, 수치 미측정 |
| 오류 메시지 구체성 | **PASS (샘플)** — 필터 빈결과·게이트 문구 |
| 스크린리더 | **NOT TESTED** |
| 확대 레이아웃 | **NOT TESTED** |

**11 판정: PARTIAL**

---

## 12. 성능 및 브라우저 호환성

| 항목 | 결과 |
|------|------|
| 이미지 최적화 | **부분** — 소수 에셋. PDF 래스터 ~14MB는 무거움 |
| 불필요 JS | **RISK** — `dashboard.html` ~510KB, `search.html` ~326KB 단일 파일 |
| CSS 중복 | **RISK** — 레이아웃 블록 페이지 복제 |
| 폰트 로딩 | **부분** — jsDelivr Pretendard preconnect |
| 모바일 로딩 | **부분** — 로컬 DCL 매우 짧음(캐시). 실망 CWV 없음 |
| 검색 응답 | **PASS** — 클라 필터 즉시 |
| DB 쿼리 | **N/A** — 정적 JSON |
| Core Web Vitals | **NOT TESTED** |
| Safari / Firefox / Edge | **NOT TESTED** |
| Chrome | **PASS** — 본 감사 브라우저 |

**12 판정: PARTIAL**

---

## 13. 운영 및 장애 대응

| 항목 | 결과 |
|------|------|
| 도메인·DNS | **FAIL / NOT TESTED** |
| SSL 자동 갱신 | **NOT TESTED** |
| 서버 모니터링 | **FAIL** — 없음 |
| 오류 알림 | **FAIL** — 없음 |
| DB 정기 백업 | **NOT TESTED** |
| 백업 복원 테스트 | **FAIL** — 미실시 |
| 배포 버전 관리 | **FAIL** — 프로젝트 전용 remote/커밋 체계 미확인 |
| 롤백 절차 문서 | **FAIL** |
| 문의 이메일 수신 | **FAIL** — `contactEmail` 공란 |
| 정보 오류 신고 절차 | **부분** — contact 페이지 문구만, 수신 불가 |
| 공식 정보 업데이트 주기 | **부분** — crawl/Actions 설계, 운영 주기·담당 미문서화 검증 |
| 운영/개발 분리 | **부분** — PAYMENTS_OPEN 플래그. 프로덕션 URL 미정 |

**13 판정: NO-GO**

---

## 14. 출시를 막아야 하는 치명적 오류

### BLOCKER (활성)

| BLOCKER | 상태 |
|---------|------|
| 잘못된 입시 마감·자격 | **완화** — 함부르크 P0 수정·부분확인. **UdK 과단순화 등 P1 잔여** → 전면 GO는 아직 위험 |
| 결제 금액/상태 오류 | **비활성** (결제 닫힘) |
| 타 사용자 개인정보 노출 | **비활성** (실계정 없음) — 계정 오픈 시 재검증 |
| 로그인·권한 우회 | **비활성** / 페이월 클라 우회는 결제 오픈 시 P1 |
| 핵심 검색 불가 | **없음** — 검색 PASS |
| PDF·유료 기능 불가 | **의도적 닫힘** — 초안 OK, PDF는 게이트 |
| 법적 요건 미충족 | **ACTIVE** — 문의·Impressum·삭제요청 |
| 데이터 손실·복구 불가 | **ACTIVE (운영)** — 복원 드릴·롤백 없음 |

### MINOR / REVIEW

- 폰트·간격 미세 불일치 가능  
- og:image 없음  
- 대용량 HTML  
- Safari 미검증  

---

## 15. 최종 출시 승인 — LAUNCH READINESS

### 점수: **6 / 22**

| # | 항목 | 완료? |
|---|------|-------|
| 1 | 전체 페이지 정상 접속 | ✅ (로컬) |
| 2 | 도메인 및 HTTPS | ❌ |
| 3 | 배포 파일 확인 | ✅ (`_unpublished` 미포함 빌드) |
| 4 | 오류 및 롤백 준비 | ❌ |
| 5 | 입시 데이터 검증 | ❌ (P1 잔여) |
| 6 | 검색 및 필터 | ✅ |
| 7 | 계정과 저장 | ❌ (의도적 미오픈) |
| 8 | CV 및 PDF | ✅* (초안+게이트; 결제 PDF는 닫힘) |
| 9 | 결제 기능 | — 닫힘 → 출시범위 제외(점수 비완료) |
| 10 | 개인정보 보호 | ❌ |
| 11 | 보안 점검 | ❌ (부분만) |
| 12 | 법적 고지 | ❌ |
| 13 | 쿠키 및 동의 | ✅ (추적 없음) |
| 14 | 디자인 일관성 | ✅ |
| 15 | 모바일 반응형 | ✅ |
| 16 | 접근성 | ❌ (부분) |
| 17 | SEO 및 공유 | ❌ (sitemap/og:image) |
| 18 | 브라우저 호환성 | ❌ (Chrome만) |
| 19 | 백업 복원 | ❌ |
| 20 | 오류 모니터링 | ❌ |
| 21 | 문의 수신 | ❌ |
| 22 | 데이터 업데이트 절차 | ❌ |

\*CV는 soft-launch(초안 무료·PDF 미오픈) 기준으로 완료 처리.

### 최종 결정: **NO-GO**

**CONDITIONAL soft launch(무료만, 비공개/지인) 최소 조건**

1. `contactEmail` + Impressum 성명·주소  
2. 도메인·HTTPS·`BASE_URL`  
3. 「미리보기·보증 아님」고지 유지, 계정/결제 열지 않음  
4. UdK 등 P1 데이터 리스크 고지 또는 부분확인 처리  

**공개 GO**는 위 + 롤백/모니터링/데이터 재검증 + (결제 시) 서버 entitlement·환불·E2E.
