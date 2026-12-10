# 09. 디자인 및 반응형 테스트 — 점검 결과

**일시:** 2026-12-10  
**방법:** Playwright + Chrome for Testing, 뷰포트 6종 × 페이지 8종 = **48셀**  
**섹션 판정:** **CONDITIONAL GO** (핵심 OK · 터치 타깃·칩 라운드 잔여)

원본 요구: HZ443 DESIGN SYSTEM + Mobile 375 / 430 / Tablet 768 / Laptop 1024 / Desktop 1440 / Large 1920

---

## 디자인 시스템

| 항목 | 결과 | 근거 |
|------|------|------|
| 공통 상단 바 통일 | **PASS** | 전 페이지 `#mainNav` 주입, Ink 바 + Signal 하단선 |
| 로고·타이포 통일 | **PASS** | `.nav-wordmark` = HZ443, Pretendard / Archivo |
| Ink / Paper / Signal / Link | **PASS** | `--hz-ink #0A0A0A`, `--hz-paper #F2EFE6`, `--hz-signal #C8FF2E`, `--hz-blue #315CFF` (전 뷰포트 동일) |
| 불필요 라운드 카드 제거 | **PASS (토큰)** | `--radius-card: 0px` |
| 알약 버튼 남용 제거 | **부분** | `--radius-pill: 0px`이나 검색·용어집에 **computed 라운드 칩** 잔존 (search≈41, glossary≈73, dashboard≈19) |
| 랜딩 = 포스터 | **PASS** | hero 구조 |
| 검색 = 표/카드 목록 | **PASS** | `#grid .card` |
| 대시보드 = D-day | **PASS** | 보드 진입 후 마감·D- 카피 |
| CV = 작업 도구 | **PASS** | `.cv-paper` / 미리보기 스테이지 |
| 가이드 = 편집 잡지 | **PASS** | 번호 행 목차 |
| 법률 = 문서 | **PASS** | `main h1` 문서형 |
| 미확인 = 회색 | **PASS (원칙)** | `.unknown` / partial 카드 |
| 긴급만 빨강 | **PASS (원칙)** | 시그널 라임 기본, 빨강은 경고용 |
| 모바일 글자 잘림 | **PASS** | 실제 클리핑 없음 (`sr-only` 오탐만) |
| 버튼 터치 영역 | **부분 FAIL** | 아래 터치 타깃 표 |
| 가로 스크롤 | **PASS (수정 후)** | 법률 푸터 버그 수정 완료 |

---

## 뷰포트 매트릭스 (가로 스크롤)

수정 후 재검증: impressum/privacy/refund/contact @375 **ox=false**

| 페이지 \\ 뷰포트 | 375 | 430 | 768 | 1024 | 1440 | 1920 |
|------------------|-----|-----|-----|------|------|------|
| landing | OK | OK | OK | OK | OK | OK |
| search | OK* | OK* | OK* | OK* | OK* | OK* |
| cv | OK* | OK* | OK* | OK* | OK* | OK* |
| dashboard | OK* | OK* | OK | OK | OK | OK |
| guides/index | OK | OK | OK | OK | OK | OK |
| impressum | **고침** | **고침** | **고침** | **고침** | **고침** | **고침** |
| privacy | **고침** | **고침** | **고침** | **고침** | **고침** | **고침** |
| glossary | OK* | OK* | OK* | OK* | OK* | OK* |

\* = 가로스크롤 없음, 단 작은 터치 타깃 경고 있음

---

## 발견한 이슈

### 고침 (이번 턴)

**법률·개인정보 푸터 가로 넘침**  
원인: `.site-legal-footer`가 `width:100%` + `padding`인데 페이지에 `box-sizing: border-box`가 없어 content-box로 계산 → viewport+40px.  
수정: `nav.js`에 `box-sizing: border-box; max-width:100%; overflow-x:clip`.

### REVIEW (출시 전 권장, BLOCKER 아님)

| 이슈 | 예 | 우선순위 |
|------|-----|----------|
| 터치 타깃 < 32px | 검색「다른 악기 고르기」h=15, CV「예시 보기」h=14, 용어집 아이콘 버튼 ~29×28 | P2 |
| 대시보드 `+ 추가` | w=28 (높이는 36) | P2 |
| 알약/라운드 칩 잔존 | 검색·용어집·대시보드 일부 버튼 | P3 |
| CV `sr-only` 제목 | scrollWidth 오탐 — 실제 잘림 아님 | — |

---

## 원본 체크리스트 항목별

| 항목 | 결과 |
|------|------|
| 공통 상단 바 통일 | **PASS** |
| 로고와 타이포그래피 통일 | **PASS** |
| Ink / Paper / Signal / Link 컬러 일치 | **PASS** |
| 불필요한 라운드 카드 제거 | **PASS** |
| 알약 버튼 남용 제거 | **부분 (P3)** |
| 랜딩 포스터 / 검색 표 / 대시보드 D-day / CV 도구 / 가이드 잡지 / 법률 문서 | **PASS** |
| 미확인 회색 / 긴급만 빨강 | **PASS** |
| 모바일 글자 잘림 없음 | **PASS** |
| 버튼 터치 영역 충분 | **부분 FAIL (P2)** |
| 가로 스크롤 없음 | **PASS** (푸터 수정 후) |

---

## 섹션 09 결론

**CONDITIONAL GO**

- 디자인 토큰·페이지 역할·6종 뷰포트 가로스크롤: 통과  
- 남은 것: 작은 텍스트 링크형 컨트롤 터치 면적, 검색/용어집 라운드 칩 정리  

원본 데이터: `PRE-LAUNCH-09-raw.json`
