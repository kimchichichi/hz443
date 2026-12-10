# CLAUDE_CRAWLER.md — 크롤러 코드 규칙

> 크롤러(`crawl_pipeline.py` 및 아래 모듈들)를 수정하거나 디버깅할 때 이 파일을 읽어라.
> 마스터 규칙(CLAUDE.md)도 반드시 읽어야 한다.

---

## 크롤러의 역할 (딱 하나)

```
페이지 변경 감지 → 이메일 알림
```

데이터 확정은 크롤러가 하지 않는다. 지은님이 한다.
AI 추출(`extract_with_claude`)은 참고용일 뿐, universities.json을 자동 확정하지 않는다.

---

## 파이프라인 흐름

```
1. universities.json 읽기 (24개 학교)
        ↓
2. 각 학교 bewerbung_url 크롤링 (BeautifulSoup)
        ↓
3. 이전 해시(page_hashes.json)와 비교
        ↓
4. 변경 감지 시 → AI로 변경 내용 분석 (참고용)
        ↓
5. crawl_log.json에 실행 기록 저장 + 이메일 발송
```

---

## 모듈 구조 (역할만)

| 파일 | 역할 |
|------|------|
| `crawl_pipeline.py` | 공통 설정, 크롤링·해시·이메일. **실행 진입점**: `python crawl_pipeline.py` |
| `crawl_run.py` | `run()` 메인 루프 (학교 순회, 저장, 이메일 여부 판단) |
| `crawl_partial.py` | 부분확인 학교 심화 크롤. 결과는 `crawl_log.json`에만 기록 |
| `crawl_claude_extract.py` | Claude API 호출 및 `extract_with_claude` (`ANTHROPIC_API_KEY` 여기서 참조) |
| `crawl_logging.py` | `log()` 출력 |

순환 import를 막기 위해 `crawl_pipeline.py`의 `if __name__ == "__main__"` 블록에서만 `crawl_run`을 불러온다.

---

## 환경 변수 4개

| 변수명 | 설명 | 없으면 |
|--------|------|--------|
| `ANTHROPIC_API_KEY` | Claude API 키 | AI 추출 건너뜀 (크롤링은 계속) |
| `EMAIL_SENDER` | 발신 Gmail | 이메일 발송 건너뜀 |
| `EMAIL_PASSWORD` | Gmail 앱 비밀번호 | 이메일 발송 건너뜀 |
| `EMAIL_RECEIVER` | 수신 이메일 | 이메일 발송 건너뜀 |

> 환경변수 없어도 크롤링 자체는 실행된다. 로컬 테스트 시 유용.

---

## 자동 생성 파일들

```
page_hashes.json   ← 변경 감지용 SHA256 해시. 삭제하면 첫 실행으로 인식.
crawl_log.json     ← 실행 결과·학교별 크롤링 메타데이터·AI 참고 추출 로그.
snapshots/         ← 크롤링 원본 텍스트. 보호됨, 삭제 금지.
```

크롤러 실행 메타데이터(`crawl_status`, `last_crawled`, `page_changed`, `ai_extracted_data`)는 `universities.json` 학교 객체에 쓰지 않는다.
`universities.json`은 지은님이 공식 원문을 확인한 확정 데이터만 담는다.

---

## AI 참고 추출 규칙

AI 추출(`extract_with_claude`)은 변경 감지 시 참고용으로만 실행한다.
결과는 `crawl_log.json`에 저장하고, `universities.json` 확정 필드에는 자동 병합하지 않는다.

확인된 값을 반영하려면 지은님이 공식 페이지/PDF를 직접 확인한 뒤 해당 필드만 수정한다.

---

## 코드 수정 시 주의사항

- 모든 주석은 **한국어**
- `time.sleep(2)` — 서버 부하 방지용, 줄이지 말 것
- `timeout=20` — 느린 학교 사이트 대비, 줄이지 말 것
- `text[:5000]` — AI 토큰 비용 제한, 늘리려면 지은님 승인 필요

---

## 자주 발생하는 오류와 해결법

| 오류 | 원인 | 해결 |
|------|------|------|
| `HTTP 403` | 봇 차단 | HEADERS User-Agent 확인 |
| `Timeout` | 학교 서버 느림 | 정상, 로그에 기록되고 넘어감 |
| `JSON 파싱 실패` | AI 응답 형식 오류 | `re.sub(r"```json|```", "", raw)` 확인 |
| `이메일 발송 실패` | 앱 비밀번호 오류 | Gmail 앱 비밀번호 재생성 |

---

## 로컬 테스트 방법

```bash
# 터미널에서 (Mac 기준)
cd 프로젝트폴더
pip install -r requirements.txt
python crawl_pipeline.py
```

이메일 없이 크롤링만 테스트하려면 환경변수 없이 실행하면 된다.
"이메일 환경변수 없음 → 발송 건너뜀" 메시지가 뜨면 정상.
