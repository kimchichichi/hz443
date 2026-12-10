// 조합형 CV — 모든 스타일 축을 설정값으로 제어한다.
// 입력 패널이 cfg 값을 바꾸면 미리보기도 즉시 바뀐다.

let D = window.CV_DATA; // CV()가 렌더링 전에 최신 데이터로 갱신한다.

// ─── Type presets ───────────────────────────────────────────────────────
const TYPO = {
  garamond: { head: '"EB Garamond", "Times New Roman", Georgia, serif', body: '"EB Garamond", "Times New Roman", Georgia, serif', headWeight: 600, bodyWeight: 400 },
  inter:    { head: '"Inter", "Helvetica Neue", Arial, sans-serif',     body: '"Inter", "Helvetica Neue", Arial, sans-serif',      headWeight: 600, bodyWeight: 400 },
  editorial:{ head: '"Playfair Display", "EB Garamond", serif',          body: '"Source Sans 3", "Inter", sans-serif',              headWeight: 700, bodyWeight: 400 },
  bold:     { head: '"Inter", sans-serif',                                body: '"Inter", sans-serif',                                headWeight: 800, bodyWeight: 400 },
};

// ─── Color palettes ─────────────────────────────────────────────────────
const PALETTES = [
  { id: 'mono',     name: 'Schwarzweiß',  ink: '#1a1714', accent: '#1a1714', bg: '#ffffff', sub: '#6b6b6b', soft: '#f4f3f0' },
  { id: 'warm',     name: 'Warm Cream',   ink: '#3a2c1f', accent: '#a64a1c', bg: '#fbf6ee', sub: '#8c7a66', soft: '#f4ece0' },
  { id: 'berlin',   name: 'Berlin Blue',  ink: '#0f1729', accent: '#2b4a7a', bg: '#ffffff', sub: '#5a6478', soft: '#eef1f7' },
  { id: 'burgundy', name: 'Burgund',      ink: '#1f1410', accent: '#7a2f2f', bg: '#ffffff', sub: '#6b5e58', soft: '#f5ecea' },
  { id: 'forest',   name: 'Tannengrün',   ink: '#14201a', accent: '#2e6b4a', bg: '#ffffff', sub: '#5e7268', soft: '#eaf1ed' },
  { id: 'charcoal', name: 'Charcoal',     ink: '#0a0a0a', accent: '#a8854a', bg: '#ffffff', sub: '#6b6b6b', soft: '#f3efe7' },
];

// ─── Helpers ────────────────────────────────────────────────────────────
function repertoireText(item) {
  if (typeof item === 'string') return item;
  return [item.composer, item.title].filter(Boolean).join(' — ');
}

