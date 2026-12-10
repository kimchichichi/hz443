# CLAUDE_FRONTEND.md — 프론트엔드 HTML 규칙

> 프론트엔드 UI 수정 시 이 파일을 읽어라.
> 마스터 규칙(CLAUDE.md)도 반드시 읽어야 한다.

---

## 파일 구조 (멀티페이지 앱)

4개 HTML 파일이 nav 링크로 상호 연결된 구조. 서버 불필요, 브라우저에서 바로 열림.

```
landing.html   ← 메인 진입점. search/cv/dashboard로 링크 연결
search.html    ← 핵심 기능. universities.json 데이터 표시 + 필터
cv.html        ← 입시 서류 작성 도우미 (A4 템플릿 포함)
dashboard.html ← 지원 일정 D-day 관리
```

별도 CSS/JS 파일 만들지 말 것. 모든 것이 각 .html 안에 있어야 한다.

`hero-bg.html`은 쉐이더 프로토타입 파일 — 앱과 무관, 수정 불필요.

---

## 디자인 시스템

**폰트**
- 공통: `Inter` (모든 페이지)
- cv.html 추가: `Poppins` (A4 문서 본문)
- landing.html 추가: `Noto Sans KR` (한글 제목)
- dashboard.html 추가: `IBM Plex Mono` (날짜/수치), `Bebas Neue` (D-day 숫자)

**컬러 변수** (페이지별로 일부 다름 — 수정 전 해당 파일의 `:root` 확인)

---

## 레이아웃 규칙

- 헤더·필터바: `position: sticky` **사용 안 함** — 스크롤과 함께 움직임
- 예외: `cv.html`만 상단 네비·왼쪽 입력 패널(`.form-panel`)에 `sticky` 사용 (긴 폼 작성 UX)
- 모바일 기준: 375px 너비에서 정상 표시
- 카드 상세보기: 모바일 bottom-sheet 모달

---

## null 필드 표시 규칙

```
null → "미확인" 표시 (회색, 작은 글씨)
절대 빈칸으로 두지 말 것
절대 추측값 표시하지 말 것
```

```html
<!-- 예시 -->
<span class="unknown">미확인</span>
```

---

## 필터 기능 목록 (search.html 기준)

| 필터 | 타입 | 옵션 |
|------|------|------|
| 악기 | multi-select | 전체 악기 목록 |
| 언어조건 | single-select | 없음 / B1 / B2 / C1 / TestDaF / 전공별상이 / 미확인 |
| 언어증명서 제출시점 | single-select | 지원전 / 조건부 / 등록전 / 없음 / 미확인 |
| 1차 전형방식 | single-select | 영상 / 서류 / 영상+서류 / 바로현장 / 미확인 |
| 지원 플랫폼 | single-select | muvac / 자체포털 / 우편병행 |

---

## 데이터 로드 방식

현재: universities.json 데이터를 HTML 파일 안에 직접 JS 변수로 내장
향후: `fetch('./universities.json')` 으로 외부 파일 읽기

수정 시 데이터 로드 방식 바꾸지 말 것 (지은님 승인 필요).

---

## 수정해도 되는 것 vs 안 되는 것

| 수정 가능 | 수정 전 승인 필요 |
|-----------|-----------------|
| 카드 UI 디자인 | 필터 로직 변경 |
| 색상·폰트 조정 | 데이터 로드 방식 변경 |
| 모달 레이아웃 | 새 필터 항목 추가 |
| 텍스트 레이블 | universities.json 연동 방식 |

---

## 테스트 방법

```
파인더에서 landing.html 더블클릭 → 브라우저에서 열림
또는 터미널: open landing.html
```

Chrome 개발자도구 (F12) → Console 탭에서 에러 확인.
모바일 테스트: Chrome → F12 → 화면 상단 모바일 아이콘 클릭 → 375px 선택.
