# 운영·배포·롤백 메모 (출시 전)

감사 시점(2026-12-10) 기준. `docs/` 보호 파일이 아니라 루트 감사 산출물입니다.

---

## 배포

1. 소스 수정 후 반드시:
   ```bash
   bash tools/build_public.sh
   ```
2. 공개 도메인이 정해지면:
   ```bash
   BASE_URL=https://실제도메인 bash tools/build_public.sh
   ```
   → `dist/sitemap.xml`의 `<loc>`가 절대 URL로 다시 쓰입니다.
3. Netlify는 `netlify.toml`의 빌드 설정을 따릅니다. **옛 `dist/`만 수동 업로드하지 말 것.**
4. `_unpublished/`, `docs/`, `supabase/`, `*.py`, `snapshots/`는 공개  Bund에 넣지 않습니다(`robots.txt` Disallow + 빌드 스크립트).

## 롤백

프로덕션에 올린 뒤 문제가 생기면:

1. **Netlify:** Site → Deploys → 직전 성공 배포 → **Publish deploy** (가장 빠름).
2. **Git:** 프로젝트 전용 remote가 생기면 `git revert` 또는 이전 태그 checkout 후 재빌드·재배포.
3. 현재 홈 디렉터리 git은 커밋/ remote가 정리되지 않은 상태 → **공개 전 프로젝트 단위 저장소·태그를 먼저 만들 것.**

롤백 후 확인:

- [ ] `landing.html` / `search.html` / `universities.json` 200
- [ ] 검색 결과 수·함부르크 `부분확인` 배지
- [ ] 문의 mailto·Impressum 문구

## 문의·Impressum

- 메일: `nav.js` `SITE_CONFIG.contactEmail` 한곳만 수정 → 푸터·privacy·contact 슬롯 자동 반영.
- 성명·주소: `impressum.html` 본문「준비 중」교체.

## 결제

- `cv.html` / `search.html` `PAYMENTS_OPEN = false` 유지.
- 오픈 전: PayPal/Kakao 샌드박스 E2E, `confirm-payment` 배포, 환불 문구, 서버 entitlement(클라 localStorage 우회 보완).

## 데이터 업데이트

- 설계: GitHub Actions 주간 crawl (`docs/CLAUDE_DEPLOY.md`).
- 운영 주기·담당·「부분확인 승격 금지(추측 채우기 금지)」를 공개 전에 한 줄로 정해 둘 것.