function PhotoSlot({ shape, w, h, tint }) {
  if (shape === 'none') return null;
  const radius = shape === 'circle' ? '50%' : shape === 'rounded' ? 14 : 0;
  const photo = D && D.photo;
  if (photo) {
    const zoom = (D.photoZoom || 1);
    const ox = D.photoOffsetX != null ? D.photoOffsetX : 50;
    const oy = D.photoOffsetY != null ? D.photoOffsetY : 35;
    return (
      <div style={{
        width: w, height: h, borderRadius: radius, overflow: 'hidden', flexShrink: 0,
        background: tint,
      }}>
        <img src={photo} alt="" draggable="false"
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            objectPosition: `${ox}% ${oy}%`,
            transform: `scale(${zoom})`,
            transformOrigin: `${ox}% ${oy}%`,
            display: 'block',
          }} />
      </div>
    );
  }
  return (
    <div style={{
      width: w, height: h, borderRadius: radius,
      background: `repeating-linear-gradient(135deg, ${tint} 0 8px, ${shadeHex(tint, -10)} 8px 16px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'ui-monospace, monospace', fontSize: 9, color: 'rgba(0,0,0,.45)', letterSpacing: '.08em',
      flexShrink: 0,
    }}>Foto</div>
  );
}
function shadeHex(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + pct));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + pct));
  const b = Math.max(0, Math.min(255, (n & 255) + pct));
  return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join('');
}
function withAlpha(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n>>16)&255}, ${(n>>8)&255}, ${n&255}, ${a})`;
}

// Density multipliers for spacing.
const DENSITY = {
  compact:  { sec: 12, row: 4,  pad: 48, headerGap: 6 },
  standard: { sec: 18, row: 7,  pad: 64, headerGap: 10 },
  roomy:    { sec: 26, row: 11, pad: 80, headerGap: 14 },
};

// ─── Section header renderer ────────────────────────────────────────────
function SecHead({ title, n, style, palette, typo, density }) {
  const t = TYPO[typo];
  const base = {
    margin: 0, padding: 0, color: palette.ink,
    fontFamily: t.head, fontWeight: t.headWeight,
  };
  if (style === 'underline') {
    return <h2 style={{ ...base, fontSize: 11, letterSpacing: '.22em', textTransform: 'uppercase', borderBottom: `1px solid ${palette.ink}`, paddingBottom: 4, marginBottom: density.headerGap }}>{title}</h2>;
  }
  if (style === 'box') {
    return (
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: density.headerGap }}>
        <span style={{ background: palette.ink, color: palette.bg, padding: '2px 6px', fontSize: 10, fontWeight: 800, letterSpacing: '.04em', fontFamily: TYPO.inter.head }}>{n}</span>
        <h2 style={{ ...base, fontSize: 13, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>{title}</h2>
      </div>
    );
  }
  if (style === 'caps') {
    return <h2 style={{ ...base, fontSize: 10, letterSpacing: '.32em', textTransform: 'uppercase', color: palette.sub, marginBottom: density.headerGap }}>{title}</h2>;
  }
  if (style === 'numbered') {
    return (
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: density.headerGap, borderBottom: `1px solid ${withAlpha(palette.ink, 0.2)}`, paddingBottom: 6 }}>
        <span style={{ fontFamily: TYPO.editorial.head, fontStyle: 'italic', color: palette.accent, fontSize: 16 }}>{n}</span>
        <h2 style={{ ...base, fontSize: 18, letterSpacing: '-0.01em' }}>{title}</h2>
      </div>
    );
  }
  // plain
  return <h2 style={{ ...base, fontSize: 14, marginBottom: density.headerGap }}>{title}</h2>;
}

// ─── Name renderer ──────────────────────────────────────────────────────
function NameBlock({ cfg, palette, t, sizeBoost = 1, oneLine = false }) {
  const accent = palette.accent;
  if (cfg.nameStyle === 'big') {
    return (
      <div style={{ fontFamily: t.head, fontWeight: t.headWeight, fontSize: 44 * sizeBoost, lineHeight: 1.0, letterSpacing: '-0.02em', color: palette.ink }}>
        {D.firstName} {D.lastName}
      </div>
    );
  }
  if (cfg.nameStyle === 'split') {
    return (
      <div style={{ fontFamily: t.head, fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.02em' }}>
        <div style={{ fontStyle: 'italic', color: palette.sub, fontSize: 56 * sizeBoost }}>{D.firstName}</div>
        <div style={{ fontWeight: 700, color: palette.ink, fontSize: 56 * sizeBoost }}>{D.lastName}.</div>
      </div>
    );
  }
  if (cfg.nameStyle === 'caps') {
    return (
      <div style={{ fontFamily: t.head, fontWeight: 500, fontSize: 32 * sizeBoost, letterSpacing: '.12em', textTransform: 'uppercase', color: palette.ink, lineHeight: 1.05 }}>
        {D.firstName} {D.lastName}
      </div>
    );
  }
  if (cfg.nameStyle === 'colored') {
    return (
      <div style={{ fontFamily: t.head, fontWeight: 800, fontSize: 44 * sizeBoost, letterSpacing: '-0.04em', lineHeight: 0.95 }}>
        <div style={{ color: palette.ink }}>{D.firstName}</div>
        <div style={{ color: accent }}>{D.lastName}</div>
      </div>
    );
  }
  // small caption
  return (
    <div>
      <div style={{ fontSize: 10, letterSpacing: '.32em', textTransform: 'uppercase', color: palette.sub, marginBottom: 4 }}>Lebenslauf</div>
      <div style={{ fontFamily: t.head, fontWeight: t.headWeight, fontSize: 22 * sizeBoost, color: palette.ink }}>{D.firstName} {D.lastName}</div>
    </div>
  );
}

// ─── Section content blocks ─────────────────────────────────────────────
function Row({ when, h1, h2, sub, palette, t, density }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 16, marginBottom: density.row, lineHeight: 1.45 }}>
      <div style={{ fontVariantNumeric: 'tabular-nums', color: palette.sub, fontSize: 10, fontStyle: 'italic' }}>{when}</div>
      <div>
        <div style={{ fontWeight: 600, color: palette.ink }}>{h1}</div>
        {h2 && <div style={{ color: palette.sub }}>{h2}</div>}
        {sub && <div style={{ color: palette.sub, fontSize: 10, marginTop: 1, fontStyle: 'italic' }}>{sub}</div>}
      </div>
    </div>
  );
}

