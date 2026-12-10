# Design Tokens & Naming — 독일 음대 입시 올인원

디자이너·개발자가 같은 문법으로 색·글꼴·간격·컴포넌트·아이콘을 읽고 확장하기 위한 규칙.
현재 UI 기준 팔레트: **deep teal + lavender(유일한 포인트)**. cream/gold/purple-glow 배제.

---

## 0. 공통 문법

```
--{category}-{role}[-{variant}][-{state}]
```

| 조각 | 의미 | 예 |
|------|------|----|
| `category` | 무엇을 담는가 | `color`, `font`, `type`, `space`, `radius`, `shadow`, `size`, `motion`, `z` |
| `role` | 어디에 쓰이는가 (의미) | `text`, `surface`, `border`, `accent`, `btn` |
| `variant` | 강도·계층·종류 | `primary`, `muted`, `soft`, `lg` |
| `state` | 상호작용 상태 | `hover`, `active`, `disabled`, `focus` |

**규칙**
1. kebab-case만 사용 (`--colorTextPrimary` ❌)
2. 숫자는 **스케일**에만 (`--space-4`, `--type-200`). 임의 px를 이름에 넣지 않음 (`--gap-18px` ❌)
3. 원시(primitive) → 의미(semantic) → 컴포넌트 순으로만 참조
4. 레거시 별칭은 새 토큰을 가리키게 두고, 신규 코드는 새 이름만 사용
5. 확인되지 않은 값은 만들지 않음 (추측 팔레트 금지)

```
원시          의미                    컴포넌트
--teal-900 → --color-text-primary → --btn-primary-fg
```

---

## 1. 색 (Color)

### 1.1 문법

```
원시:   --{hue}-{step}          예: --teal-900, --lavender-300
의미:   --color-{role}-{variant}
상태:   --color-{role}-{variant}-{state}
알파:   의미 토큰에만 rgba / 별도 --color-*-a{n}
```

**step 스케일 (100=가장 밝음 … 900=가장 어두움)**

| step | 용도 |
|------|------|
| 100–200 | 연한 배경, 칩 배경 |
| 300–400 | 포인트·호버 면 |
| 500–600 | 기본 액센트·아이콘 |
| 700–800 | 본문·보더 |
| 900 | 거의 검정 티얼 (푸터·다크 면) |

### 1.2 원시 예 (현재 값 매핑)

| 토큰 | 값 | 레거시 |
|------|-----|--------|
| `--teal-900` | `#121E1E` | `--teal-dark` |
| `--teal-800` | `#2B4A4A` | `--teal` |
| `--teal-700` | `#3D6363` | `--teal-mid` |
| `--teal-600` | `#334F4F` | `--teal-card` |
| `--lavender-400` | `#DBCCE8` | `--lavender` |
| `--lavender-200` | `#EDE4F4` | `--lavender-soft` |
| `--neutral-100` | `#F7F9F8` | `--off-white` |
| `--neutral-200` | `#EEF2F1` | `--gray-light`, `--cream` |
| `--neutral-0` | `#FFFFFF` | `--white` |

### 1.3 의미 토큰 예

| 토큰 | 역할 | 참조 |
|------|------|------|
| `--color-surface-page` | 페이지 바탕(다크 스택) | `teal-900` |
| `--color-surface-raised` | 섹션 카드 면 | `neutral-100` |
| `--color-surface-subtle` | 타임라인·보조 면 | `neutral-200` |
| `--color-surface-inverse` | 다크 카드 | `teal-600` |
| `--color-text-primary` | 라이트 면 본문 | `teal-800` |
| `--color-text-secondary` | 보조 문장 | `rgba(teal-800, 0.82)` |
| `--color-text-on-dark` | 다크 면 본문 | `#EFEFEF` |
| `--color-text-on-dark-muted` | 다크 면 보조 | `rgba(220,220,220,0.78)` |
| `--color-border-subtle` | 얇은 구분선 | `rgba(teal-800, 0.14)` |
| `--color-accent` | 유일한 포인트 | `lavender-400` |
| `--color-accent-soft` | 칩·하이라이트 면 | `lavender-200` |

### 1.4 상태·피드백 색 (의미만, 장식용 hue 남발 금지)

