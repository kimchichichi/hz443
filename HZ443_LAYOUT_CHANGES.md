# HZ443 HTML별 레이아웃 변경

작성일: 2026-12-09

## 적용 방식

루트와 `guides/`의 HTML 20개에 페이지별 레이아웃 스타일을 적용했다. 기존 기능과 데이터 로드 방식은 바꾸지 않았다. `universities.json`, `AGENTS.md`, `docs/*.md`는 수정하지 않았다.

공통 규칙:

- 검정 `#0A0A0A`, 오프화이트 `#F2EFE6`, 형광 라임 `#C8FF2E`, 파랑 `#315CFF`
- 각진 섹션·버튼·입력창
- 얇은 검정선과 격자
- 큰 숫자와 모노 라벨
- 미확인은 회색 유지
- 모바일에서 한 열로 재배치

## 페이지별 레이아웃

| 파일 | 레이아웃 |
|---|---|
| `index.html` | 검정 배경 위 라임 포스터형 진입 화면 |
| `landing.html` | 거대한 HZ443, 격자 배경, 검은 악기 선택 패널, 라인업 행, 라임 마지막 화면 |
| `search.html` | 큰 질문과 결과 수, 각진 필터, 두 열 학교 행, 검정 비교 트레이 |
| `dashboard.html` | 검은 사이드바, 검은 히어로 타일, 큰 D-day, 격자형 학교 목록 |
| `cv.html` | 오프화이트 입력 패널, 어두운 미리보기 무대, 라임 그림자의 A4 종이, 검은 저장 바 |
| `glossary.html` | 거대한 GLOSSAR 성격의 제목, 큰 검색창, 사전 행 목록 |
| `guides/index.html` | 네 가이드를 큰 번호와 제목의 목차 행으로 표시 |
| `guides/language.html` | 큰 제목, 검은 표 머리글, 어학 등급 숫자 강조 |
| `guides/piano.html` | PIANO 라벨, 도시 코드, 라인업형 학교 표 |
| `guides/deadlines.html` | 겨울학기 날짜 열 강조, 큰 날짜 숫자 |
| `guides/fees.html` | 금액 오른쪽 정렬, 큰 EUR 숫자, 가격표형 표 |
| `about.html` | 브랜드 선언문형 큰 제목과 구간선 |
| `sources.html` | 검증 원칙을 큰 제목과 행 목록으로 표시 |
| `contact.html` | 오류 신고 우선, 각진 문의 박스와 검은 메일 버튼 |
| `advertising.html` | 현재 원칙을 라임 박스로 강조 |
| `impressum.html` | 조용한 법률 문서 레이아웃 |
| `privacy.html` | 좁은 본문 폭의 개인정보 문서 레이아웃 |
| `refund.html` | 조건을 행 목록으로 읽는 문서 레이아웃 |
| `payment-success.html` | 검정 배경, 오프화이트 상태 카드, 라임 그림자 |
| `404.html` | 라임 배경과 거대한 404 숫자 |

## 확인

- HTML 20개 구조 검사 통과
- `nav.js` 문법 검사 통과
- `universities.json` JSON 검사 통과
- 실제 브라우저 렌더링 스크린샷 검사는 이 작업 환경에서 수행하지 못함

## 다음 확인

브라우저에서 `landing.html`, `search.html`, `dashboard.html`, `cv.html`을 먼저 확인한다. 특히 모바일 375px에서 검색 카드, 대시보드 타일, CV 입력·미리보기 전환이 겹치지 않는지 본다.

## 애니메이션과 글꼴 정리

- JetBrains Mono와 monospace 선언을 제거했다.
- 한글 문장 안 숫자와 영문도 Pretendard로 표시하고, 라벨 안에서는 같은 굵기를 상속한다.
- 페이지·제목·카드·표 행에 순차 등장 애니메이션을 넣었다.
- 버튼, 학교 카드, 가이드 행, 용어 행에 hover 이동 효과를 넣었다.
- `prefers-reduced-motion`에서는 애니메이션과 전환을 끈다.
