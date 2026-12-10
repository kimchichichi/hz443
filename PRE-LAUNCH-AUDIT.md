# HZ443 — Pre-Launch Production Audit

**Audit date:** 2026-12-10  
**Auditor:** automated + interactive review against project source (not `dist/`, not `_unpublished/`)  
**Environment:** local static server `http://127.0.0.1:8765` + official university pages (web)  
**Launch decision:** **NO-GO**

---

## Executive summary

HZ443’s UI and core free flows (landing → search/filters/compare → guides → CV draft → local dashboard preview) largely work. Navigation, instruments-first search, comparison tray, CV editor shell, and 375px mobile layout were exercised in a real browser.

The product is **not launch-ready** for real users because of unresolved **critical** issues:

1. **P0 — GDPR / legal contact:** `nav.js` `SITE_CONFIG.contactEmail` is empty. Privacy, Impressum, and contact surfaces show “문의 메일 준비 중” with no reachable controller contact.
2. **P0 — Impressum incomplete:** Operator name and address are still “준비 중”. Acceptable as a draft only; not sufficient for a public EU/DE-facing service once promoted as a real product.
3. **P1 data residual:** Hamburg winter/summer swap was **fixed on approval** (2026-12-10) and demoted to `부분확인`. UdK oversimplification and Leipzig fee/summer risks remain.

Payments are intentionally closed (`PAYMENTS_OPEN = false`), which is good for a free soft launch — but that does **not** clear the legal blockers above.

Section checklists: `PRE-LAUNCH-01.md` … `PRE-LAUNCH-03.md`, `PRE-LAUNCH-04-06.md` (검색 **GO** / 계정 **NO-GO** / CV **CONDITIONAL GO**).

---

## Final launch decision: NO-GO

| Status | Meaning |
|--------|---------|
| **NO-GO** | At least one critical security, privacy, data integrity, legal, or core-functionality issue remains unresolved. |

**Would become CONDITIONAL GO only after:**

- Public contact email set in `SITE_CONFIG.contactEmail`.
- Impressum operator identity/address filled **or** launch limited to a clearly private/preview audience with that limitation documented.
- (Done) Hamburg deadline corrected + `부분확인`.

**Would become GO only after CONDITIONAL items plus:** payment/legal pack reviewed if monetization opens; sitemap `BASE_URL` set in deploy; remaining P1s closed or accepted in writing.

---

## Pages inspected

| Page | Role | HTTP | Notes |
|------|------|------|-------|
| `index.html` | Entry redirect/alias | 200 | OK |
| `landing.html` | Marketing + instrument hero | 200 | Nav, footer, pricing, lineup tested |
| `search.html` | Core search/filter/compare | 200 | Interactive tests below |
| `cv.html` | CV / Anschreiben editor | 200 | Draft UI + paywall gate tested |
| `dashboard.html` | Schedule board | 200 | Local “일정 보드 열기” demo path tested |
| `glossary.html` | Glossary | 200 | Loads |
| `guides/index.html` + 4 guides | Editorial | 200 | All load |
| `about.html` / `sources.html` / `contact.html` | Trust | 200 | Contact email empty |
| `privacy.html` / `refund.html` / `advertising.html` / `impressum.html` | Legal | 200 | Contact/Impressum incomplete |
| `payment-success.html` | Post-pay | 200 | Not exercised with live payment |
| `404.html` | Error | 200 | Meta description added in this audit |
| `universities.json` | Data source | 200 | Used by search via `fetch` |
| `nav.js` / `nav.css` / `assets/cv-bundle.js` / `favicon.svg` / `robots.txt` / `sitemap.xml` | Shared | 200 | |

**Excluded by scope:** `dist/**`, `_unpublished/**`.

---

## Tests actually performed

### Browser / interactive (evidence-based)