| 토큰 | 용도 |
|------|------|
| `--color-status-ok-fg` / `-bg` | 확인됨·완료 |
| `--color-status-warn-fg` / `-bg` | 주의·조건부 |
| `--color-status-danger-fg` / `-bg` | 긴급(D-day 등) |
| `--color-status-unknown-fg` / `-bg` | 미확인 (`null` 표시) |

**나쁜 예:** `--green`, `--orange`, `--purple` (의미 없음)  
**좋은 예:** `--color-status-ok-fg`, `--color-status-warn-bg`

---

## 2. 글꼴 스케일 (Typography)

### 2.1 문법

```
패밀리:  --font-{role}           예: --font-sans, --font-mono
크기:    --type-{step}           예: --type-100 … --type-900
무게:    --font-weight-{role}    예: --font-weight-display
행간:    --leading-{role}        예: --leading-body
자간:    --tracking-{role}       예: --tracking-tight
```

**step:** 숫자가 클수록 큼. 고정 px와 fluid(clamp)를 같은 step에 묶지 말고, fluid는 `--type-{step}-fluid`로 구분.

### 2.2 패밀리·무게 예

| 토큰 | 값 / 의미 |
|------|-----------|
| `--font-sans` | Pretendard Variable (전 구간 기본) |
| `--font-mono` | JetBrains Mono (날짜·수치) |
| `--font-weight-display` | `800` 히어로 |
| `--font-weight-title` | `700` 섹션·카드 제목 |
| `--font-weight-medium` | `500` 강조 라벨 |
| `--font-weight-body` | `400` 본문 |

### 2.3 크기 스케일 예

| 토큰 | 권장 | 레거시 | 용도 |
|------|------|--------|------|
| `--type-100` | `10–11px` | `--type-meta` | 메타·뱃지 |
| `--type-200` | `12–13px` | `--type-caption` | 캡션·보조 |
| `--type-300` | `14–15px` | `--type-body` | 본문 |
| `--type-400` | `16–18px` | — | 리드·강조 본문 |
| `--type-500` | `18–22px` | `--type-h2` | 카드·섹션 소제목 |
| `--type-700-fluid` | `clamp(32px, 4.5vw, 52px)` | `--type-h1-sm` | 중간 디스플레이 |
| `--type-800-fluid` | `clamp(44px, 7vw, 88px)` | `--type-h1` | 히어로 |

**조합 예**
```css
.section-title {
  font-family: var(--font-sans);
  font-size: var(--type-500);
  font-weight: var(--font-weight-title);
  letter-spacing: var(--tracking-tight);
}
```

---

## 3. 간격 (Spacing)

### 3.1 문법

```
--space-{step}     /* 4px 기준 배수 */
```

| step | px | 용도 |
|------|-----|------|
| `0` | 0 | 리셋 |
| `1` | 4 | 아이콘·텍스트 틈 |
| `2` | 8 | 칩 내부, 밀집 리스트 |
| `3` | 12 | 라벨–필드 |
| `4` | 16 | 카드 내부 기본 |
| `5` | 20 | 블록 간 |
| `6` | 24 | 섹션 내부 그룹 |
| `8` | 32 | 섹션 패딩(소) |
| `10` | 40 | 섹션 패딩(중) |
| `12` | 48 | 섹션 패딩(대) |
| `16` | 64 | 히어로·큰 여백 |

**규칙**
- `margin` / `padding` / `gap` 모두 `--space-*`만 사용
- 레이아웃 전용 예외: `--space-section-overlap`처럼 **역할이 분명한 한 단어**만 허용
- `18px`, `22px` 같은 홀수·비배수 하드코딩 지양 → 가장 가까운 step으로 올림/내림

```css
.card { padding: var(--space-4); gap: var(--space-3); }
.section { padding: var(--space-10) var(--space-6); }
```

---

## 4. 기타 기초 토큰

### 4.1 Radius

```
--radius-{step|role}
```

| 토큰 | 값 | 용도 |
|------|-----|------|
| `--radius-0` | `0` | 각진 면 |
| `--radius-1` | `8px` | 입력·작은 면 |
| `--radius-2` | `12px` | 카드(인터랙션용일 때만) |
| `--radius-pill` | `18px` | 버튼·칩 |
| `--radius-section` | `24px` | 섹션 카드 상단 |

