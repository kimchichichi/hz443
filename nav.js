/**
 * nav.js — 공유 네비게이션 컴포넌트
 * 모든 페이지에서 <script src="nav.js"></script> 한 줄로 동일한 nav를 주입합니다.
 * CSS도 함께 주입하므로 각 페이지의 nav 스타일 차이가 없습니다.
 */
(function () {
  // ── 사이트 공개 설정 (문의 메일·도메인은 여기만 수정) ──
  // contactEmail 을 채우면 푸터·개인정보·문의 모달이 자동으로 mailto 로 바뀝니다.
  var SITE_CONFIG = window.SITE_CONFIG || {
    contactEmail: '',
    // 예: 'https://example.com' — 비우면 현재 origin 사용(파일 직접 열면 생략)
    baseUrl: '',
    siteName: 'HZ443',
    defaultDescription: '독일 국립음대 24곳의 마감·어학·1차 전형을 비교합니다. 확인된 것만 보여 주고, 모르는 항목은 미확인으로 둡니다.'
  };
  window.SITE_CONFIG = SITE_CONFIG;

  function getContactEmail() {
    return String(SITE_CONFIG.contactEmail || '').trim();
  }
  window.getContactEmail = getContactEmail;

  function contactLinkHtml(label) {
    var email = getContactEmail();
    if (!email) {
      return '<span class="slf-contact-soon" aria-label="문의 메일은 곧 공개합니다">문의 메일 준비 중</span>';
    }
    var text = label || email;
    return '<a href="mailto:' + email + '">' + text + '</a>';
  }
  window.contactLinkHtml = contactLinkHtml;

  // data-site-contact 요소에 메일 채우기
  function applyContactSlots() {
    var email = getContactEmail();
    document.querySelectorAll('[data-site-contact]').forEach(function (el) {
      var emptyLabel = el.getAttribute('data-contact-empty') || '문의 메일 준비 중';
      if (!email) {
        if (el.tagName === 'A') {
          el.removeAttribute('href');
          el.setAttribute('aria-disabled', 'true');
        }
        el.textContent = emptyLabel;
        return;
      }
      if (el.tagName === 'A') {
        el.href = 'mailto:' + email;
        el.removeAttribute('aria-disabled');
        if (el.getAttribute('data-contact-label') === 'email' || !el.textContent.trim() || el.textContent.indexOf('준비') !== -1) {
          el.textContent = email;
        }
      } else {
        el.textContent = email;
      }
    });
  }
  window.applyContactSlots = applyContactSlots;

  // ── 경로 헬퍼: guides/ 하위에서도 루트 링크·JSON이 깨지지 않게 ──
  var pathParts = location.pathname.replace(/\\/g, '/').split('/').filter(Boolean);
  var fileName = (pathParts[pathParts.length - 1] || '').split('?')[0].split('#')[0];
  var inGuides = pathParts.indexOf('guides') !== -1;
  // guides/ 폴더에서 index만 열리면 파일명이 비거나 index.html
  if (inGuides && (!fileName || fileName === 'guides')) fileName = 'index.html';
  if (!fileName || fileName === '/' ) fileName = 'landing.html';
  // 루트의 index.html 은 랜딩으로 취급
  if (!inGuides && (fileName === 'index.html' || fileName === '')) fileName = 'landing.html';
  var ROOT = inGuides ? '../' : '';
  // canonical·활성 메뉴용 사이트 상대 경로 (예: guides/piano.html)
  var pageRel = inGuides ? ('guides/' + fileName) : fileName;
  window.SITE_ROOT = ROOT;
  window.SITE_PAGE = pageRel;

  // canonical + Open Graph (페이지에 이미 있으면 덮지 않음)
  (function injectSeo() {
    var page = pageRel;
    if (page === 'index.html') page = 'landing.html';
    var base = String(SITE_CONFIG.baseUrl || '').replace(/\/$/, '');
    if (!base && /^https?:$/.test(location.protocol)) base = location.origin;
    var abs = base ? (base + '/' + page) : '';
    if (abs && !document.querySelector('link[rel="canonical"]')) {
      var canon = document.createElement('link');
      canon.rel = 'canonical';
      canon.href = abs;
      document.head.appendChild(canon);
    }
    var title = document.title || SITE_CONFIG.siteName;
    var descEl = document.querySelector('meta[name="description"]');
    var desc = (descEl && descEl.content) || SITE_CONFIG.defaultDescription;
    function setOg(prop, content) {
      if (!content || document.querySelector('meta[property="' + prop + '"]')) return;
      var m = document.createElement('meta');
      m.setAttribute('property', prop);
      m.content = content;
      document.head.appendChild(m);
    }
    setOg('og:title', title);
    setOg('og:description', desc);
    setOg('og:type', 'website');
    setOg('og:locale', 'ko_KR');
    setOg('og:site_name', SITE_CONFIG.siteName);
    if (abs) setOg('og:url', abs);
    // 공유 미리보기 이미지 (절대 URL일 때만 — 상대경로는 카카오/페이스북이 무시함)
    if (base) {
      setOg('og:image', base + '/assets/hero-atmosphere.jpg');
      setOg('og:image:alt', SITE_CONFIG.siteName + ' — 독일 국립음대 입시 비교');
    }
  })();

  // ── 공통 폰트 로드: Pretendard(UI·디스플레이) + Archivo(브랜드) ──
  if (!document.getElementById('nav-shared-fonts')) {
    const pre1 = document.createElement('link');
    pre1.rel = 'preconnect';
    pre1.href = 'https://fonts.googleapis.com';
    const pre2 = document.createElement('link');
    pre2.rel = 'preconnect';
    pre2.href = 'https://fonts.gstatic.com';
    pre2.crossOrigin = 'anonymous';
    const pre3 = document.createElement('link');
    pre3.rel = 'preconnect';
    pre3.href = 'https://cdn.jsdelivr.net';
    pre3.crossOrigin = 'anonymous';
    const fonts = document.createElement('link');
    fonts.id = 'nav-shared-fonts';
    fonts.rel = 'stylesheet';
    fonts.href = 'https://fonts.googleapis.com/css2?family=Archivo:wght@800;900&family=JetBrains+Mono:wght@400;500;700&display=swap';
    document.head.appendChild(pre1);
    document.head.appendChild(pre2);
    document.head.appendChild(pre3);
    document.head.appendChild(fonts);
  }
  /* Pretendard는 페이지에서 이미 로드했을 수 있음 — 중복 방지 */
  if (!document.querySelector('link[href*="pretendard"]')) {
    const pretendard = document.createElement('link');
    pretendard.id = 'nav-shared-pretendard';
    pretendard.rel = 'stylesheet';
    pretendard.setAttribute('as', 'style');
    pretendard.crossOrigin = 'anonymous';
    pretendard.href = 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';
    document.head.appendChild(pretendard);
  }

  // ── nav CSS 주입 (페이지별 스타일 차이 제거) ──
  if (!document.getElementById('nav-shared-style')) {
    const style = document.createElement('style');
    style.id = 'nav-shared-style';
    style.textContent = `
#mainNav {
  position: sticky;
  top: 0;
  z-index: 200;
  height: 60px;
  padding: 0 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #F4F1EA;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(17,17,17,0.18);
  flex-shrink: 0;
  transition: background 0.35s, border-color 0.35s;
}
.nav-logo {
  font-family: var(--sans, 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif);
  font-size: 14px;
  font-weight: 600;
  color: var(--teal);
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
  letter-spacing: -0.02em;
  text-transform: none;
}
.nav-logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.nav-logo-sub {
  font-family: var(--sans, 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif);
  font-size: 11px;
  font-weight: 500;
  color: #777777;
  opacity: 1;
  letter-spacing: -0.02em;
  text-transform: none;
  font-style: normal;
}
.nav-wordmark {
  font-family: 'Space Grotesk', Arial, sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.07em;
  color: #111111;
  line-height: 1;
}
.nav-wordmark span { font-weight: 500; }
@media (max-width: 520px) {
  .nav-logo-text {
    flex-direction: row;
    align-items: baseline;
    gap: 8px;
  }
  .nav-logo-sub { font-size: 11px; white-space: nowrap; }
}
.brand-tabbar { display: none; }
@media (max-width: 700px) {
  .brand-tabbar {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 190;
    background: #111111;
    padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
  }
  .brand-tabbar a {
    min-height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #F4F1EA;
    text-decoration: none;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .brand-tabbar a[aria-current="page"] { color: #C8FF2E; }
  body.has-brand-tabbar {
    padding-bottom: calc(64px + env(safe-area-inset-bottom, 0px));
  }
  body.has-brand-tabbar.has-mobile-filter {
    padding-bottom: calc(132px + env(safe-area-inset-bottom, 0px));
  }
  body.has-brand-tabbar .mobile-quick-cta { display: none !important; }
  body.has-brand-tabbar #mobileFilterFab {
    bottom: calc(76px + env(safe-area-inset-bottom, 0px));
  }
  body.has-brand-tabbar #scrollTopBtn {
    bottom: calc(76px + env(safe-area-inset-bottom, 0px));
  }
}
/* 본문 링크는 파랑. 주 버튼은 라임 점 */
main a,
.section-inner a,
article a,
.page-back a {
  color: #315CFF;
}
.btn-primary,
.btn-primary-dark,
.btn-gold,
.price-btn,
.filter-search-submit {
  background: #C8FF2E !important;
  color: #111111 !important;
  border-color: #111111 !important;
}
.btn-primary:hover,
.btn-primary-dark:hover,
.btn-gold:hover,
.price-btn:hover,
.filter-search-submit:hover {
  background: #d6ff6a !important;
  color: #111111 !important;
}
.nav-flag {
  display: none;
  flex-direction: column;
  width: 20px;
  height: 14px;
  border-radius: 3px;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid rgba(17,17,17,0.15);
}
.nav-flag span { flex: 1; display: block; }
.nav-flag .f1 { background: #1C1C1C; }
.nav-flag .f2 { background: #CC0000; }
.nav-flag .f3 { background: #FFCC00; }
.nav-links { display: flex; align-items: center; gap: 4px; }
.nav-link {
  font-family: var(--sans, 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif);
  font-size: 13px;
  font-weight: 500;
  color: var(--teal-mid);
  text-decoration: none;
  padding: 7px 14px;
  border-radius: var(--radius-pill, 18px);
  border: 1px solid transparent;
  letter-spacing: -0.02em;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
}
.nav-link:hover {
  color: var(--teal);
  border-color: rgba(17,17,17,0.18);
  background: rgba(17,17,17,0.05);
}
.nav-link.active {
  color: var(--teal-dark);
  background: transparent;
  border-color: transparent;
  text-decoration: none;
}
.nav-link-badge {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--teal-mid, #555555);
  background: rgba(17,17,17,0.08);
  border-radius: 999px;
  padding: 2px 7px;
  line-height: 1.3;
}
.nav-cta {
  font-size: 13px;
  font-weight: 600;
  color: #F4F1EA;
  background: #111111;
  padding: 7px 18px;
  border-radius: var(--radius-pill, 18px);
  border: none;
  text-decoration: none;
  cursor: pointer;
  font-family: var(--sans, 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif);
  letter-spacing: -0.02em;
  text-transform: none;
  transition: background 0.25s, color 0.25s;
  margin-left: 10px;
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
}
.nav-cta:hover { background: #111111; color: #C8FF2E; }
.nav-mobile-toggle {
  display: none;
  background: transparent;
  border: 1px solid rgba(17,17,17,0.18);
  border-radius: var(--radius-pill, 18px);
  width: 40px;
  height: 40px;
  cursor: pointer;
  color: var(--teal-mid);
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nav-mobile-toggle:hover { background: rgba(17,17,17,0.05); }
.nav-overlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 299;
  background: rgba(17,17,17,0.45);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
}
.nav-overlay.open { display: block; }
.nav-drawer {
  position: fixed;
  top: 0; right: 0; bottom: 0;
  width: min(300px, 82vw);
  max-width: 100vw;
  background: var(--off-white, #F4F1EA);
  z-index: 300;
  display: flex;
  flex-direction: column;
  /* 닫힌 드로어가 document 가로 스크롤을 만들지 않게 */
  transform: translate3d(100%, 0, 0);
  transition: transform 0.28s cubic-bezier(.16,1,.3,1), visibility 0.28s;
  box-shadow: -8px 0 40px rgba(17,17,17,0.14);
  visibility: hidden;
  pointer-events: none;
  overflow: hidden;
}
.nav-drawer.open {
  transform: translate3d(0, 0, 0);
  visibility: visible;
  pointer-events: auto;
}
html {
  overflow-x: clip;
}
.nav-drawer-hd {
  height: 60px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(17,17,17,0.1);
  flex-shrink: 0;
}
.nav-drawer-close {
  background: none;
  border: 1px solid rgba(17,17,17,0.15);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  cursor: pointer;
  color: var(--teal-mid);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}
.nav-drawer-close:hover { background: rgba(17,17,17,0.06); }
.nav-drawer-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
  gap: 4px;
  overflow-y: auto;
}
.nav-drawer-body .nav-link {
  width: 100%;
  justify-content: flex-start;
  font-size: 15px;
  padding: 12px 16px;
  min-height: 48px;
  border-radius: 12px;
}
.nav-drawer-ft {
  padding: 16px;
  border-top: 1px solid rgba(17,17,17,0.1);
  flex-shrink: 0;
}
.nav-drawer-ft .nav-cta {
  width: 100%;
  justify-content: center;
  margin-left: 0;
  min-height: 48px;
  border-radius: 14px;
  font-size: 14px;
}
#nav-autosave-indicator {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 500;
  color: var(--teal-mid);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  letter-spacing: -0.1px;
  white-space: nowrap;
}
#nav-autosave-indicator.visible { opacity: 1; }
.nav-autosave-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2db48d;
  flex-shrink: 0;
}
@media (max-width: 860px) {
  #mainNav { padding: 0 24px; }
}
@media (max-width: 700px) {
  #mainNav { height: 54px; padding: 0 16px; }
  .nav-links { display: none; }
  .nav-mobile-toggle { display: inline-flex; }
  .nav-logo-sub { display: none; }
}
/* 페이지별 CSS·글꼴 변수가 네비를 바꾸지 못하게 고정. 현재 페이지만 밑줄이 다르다. */
#mainNav,
.nav-drawer {
  font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif !important;
}
#mainNav {
  height: 60px !important;
  min-height: 60px !important;
  padding: 0 50px !important;
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 12px !important;
  background: #F2EFE6 !important;
  border-bottom: 1px solid #0A0A0A !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
#mainNav .nav-logo,
#mainNav .nav-logo-text,
#mainNav .nav-logo-sub,
#mainNav .nav-link,
#mainNav .nav-cta,
#mainNav .nav-link-badge,
.nav-drawer .nav-logo,
.nav-drawer .nav-logo-text,
.nav-drawer .nav-logo-sub,
.nav-drawer .nav-link,
.nav-drawer .nav-cta {
  font-family: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif !important;
  text-transform: none !important;
  letter-spacing: -0.02em !important;
}
#mainNav .nav-logo {
  min-width: 0 !important;
  max-width: none !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  color: #111111 !important;
}
#mainNav .nav-logo-sub {
  font-size: 11px !important;
  font-weight: 500 !important;
  color: #777777 !important;
  opacity: 1 !important;
}
#mainNav .nav-wordmark,
.nav-drawer .nav-wordmark {
  font-family: 'Archivo', 'Arial Black', sans-serif !important;
  font-size: 22px !important;
  font-weight: 900 !important;
  letter-spacing: -0.06em !important;
  color: #0A0A0A !important;
  line-height: 1 !important;
}
#mainNav .nav-link,
.nav-drawer .nav-link {
  font-size: 14px !important;
  font-weight: 700 !important;
  /* 기본은 잉크. 검정 네비(berlin)는 부모 color=paper를 inherit */
  color: #0A0A0A !important;
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  opacity: 1 !important;
  transform: none !important;
  letter-spacing: -0.03em !important;
}
#mainNav .nav-link:hover,
.nav-drawer .nav-link:hover,
#mainNav .nav-link.active,
.nav-drawer .nav-link.active,
#mainNav .nav-link.active:hover,
.nav-drawer .nav-link.active:hover {
  /* #0A0A0A 고정 금지 — 검정 바에서 글자가 사라짐 */
  color: inherit !important;
  background: transparent !important;
  border-color: transparent !important;
  opacity: 1 !important;
  transform: none !important;
}
#mainNav .nav-link.active,
.nav-drawer .nav-link.active {
  box-shadow: inset 0 -3px 0 #C8FF2E !important;
  text-decoration: none !important;
}
#mainNav .nav-link:active,
.nav-drawer .nav-link:active {
  opacity: 1 !important;
  transform: none !important;
}
#mainNav .nav-meta,
.nav-drawer .nav-meta {
  font-family: 'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,system-ui,'Noto Sans KR',sans-serif !important;
  font-weight: 700 !important;
  font-size: 12px !important;
  font-weight: 500 !important;
  letter-spacing: 0.08em !important;
  color: #0A0A0A !important;
  margin-left: 8px !important;
}
.nav-drawer .nav-meta {
  margin: 16px 16px 0 !important;
}
#mainNav .nav-mobile-toggle {
  width: 44px !important;
  height: 44px !important;
  min-width: 44px !important;
  min-height: 44px !important;
  color: #0A0A0A !important;
  background: transparent !important;
  border: 1px solid #0A0A0A !important;
  border-radius: 0 !important;
}
.nav-drawer {
  background: #F2EFE6 !important;
  box-shadow: -8px 0 0 #C8FF2E !important;
}
.nav-drawer-close {
  border-radius: 0 !important;
  width: 44px !important;
  height: 44px !important;
  border: 1px solid #0A0A0A !important;
  color: #0A0A0A !important;
}
.nav-drawer-body .nav-link {
  border-radius: 0 !important;
}
@media (max-width: 860px) {
  #mainNav { padding: 0 24px !important; }
}
@media (max-width: 700px) {
  #mainNav {
    height: 56px !important;
    min-height: 56px !important;
    padding: 0 16px !important;
  }
  #mainNav .nav-links { display: none !important; }
  #mainNav .nav-mobile-toggle { display: inline-flex !important; }
  #mainNav .nav-logo-text {
    flex-direction: row !important;
    align-items: baseline !important;
    gap: 8px !important;
  }
  #mainNav .nav-logo-sub { display: inline !important; }
}
/* 공통 푸터 — 종이와 1px 선. 페이지마다 색이 달라지지 않음 */
.site-legal-footer {
  box-sizing: border-box; /* width:100% + padding 이 content-box면 가로 스크롤 생김 */
  width: 100%;
  max-width: 100%;
  align-self: stretch;
  flex-shrink: 0;
  background: #F2EFE6;
  border-top: 1px solid #0A0A0A;
  color: rgba(17,17,17,0.62);
  font-family: var(--sans, 'Pretendard Variable', Pretendard, sans-serif);
  text-align: center;
  padding: 16px 20px calc(18px + env(safe-area-inset-bottom, 0px));
  word-break: keep-all;
  overflow-x: clip;
}
.site-legal-footer .slf-brand-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 16px;
  margin: 0 0 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(17,17,17,0.08);
}
.site-legal-footer .slf-brand {
  font-family: 'Archivo', 'Arial Black', sans-serif;
  font-size: 18px;
  font-weight: 900;
  color: #0A0A0A;
  letter-spacing: -0.06em;
}
.site-legal-footer .slf-brand-row a {
  font-size: 13px;
  font-weight: 600;
  color: #111111;
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
}
.site-legal-footer .slf-brand-row a:hover {
  text-decoration: underline;
  text-underline-offset: 2px;
}
.site-legal-footer .slf-meta {
  margin: 0 0 4px;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
  color: rgba(17,17,17,0.55);
  letter-spacing: -0.01em;
}
.site-legal-footer .slf-meta .slf-updated:empty { display: none; }
.site-legal-footer .slf-links {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0 4px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.4;
}
.site-legal-footer .slf-contact-soon {
  color: rgba(17,17,17,0.55);
  font-size: 12px;
  font-weight: 600;
  min-height: 44px;
  padding: 10px 10px;
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
}
.site-legal-footer .slf-links a {
  color: rgba(17,17,17,0.82);
  text-decoration: none;
  min-height: 44px;
  padding: 10px 10px;
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  border-radius: 6px;
}
.site-legal-footer .slf-links a:hover {
  color: #111111;
  background: rgba(17,17,17,0.05);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.site-legal-footer .slf-links a[aria-current="page"] {
  color: #0A0A0A;
  text-decoration: underline;
  text-decoration-color: #C8FF2E;
  text-decoration-thickness: 3px;
  text-underline-offset: 3px;
}
.site-legal-footer a:focus-visible {
  outline: 2px solid #111111;
  outline-offset: 3px;
  border-radius: 4px;
}
/* 랜딩만: 본문 1100px 왼쪽 선에 맞춤 */
.site-legal-footer.slf-align-start {
  text-align: left;
  padding-left: max(20px, var(--page-gutter, 20px), calc((100% - var(--content-width, 1100px)) / 2));
  padding-right: max(20px, var(--page-gutter, 20px), calc((100% - var(--content-width, 1100px)) / 2));
}
.site-legal-footer.slf-align-start .slf-brand-row,
.site-legal-footer.slf-align-start .slf-links {
  justify-content: flex-start;
}
/* 짧은 페이지(개인정보·환불 등): 푸터를 화면 맨 아래로 */
html.slf-stick-bottom { height: 100%; }
html.slf-stick-bottom body {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  min-height: 100dvh;
}
html.slf-stick-bottom .site-legal-footer {
  margin-top: auto;
}
/* 다크 크롬(로그인 등) 위에서도 밴드는 밝게 유지 — 글자만 살짝 진하게 */
body:has(.login-screen:not([hidden]):not(.hidden)) .site-legal-footer,
body.dark-chrome .site-legal-footer {
  background: #F2EFE6;
  border-top-color: #0A0A0A;
}
/* 서류 화면: 에디터 높이를 줄여 푸터가 화면 안에 남게 */
@media (min-width: 961px) {
  body:has(#root) #root {
    flex: 1 1 auto;
    height: auto;
    min-height: 0;
  }
}
/* 휴대폰 서류 화면: 어두운 칸은 그대로 두고, 아래 탭 높이만 페이지 여백으로 비운다 */
@media (max-width: 960px) {
  body:has(#root) {
    padding-bottom: calc(60px + env(safe-area-inset-bottom, 0px));
  }
}
/* 대시보드: 화면 높이를 확정해야 로그인 칸이 늘어나고 푸터가 아래에 붙는다 */
html:has(#appScreen) { height: 100%; }
body:has(#appScreen) {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 100%;
  overflow: auto;
}
body.app-active:has(#appScreen) {
  height: 100vh;
  overflow: hidden;
}
body:has(#appScreen) #appScreen.hidden {
  display: none !important;
}
body:has(#appScreen) #appScreen {
  height: auto !important;
  flex: 1 1 auto;
  min-height: 0;
}
body:has(#appScreen) .login-screen {
  flex: 1 1 0 !important;
  min-height: 0 !important;
}
/* 떠 있는 버튼이 마지막 줄을 가릴 때만 페이지 아래에 여백. 푸터 칸은 키우지 않는다 */
@media (max-width: 1024px) {
  body.has-sticky-cta {
    padding-bottom: calc(72px + env(safe-area-inset-bottom, 0px));
  }
}
@media (max-width: 700px) {
  body.has-mobile-filter {
    /* 검색 알약(약 48px) + 16px. 목록 끝이 버튼에 가리지 않게 */
    padding-bottom: calc(84px + env(safe-area-inset-bottom, 0px));
  }
}

/* ══ Design QA 2026-12-10: 전역 토큰·각진 UI·터치·모노 글꼴 ══ */
:root {
  --hz-ink: #0A0A0A;
  --hz-paper: #F2EFE6;
  --hz-signal: #C8FF2E;
  --hz-blue: #315CFF;
  --hz-gray: #77736A;
  --hz-danger: #C0392B;
  --hz-line: rgba(10,10,10,.2);
  --radius-pill: 0px;
  --radius-card: 0px;
  --radius-section: 0px;
  --font-display: 'Archivo', 'Arial Black', sans-serif;
  --font-sans: 'Pretendard Variable', Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Noto Sans KR', sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --tap-min: 44px;
}
html { overflow-x: clip; }
body {
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
/* 네비: 알약·글래스 제거, 각진 컨트롤 */
#mainNav {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
#mainNav .nav-link,
#mainNav .nav-cta,
#mainNav .nav-mobile-toggle,
.nav-drawer .nav-link,
.nav-drawer .nav-cta,
.nav-drawer-close,
.nav-link-badge {
  border-radius: 0 !important;
}
#mainNav .nav-link,
.nav-drawer .nav-link {
  min-height: var(--tap-min) !important;
  padding: 10px 12px !important;
}
/* 메타·날짜·표: JetBrains Mono */
.nav-meta,
.card-city,
.card-name-de,
.result-count,
.deadline-date,
.dday,
.kpi-value,
.mono,
time,
.slf-meta,
.slf-updated,
th,
.alpha-btn,
.tab-badge,
.filter-toggle-count,
.compare-tray-label,
code, kbd, samp {
  font-family: var(--font-mono) !important;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
/* 공통 인터랙션: 각진 면 + 최소 터치 */
button,
.btn,
.chip,
.filter-chip,
.empty-pop-chip,
.tab,
.saved-toggle,
.icon-btn,
.alpha-btn,
.sort-btn,
.wizard-opt,
.filter-wizard-link,
.empty-wizard-link,
.bento-add-btn,
#scrollTopBtn {
  border-radius: 0 !important;
}
.filter-wizard-link,
.empty-wizard-link,
a.filter-wizard-link {
  display: inline-flex !important;
  align-items: center !important;
  min-height: var(--tap-min) !important;
  padding: 10px 4px !important;
  box-sizing: border-box !important;
}
.icon-btn,
.alpha-btn {
  min-width: var(--tap-min) !important;
  min-height: var(--tap-min) !important;
  width: auto !important;
  height: auto !important;
  box-sizing: border-box !important;
}
.tab,
.saved-toggle,
.chip,
.filter-chip,
.empty-pop-chip,
.wizard-opt,
.hc-pop-chip,
.example-toggle {
  min-height: var(--tap-min) !important;
  box-sizing: border-box !important;
}
.hc-pop-chip,
.example-toggle {
  display: inline-flex !important;
  align-items: center !important;
  padding-top: 10px !important;
  padding-bottom: 10px !important;
}
#scrollTopBtn {
  border-radius: 0 !important;
  box-shadow: 4px 4px 0 var(--hz-signal) !important;
}
/* 포커스: 링크 블루로 명확 */
:focus-visible {
  outline: 3px solid var(--hz-blue) !important;
  outline-offset: 3px !important;
}
@media (prefers-reduced-motion: reduce) {
  #mainNav, .nav-drawer, .nav-overlay, button, a {
    transition: none !important;
    animation: none !important;
  }
}
    `;
    document.head.appendChild(style);
    // 페이지 맨 아래 <style>보다 뒤에 두어, 나중에 적힌 규칙이 네비를 덮지 않게 한다
    const pinStyle = function () {
      const node = document.getElementById('nav-shared-style');
      if (node) document.body.appendChild(node);
    };
    if (document.body) pinStyle();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', pinStyle);
    }
  }
  // 현재 페이지 (상단에서 계산한 fileName / pageRel 사용)
  const page = fileName;
  const pagePath = pageRel;

  // 상단·드로어 — 학교 비교 → 일정 → 서류 → 가이드
  const NAV_LINKS = [
    [ROOT + 'search.html',       '학교 찾기'],
    [ROOT + 'dashboard.html',    '내 일정'],
    [ROOT + 'cv.html',           '서류'],
    [ROOT + 'guides/index.html', '가이드'],
  ];
  const DRAWER_LINKS = NAV_LINKS;

  function linkHTML(href, text, badge) {
    // 루트 prefix 제거 후 비교 (가이드 하위에선 가이드 메뉴 전체 활성)
    const bare = href.replace(/^\.\.\//, '').split('#')[0];
    const isGuideLink = bare === 'guides/index.html';
    const isActive = (bare === pagePath)
      || (isGuideLink && inGuides)
      || (!inGuides && bare === page && bare.indexOf('/') === -1);
    const badgeHtml = badge
      ? `<span class="nav-link-badge">${badge}</span>`
      : '';
    return `<a class="nav-link${isActive ? ' active' : ''}" href="${href}">${text}${badgeHtml}</a>`;
  }

  // 오른쪽 끝은 알약 버튼 대신 국가·학교 수. 학교 찾기는 메뉴 항목이다.

  // cv.html 전용: 자동저장 인디케이터 (다른 페이지에서는 숨김)
  const autosaveHTML = `<div id="nav-autosave-indicator" aria-live="polite" style="${pagePath !== 'cv.html' ? 'display:none;' : ''}"><span class="nav-autosave-dot"></span>자동 저장됨 · 방금</div>`;

  const mainLinksHTML = NAV_LINKS.map(([h, t]) => linkHTML(h, t)).join('\n    ');
  const drawerLinksHTML = DRAWER_LINKS.map(([h, t, b]) => linkHTML(h, t, b)).join('\n    ');

  const NAV_HTML = `
<nav id="mainNav">
  <a class="nav-logo" href="${ROOT}landing.html" aria-label="HZ443, 독일 국립음대 24곳 입시 비교">
    <span class="nav-wordmark">HZ443</span>
  </a>
  ${autosaveHTML}
  <div class="nav-links">
    ${mainLinksHTML}
    <span class="nav-meta">DE / 24</span>
  </div>
  <button class="nav-mobile-toggle" id="navMenuBtn" onclick="openNavDrawer()" aria-label="메뉴 열기" aria-expanded="false" aria-controls="navDrawer">
    <i data-lucide="menu" style="width:18px;height:18px;pointer-events:none;" aria-hidden="true"></i>
  </button>
</nav>
<div class="nav-overlay" id="navOverlay" onclick="closeNavDrawer()" hidden></div>
<div class="nav-drawer" id="navDrawer" role="dialog" aria-modal="true" aria-label="내비게이션 메뉴" aria-hidden="true" inert>
  <div class="nav-drawer-hd">
    <a class="nav-logo" href="${ROOT}landing.html" aria-label="HZ443">
      <span class="nav-wordmark">HZ443</span>
    </a>
    <button class="nav-drawer-close" onclick="closeNavDrawer()" aria-label="메뉴 닫기">✕</button>
  </div>
  <div class="nav-drawer-body">
    ${drawerLinksHTML}
    <span class="nav-meta">DE / 24</span>
  </div>
</div>`;

  // 스크립트 태그 바로 뒤에 nav HTML 주입
  document.currentScript.insertAdjacentHTML('afterend', NAV_HTML);

  function setDrawerOpen(open) {
    const drawer = document.getElementById('navDrawer');
    const overlay = document.getElementById('navOverlay');
    const toggle = document.getElementById('navMenuBtn');
    if (!drawer || !overlay) return;
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    overlay.hidden = !open;
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      drawer.removeAttribute('inert');
      document.body.style.overflow = 'hidden';
      drawer.querySelector('.nav-drawer-close')?.focus();
    } else {
      drawer.setAttribute('inert', '');
      document.body.style.overflow = '';
      toggle?.focus();
    }
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  // ── 드로어 함수 전역 등록 ──
  window.openNavDrawer = function () { setDrawerOpen(true); };
  window.closeNavDrawer = function () { setDrawerOpen(false); };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.closeNavDrawer();
  });

  // ── 공통 푸터. 판매 문장·제품 메뉴 없음. 메타/링크 2층 ──
  function mountFooter() {
    if (document.querySelector('.site-legal-footer')) return;
    const link = (href, label) => {
      const bare = href.replace(/^\.\.\//, '');
      const current = pagePath === bare ? ' aria-current="page"' : '';
      return `<a href="${href}"${current}>${label}</a>`;
    };
    const brandRow = pagePath === 'landing.html'
      ? '<div class="slf-brand-row">'
        + '<span class="slf-brand">HZ443</span>'
        + '<a href="' + ROOT + 'search.html">학교 찾기</a>'
        + '</div>'
      : '';
    const footer = document.createElement('footer');
    footer.className = 'site-legal-footer' + (pagePath === 'landing.html' ? ' slf-align-start' : '');
    footer.setAttribute('role', 'contentinfo');
    footer.innerHTML =
      brandRow
      + '<p class="slf-meta">공식 요강 기준 · 내용은 보증하지 않습니다'
      + '<span class="slf-updated" data-slf-updated></span></p>'
      + '<nav class="slf-links" aria-label="법적·도움 링크">'
      + link(ROOT + 'about.html', '소개')
      + link(ROOT + 'glossary.html', '용어')
      + link(ROOT + 'landing.html#pricing', '요금')
      + link(ROOT + 'contact.html', '문의')
      + link(ROOT + 'legal.html', '법적 고지')
      + '</nav>';
    document.body.appendChild(footer);
    applyContactSlots();
    // 내용이 짧은 법적·안내 페이지는 푸터를 뷰포트 하단에 고정
    if ([
      'legal.html',
      'payment-success.html',
      'about.html',
      'contact.html',
      /* 옛 URL 리다이렉트 페이지 */
      'privacy.html',
      'refund.html',
      'sources.html',
      'impressum.html',
      'advertising.html'
    ].indexOf(page) !== -1) {
      document.documentElement.classList.add('slf-stick-bottom');
    }
    // 확인된 last_updated만 표시 — 실패 시 생략(추측 금지)
    fetch(ROOT + 'universities.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var el = footer.querySelector('[data-slf-updated]');
        if (!el || !data || !data.last_updated) return;
        el.textContent = ' · 데이터 기준 ' + data.last_updated;
      })
      .catch(function () {});
    if (pagePath === 'landing.html') document.body.classList.add('has-sticky-cta');
    if (pagePath === 'search.html') document.body.classList.add('has-mobile-filter');
    // cv·일정은 화면 안 하단 메뉴가 있으므로 사이트 탭은 두지 않는다
    if (pagePath !== 'cv.html' && pagePath !== 'dashboard.html' && !document.querySelector('.brand-tabbar')) {
      document.body.classList.add('has-brand-tabbar');
      var bar = document.createElement('nav');
      bar.className = 'brand-tabbar';
      bar.setAttribute('aria-label', '바로 이동');
      function tab(href, label, file) {
        var current = page === file ? ' aria-current="page"' : '';
        return '<a href="' + href + '"' + current + '>' + label + '</a>';
      }
      bar.innerHTML =
        tab('#hc-inst', '선택', 'landing.html')
        + tab(ROOT + 'search.html', '찾기', 'search.html')
        + tab(ROOT + 'dashboard.html', '내 일정', 'dashboard.html')
        + tab(ROOT + 'cv.html', '서류', 'cv.html');
      var selectionTab = bar.querySelector('a');
      if (selectionTab) selectionTab.id = 'selectionTab';
      document.body.appendChild(bar);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountFooter);
  } else {
    mountFooter();
  }

  // ── lucide 아이콘 초기화 ──
  function initIcons() {
    if (window.lucide) lucide.createIcons();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initIcons();
      applyContactSlots();
    });
  } else {
    initIcons();
    applyContactSlots();
  }
})();
