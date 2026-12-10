# 02. 페이지별 최종 점검 — 결과

**일시:** 2026-12-10  
**환경:** 로컬 `http://127.0.0.1:8765` + Chromium 자동화 (데스크톱·375px 모바일)  
**섹션 판정:** **CONDITIONAL** — 핵심 UI 페이지는 동작하나, 결제 실검증·법적 완성·PDF 실출력은 미완

각 페이지는 “열림”만이 아니라 링크·버튼·데이터·모바일을 기준으로 판정했다.

| 페이지 | 확인 사항 | 결과 | 근거 |
|--------|-----------|------|------|
| `index.html` | 랜딩 연결 | **PASS** | 접속 시 `landing.html`로 이동 확인 |
| `landing.html` | 악기·CTA·라인업 | **PASS*** | 피아노 선택 → 라인업 8행(의도적 `slice(0,8)`), 비교 CTA `search.html?instrument=…`, `#pricing` 존재. 375px 가로 스크롤 없음(드로어 수정 후) |
| `search.html` | 검색·필터·정렬·비교·상세 | **PASS*** | 악기 24카드, 빈 결과 안내, 비교 최대 5 제한 alert, 즐겨찾기 localStorage. 상세 패널 클래스명은 환경마다 다르나 카드 클릭 후 상세 문구 노출 |
| `dashboard.html` | 저장·삭제·마감·진행 | **PASS*** | 「일정 보드 열기」→ 샘플 보드, D-day, 학교 삭제 confirm 후 반영, `+ 추가` 존재. **로컬 미리보기**이며 클라우드 계정 아님 |
| `cv.html` | 입력·저장·미리보기·PDF | **부분 PASS** | 입력·localStorage 자동저장(움라우트 `Jürgen`/`Müller` 저장 확인). 결제 닫힘(`PAYMENTS_OPEN=false`). **실제 PDF 파일 생성/글꼴 렌더는 미완(유료 게이트·미출력)** |
| `glossary.html` | 검색·한·독 | **PASS** | 48용어, `searchInput`, DE 검색(`Aufnahme`), ü→ue 안내, 분류 필터 UI |
| `guides/index.html` | 네 가이드 연결 | **PASS** | 피아노·어학·학비·일정 링크 모두 존재·유효 |
| `guides/language.html` | 어학 표 | **PASS** | 학교별 표 + B2 필터 시 10행, 요강 외부 링크, 375px overflow 없음 |
| `guides/piano.html` | 피아노 개설 | **PASS (콘텐츠)** | HTTP 200, 표·피아노 문구·미확인 표기 존재 (인터랙션 스팟) |
| `guides/deadlines.html` | 날짜순 마감 | **PASS (콘텐츠)** | HTTP 200, 마감 표·미확인 유지 |
| `guides/fees.html` | 지원비·등록금 구분 | **PASS (콘텐츠)** | 제목/본문이 지원비(EUR) vs 등록금 미확인을 구분 |
| `about.html` | 목적·원칙 | **PASS** | 열림, h1·nav |
| `sources.html` | 출처·검증 | **PASS** | 열림 |
| `contact.html` | 오류 신고·문의 | **FAIL (기능)** | 페이지는 열리지만 문의 메일 슬롯이 비어 「준비 중」 상태(SITE_CONFIG) |
| `advertising.html` | 광고·제휴 | **PASS** | 열림 |
| `impressum.html` | 법적 고지 | **FAIL (완성도)** | 열림, 운영자 성명·주소 「준비 중」 |
| `privacy.html` | 개인정보 | **부분 PASS** | 문서 존재·결제 미실시 명시. 문의 채널 미완성 |
| `refund.html` | 환불 | **부분 PASS** | 결제 오픈 전 안내. 실결제 환불 경로 미검증 |
| `payment-success.html` | 실제 결제 상태 | **NOT TESTED** | 페이지·`confirm-payment` 호출 코드 존재. **실결제/샌드박스 콜백 미실시** |
| `404.html` | 잘못된 주소 | **부분 PASS** | 페이지·CTA(`search.html`) OK. Netlify 404 매핑은 `netlify.toml`에 추가됨 → **배포 후 HTTP 404 본문 재확인 필요**. 로컬 python은 커스텀 본문 없이 status 404 |

\*PASS이지만 데이터 정확성(함부르크 마감 등)은 **섹션 03**에서 별도 차단.

---

## 모바일 (375px)

| 화면 | 가로 스크롤 | 비고 |
|------|-------------|------|
| landing | 없음 (수정 후) | `nav.js` 드로어 `translate3d` + `html{overflow-x:clip}` |
| guides/language | 없음 | 햄버거 표시 |
| search | 이전 감사에서 없음 | 악기 선택·카드 OK |

430 / 768 / 1024 / 1440 / 1920 전 구간 매트릭스는 **미실시** (이번 섹션은 375 + 기본 데스크톱).

---

## 이번 섹션에서 수정한 것

- `nav.js`: 닫힌 모바일 드로어가 문서 가로 스크롤을 만들던 문제 완화 (`translate3d`, `overflow-x: clip`)

---

## 섹션 02 요약

- **막지 않음(로컬 기능):** index→landing, 검색/비교, 대시보드 로컬 보드, 가이드 4종, 용어집  
- **출시 전 막힘과 연결:** contact/Impressum 미완성, PDF 실출력 미검증, payment-success 실결제 미검증, 프로덕션 404 미검증  
- **데이터 오류(함부르크 등)는 페이지가 열려도 출시 불가** — 섹션 03으로 이어짐
