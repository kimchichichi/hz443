# 01. 전체 출시 승인 — 점검 결과

**일시:** 2026-12-10  
**판정:** **FAIL (출시 승인 불가)**  
**근거:** 실제 서비스 도메인·HTTPS·롤백이 검증되지 않았고, 법적/문의 문구가 아직 “준비 중”이다.

| 항목 | 결과 | 근거 |
|------|------|------|
| 실제 서비스 도메인에서 접속 가능 | **FAIL / NOT TESTED** | `SITE_CONFIG.baseUrl` 비어 있음. Netlify 사이트·커스텀 도메인 미확인. 로컬 `127.0.0.1:8765`만 검증. |
| HTTPS 인증서 정상 작동 | **NOT TESTED** | 배포 도메인이 없어 인증서 검사 불가. |
| 모든 페이지가 정상적으로 열림 | **PASS (로컬)** | landing/search/cv/dashboard/legal/404 등 HTTP 200. |
| dist/ 오래된 빌드가 실수로 배포되지 않음 | **조건부 PASS** | `tools/build_public.sh`로 dist 재생성함(10:08). Netlify는 빌드 시 dist를 다시 만들므로 CI 배포면 안전. **수동으로 옛 dist만 올리면 위험.** 소스 수정 후 배포 전 빌드 필수. |
| `_unpublished/` 파일이 공개되지 않음 | **PASS (빌드 설정)** | `build_public.sh`가 unpublished를 복사하지 않음. 현재 dist에 leak 없음. |
| 테스트용 데이터·개발용 문구 제거 | **FAIL** | 문의/Impressum/개인정보 등에 **「준비 중」** 잔존. `contactEmail` 공란. 대시보드 `demo@example.com` 로컬 미리보기 경로 존재(의도적이나 출시 문구와 혼동 가능). |
| 모든 링크가 실제 목적지로 연결 | **PASS (로컬·내비)** | nav/footer 링크·주요 페이지 200. 학교 외부 링크 일부(슈투트가르트)는 타임아웃으로 재확인 필요 → 데이터 섹션. |
| 브라우저 콘솔에 치명적인 오류 없음 | **PASS (랜딩 스팟)** | landing 로드 시 수집된 fatal error 없음. 전 페이지 상시 모니터링은 미실시. |
| 서버 오류 및 404 페이지 정상 작동 | **부분 PASS** | `404.html` 존재·열림. 로컬 python 서버는 없는 경로에 HTTP 404. **방금** `netlify.toml`에 `/* → /404.html` status 404 추가. **프로덕션에서 404 본문·상태코드는 배포 후 재검증 필요.** |
| 배포 이전 버전으로 롤백할 수 있음 | **FAIL** | 프로젝트 단위 git remote/커밋·Netlify deploy history 미확인. 홈 디렉터리 git은 커밋 없음. 롤백 절차 문서화·검증 없음. |

## 섹션 01 요약

- **통과:** 로컬 페이지 오픈, unpublished 미포함, (재빌드 기준) dist 구성, 랜딩 콘솔 스팟 체크  
- **막힘:** 도메인/HTTPS 미검증, 롤백 불가 상태, “준비 중” 공개 문구, 프로덕션 404 미검증  

## 출시 승인 전에 필요한 것

1. 실제 도메인 확정 → `nav.js` `SITE_CONFIG.baseUrl` + Netlify DNS/HTTPS  
2. Netlify(또는 동등)에 배포 후 HTTPS·전체 URL·404 상태코드 실측  
3. `contactEmail` + Impressum 실정보 기입 (“준비 중” 제거)  
4. 프로젝트 전용 git remote + 배포 버전/롤백 방법 문서화  
5. 배포는 항상 `bash tools/build_public.sh`(또는 Netlify build command) 경유