function Sections({ cfg, palette, t, density, compact }) {
  const sections = [
    { n: 'I',   title: 'Ausbildung',     body: D.ausbildung.map((e,i) => <Row key={i} when={`${e.from} – ${e.to}`} h1={e.title} h2={e.where} sub={e.with} palette={palette} t={t} density={density} />) },
    { n: 'II',  title: 'Wettbewerbe',    body: D.wettbewerbe.slice(0, compact ? 3 : 4).map((e,i) => <Row key={i} when={e.year} h1={e.title} h2={e.body} palette={palette} t={t} density={density} />) },
    { n: 'III', title: 'Konzerterfahrung', body: D.buehne.slice(0, compact ? 3 : 4).map((e,i) => <Row key={i} when={e.date} h1={e.body} palette={palette} t={t} density={density} />) },
    { n: 'IV',  title: 'Meisterkurse',   body: D.meisterkurse.slice(0, compact ? 2 : 3).map((e,i) => <Row key={i} when={e.year} h1={e.body} palette={palette} t={t} density={density} />) },
    { n: 'V',   title: 'Sprachen',       body: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, color: palette.ink }}>
        {D.sprachen.map((s,i) => (
          <div key={i}><b>{s.name}</b><div style={{ color: palette.sub, fontSize: 10, marginTop: 1 }}>{s.level}</div></div>
        ))}
      </div>
    ) },
  ];
  return sections.map(s => (
    <section key={s.n} style={{ marginBottom: density.sec }}>
      <SecHead title={s.title} n={s.n} style={cfg.headerStyle} palette={palette} typo={cfg.typo} density={density} />
      {s.body}
    </section>
  ));
}

// ─── Sidebar block (for sidebar-left / sidebar-right) ───────────────────
function Sidebar({ cfg, palette, t, density, side }) {
  const dark = cfg.sidebarTone === 'dark';
  const bg = dark ? palette.ink : palette.soft;
  const ink = dark ? '#fff' : palette.ink;
  const sub = dark ? withAlpha('#ffffff', 0.65) : palette.sub;
  const photoTint = dark ? shadeHex(palette.ink, 30) : palette.soft === '#ffffff' ? '#eee' : palette.soft;
  return (
    <aside style={{ background: bg, color: ink, padding: '52px 24px', display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ display: 'flex', justifyContent: side === 'right' ? 'flex-end' : 'flex-start' }}>
        <PhotoSlot shape={cfg.photoShape} w={cfg.photoSize} h={cfg.photoShape === 'circle' ? cfg.photoSize : cfg.photoSize * 1.25} tint={photoTint} />
      </div>
      <SidebarBlock title="Kontakt" sub={sub} ink={ink}>
        <div>{D.email}</div>
        <div>{D.phone}</div>
        <div style={{ marginTop: 6, color: sub }}>{D.address}</div>
      </SidebarBlock>
      <SidebarBlock title="Profil" sub={sub} ink={ink}>
        <div>geb. {D.born.split(',')[0]}</div>
        <div style={{ color: sub }}>{D.nationality}</div>
        <div style={{ color: sub }}>Hauptfach {D.instrument}</div>
      </SidebarBlock>
      <SidebarBlock title="Sprachen" sub={sub} ink={ink}>
        {D.sprachen.map((s,i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: i < D.sprachen.length - 1 ? `1px solid ${withAlpha(ink, 0.12)}` : 'none' }}>
            <b>{s.name}</b><span style={{ color: sub }}>{s.level.split(' — ')[0]}</span>
          </div>
        ))}
      </SidebarBlock>
      <SidebarBlock title="Repertoire (Auswahl)" sub={sub} ink={ink}>
        {D.repertoire.slice(0, 4).map((r,i) => (
          <div key={i} style={{ color: sub, fontSize: 9.5, padding: '2px 0' }}>{repertoireText(r)}</div>
        ))}
      </SidebarBlock>
    </aside>
  );
}
function SidebarBlock({ title, sub, ink, children }) {
  return (
    <div>
      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', color: sub, marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 10.5, lineHeight: 1.55, color: ink }}>{children}</div>
    </div>
  );
}

