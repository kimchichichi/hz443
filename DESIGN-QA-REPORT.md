# HZ443 — Full Website Design, Responsive & UI Quality Audit

**Date:** 2026-12-10  
**Scope:** All production HTML (landing, search, dashboard, CV, glossary, guides, legal, payment-success, 404) + shared `nav.js`  
**Method:** Source inspection + Playwright Chrome for Testing at 320 / 375 / 390 / 430 / 768 / 1024 / 1280 / 1440 / 1920  
**Assessment:** **CONDITIONAL PASS**

---

## 1. Summary

HZ443 already had a strong neo-brutalist / editorial direction (`hz443-layout` + berlin art direction). The audit found real consistency gaps: pill radii fighting the sharp system, undersized text buttons, legal-page footer overflow, and incomplete shared typography (no JetBrains Mono).

This pass **implemented** shared design-system hardening in `nav.js` and fixed the worst page-level defects. Functionality, admissions data, and unverified markers were not changed.

---

## 2. Problems identified

| Area | Problem | Severity |
|------|---------|----------|
| Legal/privacy footer | `width:100%` + padding without `border-box` → horizontal scroll on all widths | **P1** (fixed) |
| Shared nav | Pill radii / glass blur leftovers vs sharp Ink system | **P1** (fixed) |
| Typography | JetBrains Mono not loaded; meta/dates mixed stacks | **P2** (fixed) |
| Search / glossary / landing | Aligned chips still `border-radius: 999` in places | **P2** (mostly fixed) |
| Touch targets | Text-style controls ~13–36px tall | **P2** (major ones fixed; some ~36–38px remain) |
| Dashboard mobile chrome | Soft blur action bar + circular FAB | **P2** (fixed) |
| Payment success / 404 | Base CSS still used pill radius (overridden unevenly) | **P2** (fixed) |
| CV photo / sample CTAs | 7px padding, rounded corners | **P2** (photo + sample fixed) |
| Page CSS duplication | Large repeated `hz443-*` blocks per page | **P3** (not fully consolidated—risk of merge churn) |
| Safari / Firefox | Not exercised this session | — NOT TESTED |
| Full visual art-direction redesign of every section | Out of safe scope without product rewrite | — deferred |

---

## 3. Changes implemented

### Shared (`nav.js`)
- Load **JetBrains Mono** with Archivo
- Global tokens: Ink / Paper / Signal / Link / Gray / Danger, `--radius-*: 0`, `--font-mono`, `--tap-min: 44px`
- Force sharp nav controls; remove glassmorphism reliance
- Mono for meta/dates/tables/labels
- Touch-friendly min-heights for chips, tabs, wizard links, icon buttons
- Legal footer already had `box-sizing: border-box` from prior fix; kept

### Pages
- **search.html** — wizard links taller; scroll-top button squared + Signal shadow
- **glossary.html** — sharp tabs/saved toggle; 44px icon buttons; example toggle & related chips
- **landing.html** — hero instrument chips 44px
- **dashboard.html** — add button 44px; mobile action bar / FAB neo-brutalist
- **cv `assets/cv-bundle.js`** — sample CTA + photo upload button sizing/radius
- **payment-success.html**, **404.html** — remove pill CTAs; square actions

---

## 4. Pages redesigned

No full page rewrite. **Visual system enforcement** across:

landing · search · dashboard · CV · glossary · guides (via shared nav) · impressum/privacy · payment-success · 404

Page *roles* preserved: poster landing, dense search, D-day dashboard, quiet CV editor, dictionary glossary, editorial guides, document legal.

---

## 5. Mobile and desktop test results

Playwright matrix after fixes (sample + full earlier run):

| Check | Result |
|-------|--------|
| Unintended horizontal scroll (117 cells earlier + recheck) | **0 failures** |
| Pill radius on primary controls | **0** on verified pages |
| Console errors during crawl | **0** |
| 320 / 375 landing, impressum | OK |
| Search @320–375 | No OX; minor “악기 고르기” ~38px height |
| Glossary related chips | Raised to 44px after final patch |
| Tables in guides | Existing pattern: desktop scroll container + mobile cards |

Viewport list explicitly covered: **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920**.

---

## 6. Browser test results

| Browser | Result |
|---------|--------|
| Chromium (Chrome for Testing via Playwright) | **PASS** for layout/overflow/pills |
| Safari | **NOT TESTED** |
| Firefox | **NOT TESTED** |

---

## 7. Accessibility improvements

- Stronger global `:focus-visible` (Link blue)
- Larger tap targets on chips, glossary actions, landing instruments, CV photo CTA
- Photo preview `alt` + file input `aria-label` (earlier + this pass)
- `prefers-reduced-motion` respected in shared nav layer
- Semantic structure unchanged (nav, headings, labels preserved)

Remaining: some toolbar/menu controls still ~36px (below 44px ideal).

---

## 8. Remaining issues

| ID | Issue | Priority |
|----|-------|----------|
| R1 | Some dashboard/CV toolbar controls ~32–38px tall | **P2** |
| R2 | Duplicated per-page `hz443-layout` / berlin CSS (maintainability) | **P3** |
| R3 | Search filter “악기 고르기” ~38px on narrow widths | **P2** |
| R4 | Full Safari/Firefox visual pass | **P2** (ops) |
| R5 | Contact email / Impressum identity still “준비 중” (legal, not visual) | **P0 launch** (outside pure UI) |

---

## 9. Items not tested

- Safari / iOS Safari / Firefox rendering
- Screen-reader walkthrough (VoiceOver/NVDA)
- Live payment UI states (payments closed)
- Real account login UI (deferred)
- Every hover animation frame-by-frame
- Print stylesheet beyond CV A4 path
- Production Netlify headers/CSP visual impact

---

## 10. Final assessment

### **CONDITIONAL PASS**

The site is visually coherent with the HZ443 poster / Swiss / neo-brutalist system, has **no remaining horizontal-scroll defects** in the tested matrix, and primary pill/glass inconsistencies were removed.

Launch readiness for *UI alone* is acceptable for a free soft launch, with documented P2 polish and **legal P0** (contact/Impressum) still blocking a public “GO” from the pre-launch audit—not from layout breakage.

Artifacts: `DESIGN-QA-verify.json`, prior `PRE-LAUNCH-09.md`.