| Test | Result |
|------|--------|
| Open `landing.html`, nav links present (학교 찾기 / 내 일정 / 서류 / 가이드) | **PASS** |
| Footer legal links render | **PASS** |
| Navigate landing → search | **PASS** |
| Load `universities.json` into `SCHOOLS` (length 24) | **PASS** |
| Instrument-first empty state → select 피아노 → 24 cards | **PASS** |
| Filters via `applyAll()`: B2 → 18, MUVAC → 8, Berlin → 2, partial → 1 (München) | **PASS** |
| Compare: select 2 schools → tray ready → expand table (마감/언어/1차/포털/상태) | **PASS** |
| Favorite toggle → `localStorage.favoriteSchools` persists; no duplicate ids | **PASS** |
| Compare limit 5 → 6th selection alerts | **PASS** |
| Empty filters → empty-state copy + relax hints | **PASS** |
| Sort by deadline / city | **PASS** (Düsseldorf first on deadline) |
| Dashboard “일정 보드 열기” → demo only; auth forms hidden; demo schools not persisted | **PASS** (policy) |
| CV editor mounts React root, umlauts/한글 autosave, A4 preview 794×1123 | **PASS** |
| `showActivationGate('cv')` with `PAYMENTS_OPEN=false` → closed note, plans hidden | **PASS** |
| PDF export (forced unlock for path test) → `Weiß_Sören_Lebenslauf.pdf`, MediaBox A4 | **PASS** |
| Mobile 375×812: hamburger visible, no horizontal overflow, piano results render | **PASS** |
| Fetch all production HTML/assets listed above | **PASS** (all 200) |

### Data verification (official sources)