### 4.2 Shadow / Border / Z / Motion

```
--shadow-{role}           예: --shadow-soft
--border-width-{role}     예: --border-width-hairline → 1px
--z-{role}                예: --z-nav, --z-modal, --z-toast
--motion-duration-{step}  예: --motion-duration-2 → 200ms
--motion-ease-{role}      예: --motion-ease-standard
```

---

## 5. 컴포넌트 토큰

### 5.1 문법

```
--{component}-{part}-{property}[-{variant}][-{state}]
```

| 조각 | 예 |
|------|-----|
| `component` | `btn`, `chip`, `input`, `nav`, `modal`, `card`, `tag` |
| `part` | `bg`, `fg`, `border`, `icon`, `label` (생략 가능하면 property만) |
| `property` | `bg`, `fg`, `border`, `radius`, `pad-x`, `height` |
| `variant` | `primary`, `ghost`, `on-dark`, `ok`, `warn` |
| `state` | `hover`, `active`, `disabled` |

컴포넌트 토큰은 **의미 색/간격만** 참조. hex를 직접 넣지 않음.

### 5.2 범주별 예

**Button**
```css
--btn-height: 44px;
--btn-pad-x: var(--space-5);
--btn-radius: var(--radius-pill);
--btn-primary-bg: var(--color-accent);
--btn-primary-fg: var(--teal-900);
--btn-primary-bg-hover: var(--lavender-200);
--btn-ghost-fg: var(--color-text-primary);
--btn-ghost-border: var(--color-border-subtle);
--btn-on-dark-bg: var(--neutral-0);
--btn-on-dark-fg: var(--teal-900);
```

**Chip / Tag (검색·신뢰도)**
```css
--chip-radius: var(--radius-pill);
--chip-pad-x: var(--space-3);
--chip-type: var(--type-200);
--chip-ok-bg: var(--color-status-ok-bg);
--chip-ok-fg: var(--color-status-ok-fg);
--chip-warn-bg: var(--color-status-warn-bg);
--chip-warn-fg: var(--color-status-warn-fg);
--chip-unknown-fg: var(--color-status-unknown-fg); /* "미확인" */
```

**Input**
```css
--input-height: 44px;
--input-bg: var(--neutral-0);
--input-border: var(--color-border-subtle);
--input-border-focus: var(--teal-800);
--input-fg: var(--color-text-primary);
--input-placeholder: var(--color-text-secondary);
```

**Nav**
```css
--nav-height: 60px;
--nav-fg: var(--color-text-primary);
--nav-fg-muted: var(--color-text-secondary);
--nav-bg: transparent; /* sticky 미사용 페이지 기본 */
```

**Modal / Sheet**
```css
--modal-overlay: rgba(18, 30, 30, 0.55);
--modal-bg: var(--neutral-0);
--modal-radius: var(--radius-2);
--sheet-radius-top: var(--radius-section); /* 모바일 bottom-sheet */
```

**클래스 네이밍 (CSS):** 컴포넌트와 동일 축  
`btn btn--primary`, `chip chip--ok`, `tag tag--warn`  
상태: `is-active`, `is-disabled` (BEM modifier와 혼용 시 `--`는 variant, `is-`는 state)

---

## 6. 아이콘 이름 규칙

라이브러리: **Lucide** (`data-lucide="..."`).  
파일/에셋 이름이 필요할 때도 같은 문자열을 사용.

### 6.1 문법

```
{object}[-{modifier}]
{action}[-{object}]
```

- 전부 소문자 kebab-case
- Lucide 공식 이름과 **1:1** (임의 별칭을 data-lucide에 넣지 않음)
- 장식 아이콘: `aria-hidden="true"`
- 의미 있는 단독 아이콘: 버튼에 `aria-label` 필수

### 6.2 제품 의미 → Lucide 매핑 (alias 표)

코드에서는 Lucide 원문 이름을 쓰고, 기획/디자인 문서는 왼쪽 alias로 소통.

