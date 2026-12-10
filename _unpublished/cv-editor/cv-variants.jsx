// Six full-A4 CV style directions for German Musikhochschule applications.
// Each variant uses identical content from window.CV_DATA — only the visual
// system changes. A4 = 794×1123 px @ 96 dpi.

const D = window.CV_DATA;

// ─── Shared photo placeholder ────────────────────────────────────────────
function PhotoSlot({ shape = 'rect', w = 110, h = 140, tint = '#e9e4dc', label = 'Foto' }) {
  const radius = shape === 'circle' ? '50%' : shape === 'rounded' ? 14 : 0;
  return (
    <div style={{
      width: w, height: h, borderRadius: radius,
      background: `repeating-linear-gradient(135deg, ${tint} 0 8px, ${shade(tint, -6)} 8px 16px)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      fontSize: 10, color: 'rgba(0,0,0,.45)', letterSpacing: '.08em',
      flexShrink: 0,
    }}>{label}</div>
  );
}
function shade(hex, pct) {
  // tiny hex shade helper
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) + pct));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + pct));
  const b = Math.max(0, Math.min(255, (n & 255) + pct));
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// ─── 1. KLASSISCH ────────────────────────────────────────────────────────
function Klassisch() {
  const ink = '#1a1714';
  const rule = '#1a1714';
  return (
    <div style={{
      width: 794, height: 1123, background: '#fdfcf9', color: ink,
      fontFamily: '"EB Garamond", "Times New Roman", Georgia, serif',
      padding: '64px 72px', boxSizing: 'border-box', fontSize: 11,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'start', gap: 28, marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: '.32em', textTransform: 'uppercase', color: '#5a4f44', marginBottom: 14 }}>Lebenslauf</div>
          <div style={{ fontSize: 38, fontWeight: 400, letterSpacing: '.04em', lineHeight: 1.05, textTransform: 'uppercase' }}>{D.firstName} {D.lastName}</div>
          <div style={{ fontSize: 13, fontStyle: 'italic', color: '#5a4f44', marginTop: 6 }}>Pianistin · {D.born}</div>
        </div>
        <PhotoSlot w={120} h={150} tint="#e8e2d3" />
      </div>
      <div style={{ borderTop: `1px solid ${rule}`, borderBottom: `1px solid ${rule}`, padding: '8px 0', display: 'flex', justifyContent: 'space-between', fontSize: 10.5, fontStyle: 'italic', marginBottom: 28 }}>
        <span>{D.address}</span><span>{D.email}</span><span>{D.phone}</span>
      </div>

      <KlassischSec title="Ausbildung">
        {D.ausbildung.map((e, i) => (
          <KlassischRow key={i} when={`${e.from} – ${e.to}`} title={e.title} where={e.where} note={e.with} />
        ))}
      </KlassischSec>
      <KlassischSec title="Wettbewerbe">
        {D.wettbewerbe.map((e, i) => (
          <KlassischRow key={i} when={e.year} title={e.title} where={e.body} />
        ))}
      </KlassischSec>
      <KlassischSec title="Konzerterfahrung">
        {D.buehne.map((e, i) => (
          <KlassischRow key={i} when={e.date} title={e.body} />
        ))}
      </KlassischSec>
      <KlassischSec title="Meisterkurse">
        {D.meisterkurse.map((e, i) => (
          <KlassischRow key={i} when={e.year} title={e.body} />
        ))}
      </KlassischSec>
      <KlassischSec title="Sprachkenntnisse">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {D.sprachen.map((s, i) => (
            <div key={i}><b>{s.name}</b> <span style={{ fontStyle: 'italic', color: '#5a4f44' }}>— {s.level}</span></div>
          ))}
        </div>
      </KlassischSec>

      <div style={{ marginTop: 36, fontStyle: 'italic', fontSize: 10.5, color: '#5a4f44', display: 'flex', justifyContent: 'space-between' }}>
        <span>Berlin, den 9. Mai 2026</span>
        <span style={{ borderBottom: `1px solid ${ink}`, paddingBottom: 2, minWidth: 220, textAlign: 'center' }}>{D.firstName} {D.lastName}</span>
      </div>
    </div>
  );
}
function KlassischSec({ title, children }) {
  return (
    <section style={{ marginBottom: 18 }}>
      <h2 style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', margin: '0 0 8px', borderBottom: '1px solid #1a1714', paddingBottom: 4 }}>{title}</h2>
      {children}
    </section>
  );
}
function KlassischRow({ when, title, where, note }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 18, marginBottom: 6, lineHeight: 1.45 }}>
      <div style={{ fontStyle: 'italic', color: '#5a4f44' }}>{when}</div>
      <div>
        <div><b>{title}</b>{where ? <span style={{ color: '#5a4f44' }}> — {where}</span> : null}</div>
        {note && <div style={{ fontStyle: 'italic', color: '#5a4f44', fontSize: 10.5 }}>{note}</div>}
      </div>
    </div>
  );
}

// ─── 2. MODERN MINIMAL ───────────────────────────────────────────────────
function ModernMinimal() {
  return (
    <div style={{
      width: 794, height: 1123, background: '#ffffff', color: '#111',
      fontFamily: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
      display: 'grid', gridTemplateColumns: '230px 1fr', boxSizing: 'border-box', fontSize: 10.5,
    }}>
      <aside style={{ padding: '64px 24px 64px 56px', borderRight: '1px solid #ececec', display: 'flex', flexDirection: 'column', gap: 26 }}>
        <PhotoSlot w={150} h={190} tint="#eeece8" />
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#999', marginBottom: 8 }}>Kontakt</div>
          <div style={{ lineHeight: 1.6 }}>
            <div>{D.address}</div>
            <div style={{ marginTop: 6 }}>{D.email}</div>
            <div>{D.phone}</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#999', marginBottom: 8 }}>Sprachen</div>
          {D.sprachen.map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: i < D.sprachen.length - 1 ? '1px solid #f1f1f1' : 'none', fontSize: 10 }}>
              <span style={{ fontWeight: 600 }}>{s.name}</span>
              <span style={{ color: '#666' }}>{s.level.split(' — ')[0]}</span>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: '#999', marginBottom: 8 }}>Persönlich</div>
          <div style={{ lineHeight: 1.6, color: '#444' }}>
            <div>Geboren {D.born}</div>
            <div>{D.nationality}</div>
            <div>Hauptfach {D.instrument}</div>
          </div>
        </div>
      </aside>
      <main style={{ padding: '72px 56px 64px 40px' }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 38, fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1, color: '#111' }}>{D.firstName} {D.lastName}</div>
          <div style={{ fontSize: 14, fontWeight: 400, color: '#666', marginTop: 10, letterSpacing: '-0.01em' }}>Pianistin · Bewerbung Bachelor Klavier</div>
        </div>
        <MMSec title="Ausbildung">
          {D.ausbildung.map((e, i) => <MMRow key={i} when={`${e.from} – ${e.to}`} h1={e.title} h2={e.where} sub={e.with} />)}
        </MMSec>
        <MMSec title="Wettbewerbe">
          {D.wettbewerbe.map((e, i) => <MMRow key={i} when={e.year} h1={e.title} h2={e.body} />)}
        </MMSec>
        <MMSec title="Konzerterfahrung">
          {D.buehne.slice(0, 3).map((e, i) => <MMRow key={i} when={e.date} h1={e.body} />)}
        </MMSec>
        <MMSec title="Meisterkurse">
          {D.meisterkurse.map((e, i) => <MMRow key={i} when={e.year} h1={e.body} />)}
        </MMSec>
      </main>
    </div>
  );
}
function MMSec({ title, children }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <h2 style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: '#999', margin: '0 0 12px' }}>{title}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
    </section>
  );
}
function MMRow({ when, h1, h2, sub }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '95px 1fr', gap: 18, lineHeight: 1.5 }}>
      <div style={{ fontVariantNumeric: 'tabular-nums', color: '#999', fontSize: 10 }}>{when}</div>
      <div>
        <div style={{ fontWeight: 600, color: '#111' }}>{h1}</div>
        {h2 && <div style={{ color: '#444', marginTop: 1 }}>{h2}</div>}
        {sub && <div style={{ color: '#888', fontSize: 10, marginTop: 2 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ─── 3. EDITORIAL ────────────────────────────────────────────────────────
function Editorial() {
  return (
    <div style={{
      width: 794, height: 1123, background: '#faf7f2', color: '#16110d',
      fontFamily: '"Source Sans 3", "Inter", sans-serif',
      padding: '72px 80px 64px', boxSizing: 'border-box', fontSize: 10.5,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 130px', gap: 32, alignItems: 'end', marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: '.36em', textTransform: 'uppercase', color: '#9b8f7f', marginBottom: 18 }}>Curriculum Vitae · 2026</div>
          <div style={{ fontFamily: '"Playfair Display", "EB Garamond", serif', fontSize: 72, lineHeight: 0.95, fontWeight: 400, letterSpacing: '-0.02em' }}>
            <div style={{ fontStyle: 'italic', color: '#9b8f7f' }}>{D.firstName}</div>
            <div style={{ fontWeight: 700 }}>{D.lastName}.</div>
          </div>
        </div>
        <PhotoSlot shape="circle" w={130} h={130} tint="#ece4d4" />
      </div>
      <div style={{ height: 1, background: '#16110d', marginBottom: 6 }} />
      <div style={{ height: 1, background: '#16110d', marginBottom: 22 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 18, fontSize: 10, color: '#5e5247', marginBottom: 28 }}>
        <div><div style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', color: '#16110d' }}>Klavier</div>{D.born}</div>
        <div><div style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', color: '#16110d' }}>Kontakt</div>{D.email}<br />{D.phone}</div>
        <div><div style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', color: '#16110d' }}>Anschrift</div>{D.address}</div>
      </div>

      <EdSec title="Ausbildung" no="I">
        {D.ausbildung.map((e, i) => <EdRow key={i} when={`${e.from} – ${e.to}`} h1={e.title} h2={e.where} sub={e.with} />)}
      </EdSec>
      <EdSec title="Auszeichnungen" no="II">
        {D.wettbewerbe.map((e, i) => <EdRow key={i} when={e.year} h1={e.title} h2={e.body} />)}
      </EdSec>
      <EdSec title="Konzerte" no="III">
        {D.buehne.slice(0,3).map((e, i) => <EdRow key={i} when={e.date} h1={e.body} />)}
      </EdSec>
      <EdSec title="Sprachen" no="IV">
        <div style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontSize: 14, color: '#16110d', lineHeight: 1.5 }}>
          {D.sprachen.map((s, i) => (
            <span key={i}>{s.name} <span style={{ color: '#9b8f7f', fontStyle: 'normal', fontFamily: '"Source Sans 3", sans-serif', fontSize: 10 }}>{s.level}</span>{i < D.sprachen.length - 1 ? <span style={{ color: '#9b8f7f' }}>  ·  </span> : null}</span>
          ))}
        </div>
      </EdSec>
    </div>
  );
}
function EdSec({ title, no, children }) {
  return (
    <section style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 12, borderBottom: '1px solid #d8cfbe', paddingBottom: 8 }}>
        <span style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', color: '#9b8f7f', fontSize: 16 }}>{no}</span>
        <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 400, fontSize: 22, margin: 0, letterSpacing: '-0.01em' }}>{title}</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>{children}</div>
    </section>
  );
}
function EdRow({ when, h1, h2, sub }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 16, lineHeight: 1.5 }}>
      <div style={{ fontFamily: '"Playfair Display", serif', fontStyle: 'italic', color: '#9b8f7f', fontSize: 12 }}>{when}</div>
      <div>
        <div style={{ color: '#16110d' }}><b>{h1}</b>{h2 ? <span style={{ color: '#5e5247' }}> — {h2}</span> : null}</div>
        {sub && <div style={{ color: '#9b8f7f', fontSize: 9.5, marginTop: 1 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ─── 4. BAUHAUS / SWISS ─────────────────────────────────────────────────
function Bauhaus() {
  const accent = '#c8341c';
  return (
    <div style={{
      width: 794, height: 1123, background: '#fff', color: '#0a0a0a',
      fontFamily: '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif',
      padding: 0, boxSizing: 'border-box', fontSize: 10, position: 'relative',
    }}>
      {/* Top grid block */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 200px', height: 220, borderBottom: '4px solid #0a0a0a' }}>
        <div style={{ padding: '32px 36px', borderRight: '1px solid #e2e2e2', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 9, letterSpacing: '.32em', textTransform: 'uppercase', color: '#666' }}>Bewerbung 2026 / 27</div>
          <div>
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em' }}>{D.firstName}</div>
            <div style={{ fontSize: 44, fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.04em', color: accent }}>{D.lastName}</div>
          </div>
          <div style={{ fontSize: 10, color: '#0a0a0a' }}>Klavier · UdK Berlin</div>
        </div>
        <div style={{ padding: '32px 36px', borderRight: '1px solid #e2e2e2', display: 'grid', gridTemplateRows: 'auto 1fr', gap: 12 }}>
          <div style={{ fontSize: 9, letterSpacing: '.32em', textTransform: 'uppercase', color: '#666' }}>Kontakt</div>
          <div style={{ fontSize: 11, lineHeight: 1.55 }}>
            <div>{D.email}</div>
            <div>{D.phone}</div>
            <div style={{ marginTop: 6 }}>{D.address}</div>
            <div>geb. {D.born.split(',')[0]}</div>
          </div>
        </div>
        <div style={{ position: 'relative', background: accent }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, padding: 24 }}>
            <PhotoSlot shape="rect" w={152} h={172} tint="#f1d8d2" />
          </div>
        </div>
      </div>
      {/* Section grid */}
      <div style={{ padding: '36px 36px' }}>
        <BSec n="01" title="Ausbildung">
          {D.ausbildung.map((e, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: '10px 0', borderTop: i === 0 ? 'none' : '1px solid #ececec' }}>
              <div style={{ fontWeight: 700, fontSize: 10 }}>{e.from} —<br />{e.to}</div>
              <div><div style={{ fontWeight: 700, fontSize: 12 }}>{e.title}</div><div style={{ color: '#555', marginTop: 2 }}>{e.where}</div><div style={{ color: '#888', fontSize: 9.5, marginTop: 2 }}>{e.with}</div></div>
            </div>
          ))}
        </BSec>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <BSec n="02" title="Wettbewerbe">
            {D.wettbewerbe.map((e, i) => (
              <div key={i} style={{ padding: '8px 0', borderTop: i === 0 ? 'none' : '1px solid #ececec', display: 'grid', gridTemplateColumns: '52px 1fr', gap: 12 }}>
                <div style={{ fontWeight: 700, color: accent }}>{e.year}</div>
                <div><b>{e.title}</b><div style={{ color: '#555', fontSize: 9.5 }}>{e.body}</div></div>
              </div>
            ))}
          </BSec>
          <BSec n="03" title="Bühne">
            {D.buehne.slice(0,4).map((e, i) => (
              <div key={i} style={{ padding: '8px 0', borderTop: i === 0 ? 'none' : '1px solid #ececec', display: 'grid', gridTemplateColumns: '60px 1fr', gap: 12 }}>
                <div style={{ fontWeight: 700, color: accent }}>{e.date.split(' / ')[0]}/{e.date.split(' / ')[1].slice(2)}</div>
                <div style={{ fontSize: 10 }}>{e.body}</div>
              </div>
            ))}
          </BSec>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 8 }}>
          <BSec n="04" title="Meisterkurse">
            {D.meisterkurse.map((e, i) => (
              <div key={i} style={{ padding: '6px 0', display: 'grid', gridTemplateColumns: '52px 1fr', gap: 12 }}>
                <div style={{ fontWeight: 700, color: accent }}>{e.year}</div>
                <div style={{ fontSize: 10 }}>{e.body}</div>
              </div>
            ))}
          </BSec>
          <BSec n="05" title="Sprachen">
            {D.sprachen.map((s, i) => (
              <div key={i} style={{ padding: '6px 0', display: 'flex', justifyContent: 'space-between', borderTop: i === 0 ? 'none' : '1px solid #ececec' }}>
                <b>{s.name}</b><span style={{ color: '#555' }}>{s.level}</span>
              </div>
            ))}
          </BSec>
        </div>
      </div>
    </div>
  );
}
function BSec({ n, title, children }) {
  return (
    <section style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 6 }}>
        <span style={{ fontWeight: 800, fontSize: 11, letterSpacing: '.04em', background: '#0a0a0a', color: '#fff', padding: '3px 6px' }}>{n}</span>
        <h2 style={{ fontWeight: 800, fontSize: 13, letterSpacing: '-0.01em', textTransform: 'uppercase', margin: 0 }}>{title}</h2>
      </div>
      {children}
    </section>
  );
}

// ─── 5. WARM / SOFT ─────────────────────────────────────────────────────
function WarmSoft() {
  const ink = '#3a2c1f';
  const muted = '#8c7a66';
  return (
    <div style={{
      width: 794, height: 1123, background: '#f4ece0', color: ink,
      fontFamily: '"Source Sans 3", "Inter", sans-serif',
      padding: '0', boxSizing: 'border-box', fontSize: 10.5, position: 'relative',
    }}>
      <div style={{ margin: 28, padding: '52px 56px', background: '#fbf6ee', borderRadius: 32, height: 'calc(100% - 56px)', boxSizing: 'border-box' }}>
        {/* Header card */}
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 28, alignItems: 'center', marginBottom: 28 }}>
          <PhotoSlot shape="circle" w={140} h={140} tint="#e4d6bf" />
          <div>
            <div style={{ fontFamily: '"EB Garamond", serif', fontSize: 42, fontWeight: 600, lineHeight: 1.05, color: ink }}>{D.firstName} {D.lastName}</div>
            <div style={{ marginTop: 6, color: muted, fontStyle: 'italic', fontSize: 13 }}>Pianistin — Bewerbung Bachelor of Music</div>
            <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[D.email, D.phone, D.address].map((t, i) => (
                <span key={i} style={{ background: '#f4ece0', color: ink, padding: '5px 12px', borderRadius: 999, fontSize: 10 }}>{t}</span>
              ))}
            </div>
          </div>
        </div>

        <WSec title="Ausbildung" icon="🎓">
          {D.ausbildung.map((e, i) => (
            <WCard key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <b style={{ fontSize: 12 }}>{e.title}</b>
                <span style={{ color: muted, fontStyle: 'italic', fontSize: 10 }}>{e.from} – {e.to}</span>
              </div>
              <div style={{ color: muted, marginTop: 2 }}>{e.where}</div>
              <div style={{ color: muted, fontSize: 10, marginTop: 2 }}>{e.with}</div>
            </WCard>
          ))}
        </WSec>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          <WSec title="Wettbewerbe" icon="🏆">
            {D.wettbewerbe.slice(0,3).map((e, i) => (
              <WCard key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><b>{e.title}</b><span style={{ color: muted }}>{e.year}</span></div>
                <div style={{ color: muted, fontSize: 10, marginTop: 2 }}>{e.body}</div>
              </WCard>
            ))}
          </WSec>
          <WSec title="Konzerte" icon="🎹">
            {D.buehne.slice(0,3).map((e, i) => (
              <WCard key={i}>
                <div style={{ color: muted, fontSize: 10 }}>{e.date}</div>
                <div style={{ marginTop: 2 }}>{e.body}</div>
              </WCard>
            ))}
          </WSec>
        </div>

        <WSec title="Sprachen" icon="🗣">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {D.sprachen.map((s, i) => (
              <WCard key={i}>
                <b>{s.name}</b>
                <div style={{ color: muted, fontSize: 10, marginTop: 2 }}>{s.level}</div>
              </WCard>
            ))}
          </div>
        </WSec>
      </div>
    </div>
  );
}
function WSec({ title, icon, children }) {
  return (
    <section style={{ marginBottom: 22 }}>
      <h2 style={{ fontFamily: '"EB Garamond", serif', fontWeight: 600, fontSize: 18, margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14 }}>{icon}</span>
        <span>{title}</span>
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>{children}</div>
    </section>
  );
}
function WCard({ children }) {
  return (
    <div style={{ background: '#f4ece0', padding: '10px 14px', borderRadius: 14, lineHeight: 1.45 }}>{children}</div>
  );
}

// ─── 6. PERFORMER ───────────────────────────────────────────────────────
function Performer() {
  const ink = '#0a0a0a';
  return (
    <div style={{
      width: 794, height: 1123, background: '#fff', color: ink,
      fontFamily: '"Inter", "Helvetica Neue", sans-serif',
      boxSizing: 'border-box', fontSize: 10.5, display: 'grid',
      gridTemplateColumns: '300px 1fr',
    }}>
      <aside style={{ background: ink, color: '#fff', padding: '52px 28px', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <PhotoSlot shape="rect" w={244} h={300} tint="#3a3a3a" />
        <div>
          <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.02em' }}>{D.firstName}</div>
          <div style={{ fontSize: 32, fontWeight: 200, lineHeight: 1, letterSpacing: '-0.02em', color: '#9da' }}>{D.lastName}</div>
          <div style={{ marginTop: 10, fontSize: 11, color: '#aaa', letterSpacing: '.18em', textTransform: 'uppercase' }}>Pianistin</div>
        </div>
        <PSidebarGroup title="Kontakt">
          <div>{D.email}</div>
          <div>{D.phone}</div>
          <div style={{ marginTop: 8, color: '#aaa' }}>{D.address}</div>
        </PSidebarGroup>
        <PSidebarGroup title="Profil">
          <div>geb. {D.born.split(',')[0]}</div>
          <div style={{ color: '#aaa' }}>{D.nationality}</div>
        </PSidebarGroup>
        <PSidebarGroup title="Sprachen">
          {D.sprachen.map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', borderBottom: i < D.sprachen.length - 1 ? '1px solid rgba(255,255,255,.12)' : 'none' }}>
              <b>{s.name}</b><span style={{ color: '#aaa' }}>{s.level.split(' — ')[0]}</span>
            </div>
          ))}
        </PSidebarGroup>
        <PSidebarGroup title="Repertoire (Auswahl)">
          {D.repertoire.slice(0,4).map((r, i) => (
            <div key={i} style={{ color: '#ccc', fontSize: 9.5, padding: '2px 0' }}>{r}</div>
          ))}
        </PSidebarGroup>
      </aside>
      <main style={{ padding: '64px 48px' }}>
        <div style={{ fontSize: 9, letterSpacing: '.32em', textTransform: 'uppercase', color: '#999', marginBottom: 28 }}>Lebenslauf · Bewerbung Bachelor Klavier</div>
        <PSec title="Ausbildung">
          {D.ausbildung.map((e, i) => (
            <div key={i} style={{ marginBottom: 14, paddingLeft: 14, borderLeft: '2px solid #0a0a0a' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <b style={{ fontSize: 12 }}>{e.title}</b>
                <span style={{ fontSize: 10, color: '#666' }}>{e.from} – {e.to}</span>
              </div>
              <div style={{ color: '#444' }}>{e.where}</div>
              <div style={{ color: '#888', fontSize: 10 }}>{e.with}</div>
            </div>
          ))}
        </PSec>
        <PSec title="Wettbewerbe & Auszeichnungen">
          {D.wettbewerbe.map((e, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: 16, padding: '6px 0', borderTop: i === 0 ? 'none' : '1px solid #eee' }}>
              <div style={{ fontWeight: 700 }}>{e.year}</div>
              <div><b>{e.title}</b><div style={{ color: '#666', fontSize: 10 }}>{e.body}</div></div>
            </div>
          ))}
        </PSec>
        <PSec title="Konzerterfahrung">
          {D.buehne.slice(0,4).map((e, i) => (
            <div key={i} style={{ padding: '4px 0', display: 'grid', gridTemplateColumns: '70px 1fr', gap: 16 }}>
              <span style={{ color: '#666' }}>{e.date}</span>
              <span>{e.body}</span>
            </div>
          ))}
        </PSec>
      </main>
    </div>
  );
}
function PSidebarGroup({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '.22em', textTransform: 'uppercase', color: '#9da', marginBottom: 8 }}>{title}</div>
      <div style={{ fontSize: 10.5, lineHeight: 1.55 }}>{children}</div>
    </div>
  );
}
function PSec({ title, children }) {
  return (
    <section style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 12px', letterSpacing: '-0.01em' }}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

window.CV_VARIANTS = { Klassisch, ModernMinimal, Editorial, Bauhaus, WarmSoft, Performer };