| School | Checked against | Result |
|--------|-----------------|--------|
| HfM Hanns Eisler Berlin (`id:1`) | [hfm-berlin.de application](https://www.hfm-berlin.de/en/application/application/) | Winter end **8 Apr**, fee **60€**, **muvac** — **matches** `deadline_winter` / fee / portal |
| HfMT Hamburg (`id:2`) | [Official Fristen](https://www.hfmt-hamburg.de/studium/bewerben/bewerbung-an-der-hfmt/fristen) | **Fixed 2026-12-10:** winter≈`4월 1일`, summer≈`1월 10일`, status `부분확인`. Re-check still advised per major. |
| HMTM München (`id:17`, `부분확인`) | [bewerbung.hmtm.de](https://bewerbung.hmtm.de/) | Most programmes **15.01–05.03.2026**, fee 50€+10€ — end date/fee **match**; `lang_level` remains coarse (`B1~C1`) — acceptable for partial |

### Static / config review

| Check | Result |
|-------|--------|
| Local href integrity (template literals excluded) | **PASS** |
| `data_status` counts in JSON | 22 확인됨 / 2 부분확인 (뮌헨·함부르크) / 0 미확인 |
| `PAYMENTS_OPEN` | `false` in `cv.html` |
| Auth UI on dashboard | Deferred/hidden; local demo only — matches privacy text |
| Supabase live RPC / table / Edge Function from this environment | **NOT TESTED** — DNS to `*.supabase.co` failed (`Could not resolve host`) |
| Live PayPal / KakaoPay checkout | **NOT TESTED** — payments closed + no provider sandbox session |
| Production Netlify deploy / `BASE_URL` rewrite | **NOT TESTED** — no production credentials |
| Full 24-school official re-audit of every field | **NOT TESTED** — sampled 3 schools; remainder treated as unverified beyond schema completeness |

---

## Passed checks

- All listed production pages and critical assets return HTTP 200 locally.
- Shared nav + legal footer inject on tested pages.
- Search loads live `universities.json` (not a stale HTML embed for school rows).
- Instrument gate, filters, sort metadata, compare tray/table, favorites storage work.
- Null/unknown display convention generally respected (`미확인` not invented on empty cards during piano scan; München correctly `부분확인`).
- CV draft editing available with payments closed; gate copy correctly says drafts only.
- Dashboard local preview path works without cloud login.
- Mobile 375px: no horizontal overflow on search results; mobile nav toggle shown.
- Page titles + meta descriptions present on primary pages (404 fixed in this audit).
- Payment Edge Function source (`confirm-payment`) verifies PayPal amount server-side and uses service role for code tables (design review only).
- Migration notes revoke anon CRUD on activation tables (design intent OK; live RLS **not** verified).

---

## Failed checks

| ID | Priority | Area | Finding | File / component |
|----|----------|------|---------|------------------|
| F1 | **P0→fixed** | Data integrity | Hamburg season swap corrected + `부분확인` (2026-12-10). Keep monitoring. | `universities.json` (`id: 2`) |
| F2 | **P0** | GDPR / privacy | No public contact email; privacy & inquiry slots unusable. | `nav.js` (`SITE_CONFIG.contactEmail`), `privacy.html`, `contact.html`, `impressum.html` |
| F3 | **P0** | Legal | Impressum operator name/address still “준비 중”. | `impressum.html` |
| F4 | **P1** | SEO / deploy | Source `sitemap.xml` uses relative `<loc>` values (invalid for crawlers) unless `BASE_URL` is set at build. | `sitemap.xml`, `tools/build_public.sh`, Netlify env |
| F5 | **P1** | Security / monetization | PDF unlock is client-side (`localStorage` `cv_access_plan` / `cv_activated`). Trivial bypass when payments open. | `cv.html`, `assets/cv-bundle.js` |
| F6 | **P1** | Auth / accounts | “Accounts” are browser-local SHA-256 hashes in `localStorage` (no salt, no server session). Fine while deferred; unsafe if marketed as real accounts. | `dashboard.html` |
| F7 | **P1** | Docs drift | README / AGENTS still describe 10 verified / 14 partial; live JSON is 23 / 1. | `README.md`, `AGENTS.md` (protected docs — not edited) |
| F8 | **P2** | Security headers | Missing frame-ancestors / CSP before audit; partially addressed. | `netlify.toml` |
| F9 | **P2** | UX race | Rapid filter changes could schedule multiple card re-renders; timeout cancel added. | `search.html` `renderCards` |
| F10 | **P2** | SEO | 404 lacked meta description. | `404.html` |
| F11 | **P3** | SEO | `og:url` / canonical depend on `SITE_CONFIG.baseUrl` or https origin; empty in file:// and until configured. | `nav.js` |
| F12 | **P3** | A11y | Heavy motion CSS; `prefers-reduced-motion` present but not exhaustively audited. | shared page CSS |

---

## Untested checks and reasons

| Check | Reason |
|-------|--------|
| Supabase `validate_activation_code` RPC live behavior | Host DNS unreachable from audit environment |
| Anon SELECT on `activation_codes` / RLS enforcement | Same network failure |
| `confirm-payment` redeem / PayPal capture against sandbox | Payments closed + no PayPal/Kakao credentials + no Supabase reachability |
| KakaoPay `kakao-ready` function | Not open; needs Kakao admin key + deployed function |
| Email delivery (Resend) | Needs `RESEND_API_KEY` / `FROM_EMAIL` |
| Production HTTPS headers actually served | Needs deployed Netlify site |
| Cross-browser matrix (Safari/Firefox/iOS) | Only Chromium automation tab used |
| Activation-code redeem E2E / duplicate-use live | Payments closed; Edge Function not hit live |
| Real signup/login/password-reset/withdraw | Auth UI deferred (`#authDeferred` hidden) |
| All 24 schools’ instruments/deadlines/language vs every official PDF | Only 3 schools spot-checked; remainder **unverified** in this audit |
| Backup restore drill (`backup.py`) | Not executed |
| GitHub Actions crawl workflow | Protected; not run |

---

## Identified vulnerabilities

| Priority | Vulnerability | Notes |
|----------|---------------|-------|
| **P1** | Client-only paywall | Anyone can set `localStorage.cv_activated` / `cv_access_plan` and call download when payments open. Mitigate with server-signed entitlement or watermarked free export only. |
| **P1** | Local “password” store | SHA-256 without salt in `localStorage`; not a real auth system. Keep auth deferred until server auth exists. |
| **P2** | Edge Function `--no-verify-jwt` (documented) | Relies on PayPal capture verification + rate limit in memory. Ensure `ALLOWED_ORIGINS` set in production. |
| **P2** | Public Supabase anon key in HTML | Expected for anon; **must** keep activation tables revoked for anon (migration intent). Live revoke **not verified**. |
| **P3** | PayPal client ID in source | Public by design; keep secret on server only (already). |

No service-role key found in frontend source (good).

---

## Data verification issues

### Confirmed defect (P0)

**Hamburg — season fields swapped**

Current JSON:

- `deadline_winter`: `1월 10일` (start `12월 1일`)
- `deadline_summer`: `4월 1일` (start `2월 15일`)

Official music table (WiSe vs SoSe) indicates the **Feb–Apr** window is Wintersemester for most music programmes; **Dec–Jan** is Sommersemester for many Master/Konzertexamen tracks.

**Proposed correction (needs your approval to edit protected `universities.json`):**

```text
deadline_winter: '4월 1일'
deadline_winter_start: '2월 15일'
deadline_summer: '1월 10일'   # only programmes that open SoSe — keep deadline_note for exceptions
deadline_summer_start: '12월 1일'
```

Also re-check `deadline_note` so Schauspiel / KMM exceptions stay accurate.

### Partial / coarse (not inventing detail)

- München `lang_level`: `B1~C1 (전공별)` — piano BA page cites B2; keep partial until per-programme table encoded.
- München `deadline_winter_start`: `null` — official portal states 15 Jan 2026 start; filling requires your data-approval workflow.
- Leipzig fee text still contains “미확인” phrasing in fee field while `data_status` is 확인됨 — review consistency (P2 data hygiene).

### Schema completeness (not accuracy)

All 24 schools have non-null `instruments`, `degrees`, `deadline_winter`, `lang_level`, `round1_type`, `portal_type`, `fee`, `bewerbung_url`, `homepage`. Completeness ≠ correctness.

---

## Fixes implemented in this audit

| Fix | Priority | File |
|-----|----------|------|
| Cancel stacked `renderCards` timeouts so rapid filters cannot apply stale snapshots | P2 | `search.html` |
| Add `X-Frame-Options: DENY` + baseline `Content-Security-Policy` | P2 | `netlify.toml` |
| Add 404 meta description | P2 | `404.html` |
| Expand `BASE_URL` sitemap rewrite to guides + legal pages | P1/P2 | `tools/build_public.sh` |
| Document relative sitemap limitation; add missing legal URLs to source sitemap list | P1/P2 | `sitemap.xml` |

**Not changed (protected / needs you):** `universities.json`, `AGENTS.md`, `docs/*`, `.github/workflows/crawl.yml`, `snapshots/`.

---

## Remaining tasks (before any public launch)

### Must (clear NO-GO)

1. **Approve + apply Hamburg deadline correction** in `universities.json`, then run your usual sync/check scripts.
2. **Set `SITE_CONFIG.contactEmail`** (and preferably `baseUrl`) in `nav.js`.
3. **Complete Impressum** (legal name, address) or keep the site private/unlisted until ready.
4. Spot-check remaining schools’ winter deadlines against official Fristen pages (especially any with Dec/Jan winter values).

### Should (before wider marketing)

5. Deploy with `BASE_URL=https://your-domain` so sitemap/robots become absolute.
6. Confirm Supabase RLS: anon cannot read/write activation tables; RPC matches `p_code` / `p_email`.
7. Decide account story: keep dashboard local-only **or** implement real auth before advertising “accounts”.
8. If opening payments: replace localStorage unlock with server entitlement; update privacy/refund/Impressum; set `PAYMENTS_OPEN=true` only after E2E sandbox pass.
9. Update README/AGENTS data_status counts (protected — needs approval).
10. Rebuild `dist/` via `tools/build_public.sh` after source fixes (do not hand-edit `dist/`).

### Nice later

11. Full 24-school official PDF pass for language + repertoire.
12. Automated link + lighthouse CI.
13. Stronger CSP without `unsafe-eval` if bundle allows.
14. Cross-browser manual pass on iOS Safari.

---

## Recommended next actions (ordered)

1. Reply with approval to patch Hamburg in `universities.json` (or paste the official wording you want stored).
2. Provide the public contact email + Impressum identity block to drop into `nav.js` / `impressum.html`.
3. Re-run this audit’s search/dashboard deadline display check after the data fix.
4. Only then schedule a CONDITIONAL GO soft launch (free features, payments still closed).
5. Keep payments closed until legal pack + server-side unlock are done.

---

## Category scorecard (strict)

| # | Category | Verdict |
|---|----------|---------|
| 1 | Page integrity & navigation | Pass (with SEO caveats) |
| 2 | University / admissions data accuracy | **Fail residual P1** (Hamburg P0 fixed 2026-12-10) |
| 3 | Search, filters, comparison | **Pass** |
| 4 | User accounts & authentication | Fail if claimed; deferred/hidden OK |
| 5 | Saved universities & dashboard | Demo only (no persist) |
| 6 | CV editor & PDF generation | Draft + gated PDF **Pass**; paywall client bypass P1 if opened |
| 7 | Payment & activation | Closed; code review OK; live **NOT TESTED** |
| 8 | GDPR / privacy / legal | **Fail (contact + Impressum)** |
| 9 | Security | Partial |
| 10 | Responsive design | **Pass** 375/768/1440 spot-check |
| 11 | Accessibility | Partial |
| 12 | SEO & social sharing | Partial (`BASE_URL`, no `og:image`) |
| 13 | Performance | Partial; large HTML |
| 14 | Browser compatibility | Chromium only |
| 15 | Ops / backup / rollback | **Fail** |

**Launch readiness: 6 / 22 — NO-GO**  
See `PRE-LAUNCH-CHECKLIST.md`, `PRE-LAUNCH-07-15.md`.

---

*End of audit. Decision: **NO-GO** until P0 legal/contact (+ domain for public) are resolved with evidence.*