| Alias (문서용) | Lucide | 범주 |
|----------------|--------|------|
| `icon-instrument` | `music` / `music-2` / `piano` | 전공·악기 |
| `icon-degree` | `graduation-cap` | 학위 |
| `icon-school` | `school` | 학교 수 |
| `icon-deadline` | `calendar` | 마감일 |
| `icon-language` | `languages` | 어학 조건 |
| `icon-docs` | `clipboard-list` | 서류·요강 |
| `icon-video` | `video` | 영상 예선 |
| `icon-search` | `search` | 검색 |
| `icon-external` | `external-link` | 공식 사이트 |
| `icon-check` | `check` / `check-circle-2` | 포함·완료 |
| `icon-warn` | *(색으로 표현, 아이콘 남용 금지)* | 상태 |
| `icon-nav-menu` | `menu` | 모바일 메뉴 |
| `icon-chevron-down` | `chevron-down` | 셀렉트 |
| `icon-arrow-cta` | `arrow-right` | 주요 CTA |

### 6.3 크기 토큰

```
--size-icon-sm: 13px;  /* 인라인·태그 */
--size-icon-md: 16px;  /* 본문·버튼 */
--size-icon-lg: 20px;  /* 섹션·타임라인 닷 */
```

```html
<i data-lucide="arrow-right" style="width:var(--size-icon-sm);height:var(--size-icon-sm)" aria-hidden="true"></i>
```

**금지**
- `icon_arrow`, `ArrowRight`, `ico-arrow` 혼용
- 의미 없는 장식 아이콘 나열(아이콘 스트립)
- 상태에 purple/gold 아이콘 색 추가 (status 토큰만 사용)

---

## 7. 확장 방법

새 토큰이 필요할 때:

1. **이미 같은 역할이 있는가?** → 기존 의미 토큰 재사용
2. **여러 컴포넌트가 쓰는가?** → `--color-*` / `--space-*`에 추가
3. **한 컴포넌트만?** → `--{component}-*`에만 추가
4. **이름에 값·브랜드 감성 형용사 넣지 않기**  
   (`--color-pretty-lilac` ❌ → `--color-accent` 또는 `--lavender-400` ✅)
5. **스케일 밖 숫자 추가 시** 표에 step을 공식 추가한 뒤 사용 (팀 합의)

---

## 8. 빠른 치트시트

| 범주 | 패턴 | 좋은 예 | 나쁜 예 |
|------|------|---------|---------|
| 색 원시 | `--{hue}-{step}` | `--teal-800` | `--mainTeal`, `--teal` |
| 색 의미 | `--color-{role}-{variant}` | `--color-text-secondary` | `--muted`, `--gray` |
| 글꼴 크기 | `--type-{step}` | `--type-300` | `--font-15`, `--smallText` |
| 간격 | `--space-{step}` | `--space-4` | `--gap-card`, `--pad18` |
| 컴포넌트 | `--{comp}-{prop}-{variant}` | `--btn-primary-bg` | `--primaryButtonColor` |
| 아이콘 | Lucide kebab | `clipboard-list` | `ClipboardList`, `docs_icon` |

---

## 9. 레거시 → 신규 (점진 치환)

| 레거시 | 신규 |
|--------|------|
| `--teal-dark` | `--teal-900` / `--color-surface-page` |
| `--teal` | `--teal-800` / `--color-text-primary` |
| `--teal-mid` | `--teal-700` |
| `--lavender` | `--lavender-400` / `--color-accent` |
| `--off-white` | `--neutral-100` / `--color-surface-raised` |
| `--text-muted` | `--color-text-secondary` |
| `--border-light` | `--color-border-subtle` |
| `--type-body` | `--type-300` |
| `--type-caption` | `--type-200` |
| `--type-h1` | `--type-800-fluid` |
| `--chip-confirmed-*` | `--chip-ok-*` |
| `--sans` | `--font-sans` |

신규 작업은 오른쪽 이름을 쓰고, 치환 전까지 왼쪽을 `var(--신규)` 별칭으로 유지해도 됨.

---

*이 문서는 네이밍·확장 규칙이다. `universities.json` 데이터 규칙과는 무관하며, 추측 색·카피 추가를 허용하지 않는다.*
