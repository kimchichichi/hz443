# 16. 출시 전 조치 체크리스트 (NO-GO → CONDITIONAL GO)

**일시:** 2026-12-10  
**전제:** 01–15 감사 완료 · 현재 **NO-GO · 6/22**  
**목표:** 무료 soft launch 기준 **CONDITIONAL GO**

결제·계정은 열지 않는다.

---

## A. P0 — 지은님 입력 필요 (코드만으로는 불가)

| # | 항목 | 상태 | 넣을 곳 |
|---|------|------|---------|
| A1 | 공개 문의 이메일 | ⏳ 대기 | `nav.js` → `SITE_CONFIG.contactEmail` |
| A2 | Impressum 운영자 성명 | ⏳ 대기 | `impressum.html` |
| A3 | Impressum 주소 (시·국가 포함) | ⏳ 대기 | `impressum.html` |
| A4 | (공개 시) 실제 도메인 | ⏳ 대기 | `SITE_CONFIG.baseUrl` + Netlify DNS + 빌드 `BASE_URL` |

→ 위 네 줄을 채팅에 주시면 바로 반영합니다.

---

## B. P0/P1 — 공개 전 필수 (직접 진행 가능·일부 승인)

| # | 항목 | 상태 | 비고 |
|---|------|------|------|
| B1 | `og:image` 공유 이미지 | ✅ 이번 턴 | `nav.js` → `assets/hero-atmosphere.jpg` |
| B2 | CV 증명사진 input 접근성 | ✅ 이번 턴 | `aria-label` + 미리보기 `alt` |
| B3 | 롤백·배포 절차 메모 | ✅ 이번 턴 | `PRE-LAUNCH-OPS.md` |
| B4 | UdK(`id:3`) 등 P1 데이터 재검토 | ⏳ 승인 필요 | `universities.json` 보호 — 부분확인 강등 여부 |
| B5 | 라이프치히 여름·fee 표기 재검토 | ⏳ 승인 필요 | 동일 |
| B6 | `dist/` 재빌드 후 배포 | ⏳ A4·도메인 후 | `bash tools/build_public.sh` |
| B7 | 프로덕션 HTTPS·404 상태코드 실측 | ⏳ 배포 후 | |

---

## C. Soft launch 범위 (열지 않음 = PASS 유지)

| # | 항목 | 정책 |
|---|------|------|
| C1 | 회원가입 / 클라우드 저장 | **닫음** |
| C2 | `PAYMENTS_OPEN` | **false 유지** |
| C3 | PDF 유료 저장 | 게이트 문구 유지 |
| C4 | 검색·초안·가이드·로컬 즐겨찾기 | **열림** |

---

## D. CONDITIONAL GO 진입 조건

다음이 모두 끝나면 CONDITIONAL GO:

1. [ ] A1–A3 반영 (문의·Impressum에「준비 중」없음)
2. [ ] 공개 범위 고지: 미리보기·보증 아님 / 결제·계정 미제공
3. [ ] B6 배포 + B7 HTTPS·404 확인 **또는** 비공개 프리뷰로 한정
4. [ ] B4–B5 처리 또는「대표값·전공별 차이」고지 수락

**공개 GO**는 추가로: 전교 데이터 재검증, 롤백 실습, 모니터링, (결제 시) E2E.

---

## E. 이번 턴에서 한 일

- `nav.js`: `og:image` / `og:image:alt` 주입
- `assets/cv-bundle.js`: 숨은 file input `aria-label`, 사진 `alt`
- `PRE-LAUNCH-OPS.md`: 배포·롤백·문의 설정 메모
- 본 체크리스트 작성