// ─── Header (for single & banner-top layouts) ───────────────────────────
function Header({ cfg, palette, t, density, layout }) {
  const banner = layout === 'banner';
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: cfg.photoShape === 'none' ? '1fr' : (cfg.photoPos === 'left' ? 'auto 1fr' : '1fr auto'),
      gap: 28, alignItems: 'end', marginBottom: density.sec + 6,
      padding: banner ? `36px ${density.pad}px 26px` : 0,
      background: banner ? palette.soft : 'transparent',
      borderBottom: banner ? `1px solid ${withAlpha(palette.ink, 0.12)}` : 'none',
    }}>
      {cfg.photoPos === 'left' && cfg.photoShape !== 'none' && (
        <PhotoSlot shape={cfg.photoShape} w={cfg.photoSize} h={cfg.photoShape === 'circle' ? cfg.photoSize : cfg.photoSize * 1.25} tint={palette.soft} />
      )}
      <div>
        <NameBlock cfg={cfg} palette={palette} t={t} sizeBoost={cfg.nameStyle === 'split' ? 1 : 1} />
        <div style={{ marginTop: 10, color: palette.sub, fontStyle: 'italic', fontSize: 12 }}>Pianistin · {D.born}</div>
        <div style={{ marginTop: 12, fontSize: 10.5, color: palette.ink, display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <span>{D.email}</span><span>{D.phone}</span><span>{D.address}</span>
        </div>
      </div>
      {cfg.photoPos === 'right' && cfg.photoShape !== 'none' && (
        <PhotoSlot shape={cfg.photoShape} w={cfg.photoSize} h={cfg.photoShape === 'circle' ? cfg.photoSize : cfg.photoSize * 1.25} tint={palette.soft} />
      )}
    </div>
  );
}

// ─── Main composable CV ─────────────────────────────────────────────────
function CV({ cfg, data }) {
  if (data) D = data;
  const t = TYPO[cfg.typo];
  const palette = cfg.palette;
  const density = DENSITY[cfg.density];
  const compact = cfg.density === 'compact';

  const baseStyle = {
    width: 794, height: 1123, background: palette.bg, color: palette.ink,
    fontFamily: t.body, fontSize: cfg.bodySize, fontWeight: t.bodyWeight,
    boxSizing: 'border-box', overflow: 'hidden',
  };

  if (cfg.layout === 'sidebar-left' || cfg.layout === 'sidebar-right') {
    const right = cfg.layout === 'sidebar-right';
    return (
      <div style={{ ...baseStyle, display: 'grid', gridTemplateColumns: right ? '1fr 280px' : '280px 1fr' }}>
        {!right && <Sidebar cfg={cfg} palette={palette} t={t} density={density} side="left" />}
        <main style={{ padding: `${density.pad}px ${density.pad - 8}px` }}>
          <NameBlock cfg={cfg} palette={palette} t={t} />
          <div style={{ marginTop: 10, color: palette.sub, fontStyle: 'italic', fontSize: 13, marginBottom: density.sec + 8 }}>Pianistin · Bewerbung Bachelor Klavier</div>
          <Sections cfg={cfg} palette={palette} t={t} density={density} compact={compact} />
        </main>
        {right && <Sidebar cfg={cfg} palette={palette} t={t} density={density} side="right" />}
      </div>
    );
  }

  if (cfg.layout === 'banner') {
    return (
      <div style={{ ...baseStyle }}>
        <Header cfg={cfg} palette={palette} t={t} density={density} layout="banner" />
        <div style={{ padding: `0 ${density.pad}px ${density.pad}px` }}>
          <Sections cfg={cfg} palette={palette} t={t} density={density} compact={compact} />
        </div>
      </div>
    );
  }

  // single column
  return (
    <div style={{ ...baseStyle, padding: `${density.pad}px ${density.pad + 8}px` }}>
      <Header cfg={cfg} palette={palette} t={t} density={density} layout="single" />
      <Sections cfg={cfg} palette={palette} t={t} density={density} compact={compact} />
    </div>
  );
}

window.ComposableCV = CV;
window.PALETTES = PALETTES;
window.TYPO = TYPO;
window.DENSITY = DENSITY;
