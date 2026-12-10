// 모듈형 CV 에디터 — 왼쪽 입력 패널과 실시간 A4 미리보기를 함께 보여준다.

const { useState, useEffect, useRef, useMemo } = React;
const PALETTES = window.PALETTES;
const CV = window.ComposableCV;

const PRESETS = {
  klassisch: {
    name: '01 · 클래식',
    cfg: { layout: 'single', typo: 'garamond', palette: PALETTES[0], photoShape: 'rect', photoSize: 110, photoPos: 'right', headerStyle: 'underline', density: 'standard', nameStyle: 'caps', bodySize: 11, sidebarTone: 'light' },
  },
  editorial: {
    name: '03 · 에디토리얼',
    cfg: { layout: 'single', typo: 'editorial', palette: PALETTES[1], photoShape: 'circle', photoSize: 130, photoPos: 'right', headerStyle: 'numbered', density: 'standard', nameStyle: 'split', bodySize: 11, sidebarTone: 'light' },
  },
  bauhaus: {
    name: '04 · 바우하우스 / 스위스',
    cfg: { layout: 'banner', typo: 'bold', palette: { ...PALETTES[3], accent: '#c8341c' }, photoShape: 'rect', photoSize: 140, photoPos: 'right', headerStyle: 'box', density: 'standard', nameStyle: 'colored', bodySize: 10.5, sidebarTone: 'light' },
  },
  performer: {
    name: '06 · 연주자형',
    cfg: { layout: 'sidebar-left', typo: 'inter', palette: PALETTES[0], photoShape: 'rect', photoSize: 220, photoPos: 'left', headerStyle: 'caps', density: 'standard', nameStyle: 'big', bodySize: 10.5, sidebarTone: 'dark' },
  },
};

const ANSCHREIBEN_PRESETS = {
  klassisch: {
    name: '01 · 클래식',
    cfg: { typo: 'garamond', palette: PALETTES[0], bodySize: 11, density: 'standard', letterStyle: 'underline' },
  },
  warm: {
    name: '02 · 에디토리얼',
    cfg: { typo: 'editorial', palette: PALETTES[1], bodySize: 11, density: 'standard', letterStyle: 'leftbar' },
  },
  modern: {
    name: '03 · 모던',
    cfg: { typo: 'inter', palette: PALETTES[2], bodySize: 10.5, density: 'compact', letterStyle: 'filled' },
  },
  minimal: {
    name: '04 · 미니멀',
    cfg: { typo: 'bold', palette: PALETTES[5], bodySize: 11, density: 'roomy', letterStyle: 'double' },
  },
};

// ─── 사이드바 UI 기본 요소 ──────────────────────────────────────────────
const TABS = [
  { id: 'preset',  label: '템플릿'    },
  { id: 'layout',  label: '레이아웃'  },
  { id: 'typo',    label: '서체'      },
  { id: 'color',   label: '색상'      },
  { id: 'photo',   label: '사진'      },
  { id: 'header',  label: '헤더'      },
  { id: 'density', label: '간격'      },
  { id: 'name',    label: '이름 스타일' },
];
const ANSCHREIBEN_TABS = TABS.filter(t => ['preset', 'typo', 'color', 'density'].includes(t.id));

function Chip({ on, onClick, children, full, title }) {
  return (
    <button onClick={onClick} title={title}
      style={{
        appearance: 'none', cursor: 'pointer', textAlign: 'left',
        padding: '10px 12px', borderRadius: 10,
        border: `1.5px solid ${on ? 'var(--teal)' : 'var(--border)'}`,
        background: on ? 'var(--teal)' : 'var(--white)',
        color: on ? 'var(--off-white)' : 'var(--teal-dark)',
        fontSize: 12, fontFamily: 'inherit', fontWeight: 500,
        width: full ? '100%' : 'auto',
        display: 'flex', alignItems: 'center', gap: 8,
        transition: 'background .15s, border-color .15s',
      }}>
      {children}
    </button>
  );
}

function FieldLabel({ children }) {
  return <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.08em', color: 'var(--text-muted)', margin: '0 0 8px' }}>{children}</div>;
}

// 레이아웃 선택용 SVG 아이콘
function LayoutIcon({ kind }) {
  const W = 28, H = 36, fr = 'var(--teal)', fill = 'rgba(43,74,74,.10)';
  if (kind === 'single') return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><rect x="1" y="1" width={W-2} height={H-2} fill="none" stroke={fr} strokeWidth="1.5"/><rect x="5" y="5" width={W-10} height="6" fill={fill}/><rect x="5" y="14" width={W-10} height="2" fill={fill}/><rect x="5" y="18" width={W-10} height="2" fill={fill}/><rect x="5" y="22" width={W-10} height="2" fill={fill}/></svg>
  );
  if (kind === 'sidebar-left') return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><rect x="1" y="1" width={W-2} height={H-2} fill="none" stroke={fr} strokeWidth="1.5"/><rect x="1" y="1" width="10" height={H-2} fill={fill}/></svg>
  );
  if (kind === 'sidebar-right') return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><rect x="1" y="1" width={W-2} height={H-2} fill="none" stroke={fr} strokeWidth="1.5"/><rect x={W-11} y="1" width="10" height={H-2} fill={fill}/></svg>
  );
  // 상단 배너 레이아웃
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><rect x="1" y="1" width={W-2} height={H-2} fill="none" stroke={fr} strokeWidth="1.5"/><rect x="1" y="1" width={W-2} height="10" fill={fill}/></svg>
  );
}

function PhotoIcon({ shape }) {
  if (shape === 'none') return <svg width="22" height="22" viewBox="0 0 22 22"><line x1="3" y1="3" x2="19" y2="19" stroke="var(--teal)" strokeWidth="1.5"/><line x1="19" y1="3" x2="3" y2="19" stroke="var(--teal)" strokeWidth="1.5"/></svg>;
  const r = shape === 'circle' ? 11 : shape === 'rounded' ? 4 : 0;
  return <svg width="22" height="22" viewBox="0 0 22 22"><rect x="2" y="2" width="18" height="18" rx={r} ry={r} fill="rgba(43,74,74,.10)" stroke="var(--teal)" strokeWidth="1.5"/></svg>;
}

// ─── 템플릿 미리보기 썸네일 ──────────────────────────────────────────
function PresetThumb({ layout, sidebarDark, accent, bg, active }) {
  const W = 52, H = 66;
  const borderColor = active ? 'var(--teal)' : '#ddd';
  if (layout === 'banner') {
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <rect width={W} height={H} rx={3} fill={bg} stroke={borderColor} strokeWidth="1.5"/>
        <rect x="0" y="0" width={W} height="18" rx={3} fill={accent}/>
        <rect x="0" y="12" width={W} height="6" fill={accent}/>
        {[25, 32, 39, 47, 55].filter(y => y < H - 3).map(y => (
          <rect key={y} x="5" y={y} width={W-10} height="3" rx={1} fill="#ddd"/>
        ))}
      </svg>
    );
  }
  if (layout === 'sidebar-left') {
    const sw = 15;
    const sideColor = sidebarDark ? '#1a1714' : '#e4e0d8';
    return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
        <rect width={W} height={H} rx={3} fill={bg} stroke={borderColor} strokeWidth="1.5"/>
        <rect x="0" y="0" width={sw} height={H} rx={3} fill={sideColor}/>
        <rect x="0" y="3" width={sw} height={H-3} fill={sideColor}/>
        <rect x="2" y="5" width={sw-4} height={sw} rx={2} fill={sidebarDark ? '#3c3c3c' : '#bbb'}/>
        {[26, 34, 42, 52].filter(y => y < H - 3).map(y => (
          <rect key={y} x={sw+5} y={y} width={W-sw-9} height="3" rx={1} fill="#ddd"/>
        ))}
      </svg>
    );
  }
  // single 레이아웃
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <rect width={W} height={H} rx={3} fill={bg} stroke={borderColor} strokeWidth="1.5"/>
      <rect x="5" y="5" width={W-10} height="14" rx={2} fill={accent} opacity="0.85"/>
      <rect x="5" y="22" width={W-10} height="0.8" fill="#ccc"/>
      {[26, 32, 38, 45, 52].filter(y => y < H - 3).map(y => (
        <rect key={y} x="5" y={y} width={W-10} height="3" rx={1} fill="#ddd"/>
      ))}
    </svg>
  );
}

// ─── 지원서 편지 형식 썸네일 ──────────────────────────────────────────
const ANSCHREIBEN_THUMB_CFG = {
  klassisch: { accent: '#1a1714', bg: '#ffffff',  betreffStyle: 'underline' },
  warm:      { accent: '#a64a1c', bg: '#fbf6ee',  betreffStyle: 'leftbar'  },
  modern:    { accent: '#2b4a7a', bg: '#ffffff',  betreffStyle: 'filled'   },
  minimal:   { accent: '#a8854a', bg: '#ffffff',  betreffStyle: 'double'   },
};

function AnschreibenThumb({ accent, bg, betreffStyle, active }) {
  const W = 52, H = 66;
  const borderColor = active ? 'var(--teal)' : '#ddd';
  const bodyLines = betreffStyle === 'filled'
    ? [42, 46, 50, 54, 58]   // compact
    : betreffStyle === 'double'
    ? [43, 48, 53, 58]        // roomy
    : [41, 45, 49, 53, 57];  // standard

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: 'block' }}>
      <rect width={W} height={H} rx={3} fill={bg} stroke={borderColor} strokeWidth="1.5"/>
      {/* 발신인 블록 */}
      <rect x="5" y="5"  width="22" height="2.5" rx={0.8} fill={accent} opacity="0.8"/>
      <rect x="5" y="9"  width="17" height="1.8" rx={0.8} fill="#ccc"/>
      <rect x="5" y="12" width="19" height="1.8" rx={0.8} fill="#ccc"/>
      {/* 날짜 우측 정렬 */}
      <rect x={W-20} y="18" width="15" height="1.8" rx={0.8} fill="#bbb"/>
      {/* 수신인 */}
      <rect x="5" y="23" width="21" height="1.8" rx={0.8} fill="#ccc"/>
      <rect x="5" y="26" width="17" height="1.8" rx={0.8} fill="#ccc"/>
      {/* Betreff 스타일별 */}
      {betreffStyle === 'underline' && <>
        <rect x="5" y="32" width={W-10} height="2.5" rx={0.8} fill="#ddd"/>
        <rect x="5" y="35" width={W-10} height="0.8" fill={accent}/>
      </>}
      {betreffStyle === 'filled' && (
        <rect x="5" y="31" width={W-10} height="5.5" rx={1.5} fill={accent}/>
      )}
      {betreffStyle === 'leftbar' && <>
        <rect x="5"  y="30" width="2.5" height="8" rx={0.8} fill={accent}/>
        <rect x="10" y="31.5" width={W-16} height="2.5" rx={0.8} fill="#ccc" opacity="0.7"/>
        <rect x="10" y="35"   width={W-22} height="2"   rx={0.8} fill="#ccc" opacity="0.4"/>
      </>}
      {betreffStyle === 'double' && <>
        <rect x="5" y="31"   width={W-10} height="0.8" fill={accent}/>
        <rect x="5" y="33.5" width={W-10} height="3"   rx={0.8} fill="#ddd"/>
        <rect x="5" y="37.5" width={W-10} height="0.8" fill={accent}/>
      </>}
      {/* 본문 줄 */}
      {bodyLines.filter(y => y < H - 3).map(y => (
        <rect key={y} x="5" y={y} width={W-10} height="2.2" rx={0.8} fill="#ddd"/>
      ))}
    </svg>
  );
}

// ─── 탭 내용 ─────────────────────────────────────────────────────────
const PRESET_THUMB_CFG = {
  klassisch: { layout: 'single',       sidebarDark: false, accent: '#1a1714', bg: '#fdfcf9' },
  editorial: { layout: 'single',       sidebarDark: false, accent: '#a64a1c', bg: '#fbf6ee' },
  bauhaus:   { layout: 'banner',       sidebarDark: false, accent: '#c8341c', bg: '#ffffff' },
  performer: { layout: 'sidebar-left', sidebarDark: true,  accent: '#4a6a5a', bg: '#ffffff' },
};

function PresetGrid({ entries, thumbCfgMap, ThumbComp, activeId, onApply }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {entries.map(([id, p]) => {
        const tc = thumbCfgMap[id] || {};
        const active = id === activeId;
        return (
          <button key={id} onClick={() => onApply(id)}
            style={{
              appearance: 'none', cursor: 'pointer',
              padding: '8px 8px 7px', borderRadius: 10,
              border: `2px solid ${active ? 'var(--teal)' : 'var(--border)'}`,
              background: active ? 'rgba(43,74,74,.07)' : 'var(--white)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
              transition: 'border-color .15s, background .15s',
              fontFamily: 'inherit',
            }}>
            <ThumbComp {...tc} active={active} />
            <div style={{
              fontSize: 11, fontWeight: 600, lineHeight: 1.3, textAlign: 'center',
              color: active ? 'var(--teal)' : 'var(--teal-dark)',
            }}>{p.name}</div>
          </button>
        );
      })}
    </div>
  );
}

function PresetTab({ cfg, set, applyPreset, activePresetId, activeAnschreibenPresetId, doc }) {
  if (doc === 'anschreiben') {
    return (
      <div>
        <FieldLabel>지원서 스타일 템플릿</FieldLabel>
        <PresetGrid
          entries={Object.entries(ANSCHREIBEN_PRESETS)}
          thumbCfgMap={ANSCHREIBEN_THUMB_CFG}
          ThumbComp={AnschreibenThumb}
          activeId={activeAnschreibenPresetId}
          onApply={applyPreset}
        />
        <div style={{ marginTop: 20, fontSize: 11, color: '#888', lineHeight: 1.55 }}>
          서체·색상·여백만 변경됩니다. 아래 탭에서 추가로 조합할 수 있습니다.
        </div>
      </div>
    );
  }
  return (
    <div>
      <FieldLabel>이력서 스타일 템플릿</FieldLabel>
      <PresetGrid
        entries={Object.entries(PRESETS)}
        thumbCfgMap={PRESET_THUMB_CFG}
        ThumbComp={PresetThumb}
        activeId={activePresetId}
        onApply={applyPreset}
      />
      <div style={{ marginTop: 20, fontSize: 11, color: '#888', lineHeight: 1.55 }}>
        템플릿을 선택한 후 아래 탭에서 자유롭게 조합하세요.
        모든 옵션은 독립적으로 작동합니다 — 04의 레이아웃, 03의 서체, 01의 색상을 조합해도 됩니다.
      </div>
    </div>
  );
}

function LayoutTab({ cfg, set }) {
  const opts = [
    { id: 'single',         label: '단열' },
    { id: 'sidebar-left',   label: '좌측 사이드바' },
    { id: 'sidebar-right',  label: '우측 사이드바' },
    { id: 'banner',         label: '상단 배너' },
  ];
  return (
    <div>
      <FieldLabel>기본 레이아웃</FieldLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {opts.map(o => (
          <button key={o.id} onClick={() => set({ layout: o.id })}
            style={{
              cursor: 'pointer', padding: '12px 10px', borderRadius: 10,
              border: `1.5px solid ${cfg.layout === o.id ? 'var(--teal)' : 'var(--border)'}`,
              background: cfg.layout === o.id ? 'rgba(219,204,232,.35)' : 'var(--white)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              fontFamily: 'inherit', fontSize: 11, color: 'var(--teal-dark)',
            }}>
            <LayoutIcon kind={o.id} />
            <span>{o.label}</span>
          </button>
        ))}
      </div>
      {(cfg.layout === 'sidebar-left' || cfg.layout === 'sidebar-right') && (
        <div style={{ marginTop: 18 }}>
          <FieldLabel>사이드바 색조</FieldLabel>
          <div style={{ display: 'flex', gap: 8 }}>
            <Chip on={cfg.sidebarTone === 'light'} onClick={() => set({ sidebarTone: 'light' })}>밝게</Chip>
            <Chip on={cfg.sidebarTone === 'dark'}  onClick={() => set({ sidebarTone: 'dark' })}>어둡게</Chip>
          </div>
        </div>
      )}
    </div>
  );
}

function TypoTab({ cfg, set }) {
  const fonts = [
    { id: 'garamond',  label: 'EB Garamond',         hint: '고전적 · 격식' },
    { id: 'inter',     label: 'Inter',               hint: '현대적 · 미니멀' },
    { id: 'editorial', label: 'Playfair + Source',   hint: '에디토리얼 · 대담' },
    { id: 'bold',      label: 'Inter Bold',          hint: '강렬한 · 스위스식' },
  ];
  return (
    <div>
      <FieldLabel>서체</FieldLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {fonts.map(f => (
          <Chip key={f.id} full on={cfg.typo === f.id} onClick={() => set({ typo: f.id })}>
            <span style={{ fontFamily: window.TYPO[f.id].head, fontSize: 14, fontWeight: window.TYPO[f.id].headWeight, flex: 1 }}>{f.label}</span>
            <span style={{ fontSize: 10, opacity: .65 }}>{f.hint}</span>
          </Chip>
        ))}
      </div>
      <div style={{ marginTop: 22 }}>
        <FieldLabel>본문 크기 — {cfg.bodySize.toFixed(1)} pt</FieldLabel>
        <input type="range" min="9.5" max="11.5" step="0.5" value={cfg.bodySize}
          onChange={e => set({ bodySize: parseFloat(e.target.value) })}
          style={{ width: '100%', accentColor: 'var(--teal)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#888', marginTop: 4 }}>
          <span>촘촘</span><span>표준</span><span>여유</span>
        </div>
      </div>
    </div>
  );
}

function ColorTab({ cfg, set }) {
  return (
    <div>
      <FieldLabel>추천 팔레트</FieldLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {PALETTES.map(p => {
          const on = cfg.palette.id === p.id;
          return (
            <button key={p.id} onClick={() => set({ palette: p })}
              style={{
                cursor: 'pointer', padding: 8, borderRadius: 10,
                border: `1.5px solid ${on ? 'var(--teal)' : 'var(--border)'}`,
                background: on ? 'rgba(219,204,232,.35)' : 'var(--white)',
                display: 'flex', flexDirection: 'column', gap: 6, fontFamily: 'inherit', textAlign: 'left',
              }}>
              <div style={{ display: 'flex', height: 24, borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ flex: 1, background: p.bg, borderLeft: '1px solid rgba(0,0,0,.05)' }} />
                <div style={{ flex: 1, background: p.soft }} />
                <div style={{ flex: 1, background: p.accent }} />
                <div style={{ flex: 1, background: p.ink }} />
              </div>
              <span style={{ fontSize: 11, color: 'var(--teal-dark)' }}>{p.name}</span>
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 20 }}>
        <FieldLabel>직접 조정</FieldLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ColorRow label="강조색"   value={cfg.palette.accent} onChange={v => set({ palette: { ...cfg.palette, accent: v, id: 'custom' } })} />
          <ColorRow label="텍스트"   value={cfg.palette.ink}    onChange={v => set({ palette: { ...cfg.palette, ink: v, id: 'custom' } })} />
          <ColorRow label="배경"     value={cfg.palette.bg}     onChange={v => set({ palette: { ...cfg.palette, bg: v, id: 'custom' } })} />
        </div>
        <div style={{ marginTop: 10, fontSize: 10.5, color: '#888', lineHeight: 1.5 }}>
          참고: 밝은 배경 + 진한 텍스트 조합이 흑백 인쇄 시 가장 잘 나옵니다.
        </div>
      </div>
    </div>
  );
}
function ColorRow({ label, value, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--teal-dark)' }}>
      <span style={{ flex: 1 }}>{label}</span>
      <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 10.5, color: '#888' }}>{value.toUpperCase()}</span>
      <input type="color" value={value} onChange={e => onChange(e.target.value)}
        style={{ width: 32, height: 28, padding: 0, border: '1.5px solid rgba(0,0,0,.12)', borderRadius: 6, background: '#fff', cursor: 'pointer' }} />
    </label>
  );
}

function PhotoTab({ cfg, set }) {
  const shapes = [
    { id: 'rect',    label: '직사각형' },
    { id: 'rounded', label: '둥근 모서리' },
    { id: 'circle',  label: '원형' },
    { id: 'none',    label: '사진 없음' },
  ];
  return (
    <div>
      <FieldLabel>형태</FieldLabel>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {shapes.map(s => {
          const on = cfg.photoShape === s.id;
          return (
            <button key={s.id} onClick={() => set({ photoShape: s.id })}
              style={{
                cursor: 'pointer', padding: '10px 12px', borderRadius: 10,
                border: `1.5px solid ${on ? 'var(--teal)' : 'var(--border)'}`,
                background: on ? 'rgba(219,204,232,.35)' : 'var(--white)',
                display: 'flex', alignItems: 'center', gap: 10,
                fontFamily: 'inherit', fontSize: 12, color: 'var(--teal-dark)',
              }}>
              <PhotoIcon shape={s.id} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>
      {cfg.photoShape !== 'none' && (
        <>
          <div style={{ marginTop: 22 }}>
            <FieldLabel>크기 — {cfg.photoSize}px</FieldLabel>
            <input type="range" min="80" max="240" step="10" value={cfg.photoSize}
              onChange={e => set({ photoSize: parseInt(e.target.value) })}
              style={{ width: '100%', accentColor: 'var(--teal)' }} />
          </div>
          <div style={{ marginTop: 22 }}>
            <FieldLabel>위치</FieldLabel>
            <div style={{ display: 'flex', gap: 8 }}>
              <Chip on={cfg.photoPos === 'left'}  onClick={() => set({ photoPos: 'left' })}>왼쪽</Chip>
              <Chip on={cfg.photoPos === 'right'} onClick={() => set({ photoPos: 'right' })}>오른쪽</Chip>
            </div>
            <div style={{ marginTop: 6, fontSize: 10, color: '#888' }}>(사이드바 레이아웃에서는 사진이 사이드바를 따릅니다)</div>
          </div>
        </>
      )}
      <div style={{ marginTop: 20, fontSize: 10.5, color: '#888', lineHeight: 1.5 }}>
        사진 영역은 항상 예약되어 있으며, '사진 없음' 선택 시 해당 영역이 숨겨집니다.
      </div>
    </div>
  );
}

function HeaderTab({ cfg, set }) {
  const opts = [
    { id: 'underline', label: '밑줄',         hint: '고전적' },
    { id: 'caps',      label: '대문자 간격',  hint: '미니멀' },
    { id: 'numbered',  label: '로마자 번호',  hint: '에디토리얼' },
    { id: 'box',       label: '번호 블록',    hint: '스위스식' },
    { id: 'plain',     label: '단순',         hint: '중립' },
  ];
  return (
    <div>
      <FieldLabel>섹션 헤더</FieldLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {opts.map(o => (
          <Chip key={o.id} full on={cfg.headerStyle === o.id} onClick={() => set({ headerStyle: o.id })}>
            <span style={{ flex: 1 }}>{o.label}</span>
            <span style={{ fontSize: 10, opacity: .65 }}>{o.hint}</span>
          </Chip>
        ))}
      </div>
    </div>
  );
}

function DensityTab({ cfg, set }) {
  const opts = [
    { id: 'compact',  label: '촘촘',  hint: '내용 많게 · 간격 좁게' },
    { id: 'standard', label: '표준',  hint: '균형' },
    { id: 'roomy',    label: '여유',  hint: '여백 많게 · 내용 적게' },
  ];
  return (
    <div>
      <FieldLabel>여백 밀도</FieldLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {opts.map(o => (
          <Chip key={o.id} full on={cfg.density === o.id} onClick={() => set({ density: o.id })}>
            <span style={{ flex: 1 }}>{o.label}</span>
            <span style={{ fontSize: 10, opacity: .65 }}>{o.hint}</span>
          </Chip>
        ))}
      </div>
    </div>
  );
}

function NameTab({ cfg, set }) {
  const opts = [
    { id: 'big',     label: '크게 · 한 줄',     hint: '현대적' },
    { id: 'split',   label: '이름 / 성 분리',   hint: '에디토리얼' },
    { id: 'caps',    label: '대문자 간격',       hint: '고전적' },
    { id: 'colored', label: '두 가지 색',        hint: '스위스식' },
    { id: 'caption', label: '챕터 제목',         hint: '차분한' },
  ];
  return (
    <div>
      <FieldLabel>이름 표시 방식</FieldLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {opts.map(o => (
          <Chip key={o.id} full on={cfg.nameStyle === o.id} onClick={() => set({ nameStyle: o.id })}>
            <span style={{ flex: 1 }}>{o.label}</span>
            <span style={{ fontSize: 10, opacity: .65 }}>{o.hint}</span>
          </Chip>
        ))}
      </div>
    </div>
  );
}

function requiredItems(data) {
  return [
    { key: 'firstName', label: '이름', section: '인적사항', done: !!(data.firstName || '').trim() },
    { key: 'lastName', label: '성', section: '인적사항', done: !!(data.lastName || '').trim() },
    { key: 'birth', label: '생년월일', section: '인적사항', done: !!(data.birthDay && data.birthMonth && data.birthYear) },
    { key: 'birthPlace', label: '출생지', section: '인적사항', done: !!(data.birthPlace || '').trim() },
    { key: 'nationality', label: '국적', section: '인적사항', done: !!(data.nationality || '').trim() },
    { key: 'street', label: '거리', section: '인적사항', done: !!(data.street || '').trim() },
    { key: 'postalCode', label: '우편번호', section: '인적사항', done: !!(data.postalCode || '').trim() },
    { key: 'city', label: '도시 (Ort)', section: '인적사항', done: !!(data.city || '').trim() },
    { key: 'email', label: '이메일', section: '인적사항', done: !!(data.email || '').trim() },
    { key: 'phone', label: '전화번호', section: '인적사항', done: !!(data.phone || '').trim() },
    { key: 'school', label: '지원 학교', section: '지원목표', done: !!(data.school || '').trim() },
    { key: 'schoolAddress', label: '학교 주소', section: '지원목표', done: !!(data.schoolAddress || '').trim() },
    { key: 'applicationSemester', label: '지원 학기', section: '지원목표', done: !!(data.applicationSemester || '').trim() },
    { key: 'degree', label: '지원 학위', section: '지원목표', done: !!(data.degree || '').trim() },
    { key: 'instrument', label: '지원 전공 / 악기', section: '지원목표', done: !!(data.instrument || '').trim() },
  ];
}

window.requiredItems = requiredItems; // cv-content.jsx에서 섹션별 완료율 뱃지에 사용
function contentCounts(data) {
  const required = requiredItems(data);
  const commonDone = required.filter(item => item.done).length;
  const cvCount = (data.ausbildung || []).length + (data.wettbewerbe || []).length + (data.buehne || []).length + (data.meisterkurse || []).length + (data.sprachen || []).length + (data.repertoire || []).length;
  const letterCount = (data.anschreibenAbsatz || []).filter(p => (p || '').trim()).length;
  return {
    required,
    commonDone,
    commonTotal: required.length,
    cvCount,
    letterCount,
    missing: required.filter(item => !item.done),
  };
}

function CompletionStrip({ data }) {
  const stats = contentCounts(data);
  const percent = Math.round((stats.commonDone / stats.commonTotal) * 100);
  const allDone = percent === 100;

  return (
    <div style={{ padding: '12px 22px', borderBottom: '1px solid var(--border)', background: 'rgba(43,74,74,.025)' }}>
      {/* 전체 % 헤더 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 6 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-dark)' }}>
          필수 정보 {stats.commonDone}/{stats.commonTotal} 완료
        </div>
        <div style={{ fontSize: 10, fontWeight: 800, color: allDone ? 'var(--teal)' : '#b84040' }}>{percent}%</div>
      </div>
      {/* 전체 진행 바 */}
      <div style={{ height: 5, borderRadius: 999, background: 'rgba(43,74,74,.08)', overflow: 'hidden', marginBottom: 10 }}>
        <div style={{
          width: `${percent}%`, height: '100%',
          background: allDone ? 'var(--teal)' : '#b84040',
          borderRadius: 999, transition: 'width .35s',
        }} />
      </div>
    </div>
  );
}

function MissingBanner({ data }) {
  const missing = contentCounts(data).missing;
  if (!missing.length) return null;
  return (
    <div style={{ marginBottom: 12, padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(184,64,64,.22)', background: 'rgba(184,64,64,.06)', color: '#8a2e2e', fontSize: 11.5, lineHeight: 1.55 }}>
      필수 정보가 남아 있어요: {missing.slice(0, 5).map(item => item.label).join(', ')}{missing.length > 5 ? ` 외 ${missing.length - 5}개` : ''}
    </div>
  );
}

function StepNav({ scope, setScope, setDoc }) {
  const steps = [
    { id: 'common', label: '1 공통 정보', doc: null },
    { id: 'cv', label: '2 이력서', doc: 'cv' },
    { id: 'anschreiben', label: '3 지원서', doc: 'anschreiben' },
    { id: 'review', label: '4 최종 확인', doc: null },
  ];
  return (
    <div className="cv-step-nav">
      {steps.map(step => (
        <button key={step.id} onClick={() => { setScope(step.id); if (step.doc) setDoc(step.doc); }}
          style={{
            cursor: 'pointer', padding: '8px 10px', borderRadius: 999, border: 'none',
            background: scope === step.id ? 'var(--teal)' : 'transparent',
            color: scope === step.id ? 'var(--off-white)' : 'var(--teal-mid)',
            fontSize: 11.5, fontFamily: 'inherit', fontWeight: 700,
            whiteSpace: 'nowrap',
          }}>
          {step.label}
        </button>
      ))}
    </div>
  );
}

function ReviewPanel({ data, setScope }) {
  const stats = contentCounts(data);
  const rows = [
    { label: '필수 정보', value: stats.missing.length ? `${stats.missing.length}개 남음` : '완료', ok: !stats.missing.length },
    { label: '지원서 제목', value: window.__makeBetreff ? window.__makeBetreff(data) : (data.programName || '자동 생성'), ok: !!(data.school && data.degree && data.instrument && data.applicationSemester) },
    { label: '학교 주소', value: data.schoolAddress || '비어 있음', ok: !!data.schoolAddress },
    { label: '날짜', value: '시스템 날짜 자동 입력', ok: true },
    { label: 'PDF 파일명', value: (() => { const p=[data.lastName,data.firstName].filter(s=>(s||'').trim()).map(s=>s.trim()).join('_'); return `이력서: ${p?p+'_':''}Lebenslauf.pdf / 지원서: ${p?p+'_':''}Anschreiben.pdf`; })(), ok: true },
  ];
  return (
    <div style={{ paddingTop: 6 }}>
      <MissingBanner data={data} />
      <div style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', background: 'var(--white)' }}>
        {rows.map((row, i) => (
          <div key={row.label} style={{ padding: '12px 14px', borderTop: i ? '1px solid var(--border)' : 'none', display: 'grid', gridTemplateColumns: '96px 1fr auto', gap: 10, alignItems: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-mid)' }}>{row.label}</div>
            <div style={{ fontSize: 12, color: 'var(--teal-dark)', lineHeight: 1.45 }}>{row.value}</div>
            <div style={{ fontSize: 11, fontWeight: 800, color: row.ok ? 'var(--teal)' : '#b84040' }}>{row.ok ? '확인' : '확인 필요'}</div>
          </div>
        ))}
      </div>
      {stats.missing.length > 0 && (
        <button onClick={() => setScope('common')}
          style={{ marginTop: 12, width: '100%', cursor: 'pointer', padding: '10px 12px', borderRadius: 10, border: '1.5px solid var(--teal)', background: 'var(--white)', color: 'var(--teal)', fontFamily: 'inherit', fontSize: 12, fontWeight: 700 }}>
          필수 정보로 돌아가기
        </button>
      )}
    </div>
  );
}

function ApplicationSummary({ data }) {
  const pieces = [
    data.school,
    data.degree,
    data.instrument ? `Hauptfach ${data.instrument}` : '',
    data.applicationSemester,
  ].filter(Boolean);
  return (
    <div style={{ padding: '9px 22px', borderBottom: '1px solid var(--border)', background: 'rgba(219,204,232,.22)', color: 'var(--teal-dark)', fontSize: 11.5, lineHeight: 1.45, fontWeight: 600 }}>
      {pieces.length ? pieces.join(' · ') : '지원 정보를 입력하면 요약이 여기에 표시됩니다.'}
    </div>
  );
}

function ExportConfirmModal({ targetDoc, data, unlocked, onCancel, onConfirm, exporting }) {
  if (!targetDoc) return null;
  const title = targetDoc === 'packet' ? '지원 패키지 저장' : targetDoc === 'cv' ? '이력서 PDF 저장' : '지원서 PDF 저장';
  const _pfx = [data.lastName, data.firstName].filter(s => (s||'').trim()).map(s => s.trim()).join('_');
  const _fname = targetDoc === 'cv'
    ? (_pfx ? `${_pfx}_Lebenslauf.pdf` : 'Lebenslauf.pdf')
    : targetDoc === 'packet'
      ? `${_pfx ? _pfx + '_' : ''}Lebenslauf.pdf + ${_pfx ? _pfx + '_' : ''}Anschreiben.pdf`
      : (_pfx ? `${_pfx}_Anschreiben.pdf` : 'Anschreiben.pdf');
  const rows = [
    ['파일명', _fname],
    ['학교', data.school || '비어 있음'],
    ['주소', data.schoolAddress || '비어 있음'],
    ['지원 학기', data.applicationSemester || '비어 있음'],
    ['지원 전공', data.instrument ? `Hauptfach ${data.instrument}` : '비어 있음'],
    ['워터마크', unlocked ? '제거됨' : '포함됨'],
  ];
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 500, background: 'rgba(18,30,30,.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18 }}>
      <div style={{ width: 'min(420px, 100%)', borderRadius: 14, background: 'var(--white)', boxShadow: '0 24px 60px rgba(18,30,30,.22)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--teal-dark)' }}>{title}</div>
          <div style={{ marginTop: 4, fontSize: 11.5, color: 'var(--teal-mid)', lineHeight: 1.45 }}>저장 전에 지원 정보와 워터마크 상태를 확인하세요.</div>
        </div>
        <div style={{ padding: 18 }}>
          {rows.map(([label, value]) => (
            <div key={label} style={{ display: 'grid', gridTemplateColumns: '82px 1fr', gap: 10, padding: '8px 0', borderBottom: '1px solid rgba(43,74,74,.08)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-mid)' }}>{label}</div>
              <div style={{ fontSize: 12, color: 'var(--teal-dark)', lineHeight: 1.4 }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button onClick={onCancel} disabled={exporting} style={{ cursor: 'pointer', padding: '9px 13px', borderRadius: 999, border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--teal)', fontSize: 12, fontFamily: 'inherit', fontWeight: 700 }}>취소</button>
          <button onClick={onConfirm} disabled={exporting} style={{ cursor: 'pointer', padding: '9px 14px', borderRadius: 999, border: 'none', background: 'var(--teal)', color: 'var(--off-white)', fontSize: 12, fontFamily: 'inherit', fontWeight: 800 }}>{exporting ? '저장 중...' : '확인 후 저장'}</button>
        </div>
      </div>
    </div>
  );
}

function Watermark({ unlocked }) {
  if (unlocked) return null;
  return (
    <div style={{
      position: 'absolute', top: 18, right: 18, zIndex: 20, pointerEvents: 'none',
      fontSize: 11, fontWeight: 700, letterSpacing: '0.04em',
      color: 'rgba(43,74,74,0.55)', border: '1px solid rgba(43,74,74,0.22)',
      borderRadius: 999, padding: '4px 8px', background: 'rgba(255,255,255,0.86)',
    }}>미리보기</div>
  );
}

function DocumentPage({ doc, cfg, data, unlocked }) {
  return (
    <div style={{ width: 794, height: 1123, position: 'relative', background: 'var(--white)', overflow: 'hidden' }}>
      {doc === 'cv'
        ? <CV cfg={cfg} data={data} />
        : <window.Anschreiben cfg={cfg} data={data} />}
      <Watermark unlocked={unlocked} />
    </div>
  );
}

function ActivationPanel({ unlocked, setUnlocked }) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function activate() {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedCode = code.trim().replace(/\s+/g, '');

    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      setMessage('유효한 이메일을 입력해주세요.');
      return;
    }
    if (!normalizedCode) {
      setMessage('활성화 코드를 입력해주세요.');
      return;
    }

    setBusy(true);
    setMessage('코드를 확인 중입니다...');

    try {
      // 임시: 하드코딩된 테스트 코드 검증
      if (normalizedCode === 'MUSIC-TEST-0001' && normalizedEmail === 'test@example.com') {
        // 성공
      } else {
        setMessage('테스트 코드: test@example.com / MUSIC-TEST-0001');
        return;
      }

      /*
      // 실제 Supabase RPC 호출 (나중에 활성화)
      const res = await fetch(`${window.SUPABASE_URL}/rest/v1/rpc/validate_activation_code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: window.SUPABASE_KEY,
          Authorization: `Bearer ${window.SUPABASE_KEY}`,
        },
        body: JSON.stringify({ p_code: normalizedCode, p_email: normalizedEmail }),
      });

      const rawText = await res.text();
      let parsed = null;
      try { parsed = rawText ? JSON.parse(rawText) : null; } catch (_e) { parsed = null; }

      if (!res.ok) {
        const err = parsed?.message || rawText || `HTTP ${res.status}`;
        setMessage(`Supabase 오류: ${err}`);
        return;
      }

      const valid = parsed === true || parsed === 'true' || (Array.isArray(parsed) && parsed[0] === true);
      if (!valid) {
        setMessage('이메일 또는 코드가 일치하지 않습니다. 다시 확인해주세요.');
        return;
      }
      */

      window.cvEditorUnlocked = true;
      setUnlocked(true);
      setMessage('활성화 성공! 워터마크가 제거됩니다.');
    } catch (err) {
      console.error('[ActivationPanel]', err);
      setMessage('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setBusy(false);
    }
  }

  if (unlocked) {
    return (
      <div style={{ width: '100%', padding: '9px 10px', borderRadius: 10, background: 'rgba(43,74,74,.06)', color: 'var(--teal)', fontSize: 11.5, fontWeight: 700 }}>
        Pro 활성화됨 · 워터마크 제거
      </div>
    );
  }

  return (
    <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="이메일"
        style={{
          minWidth: 0, padding: '8px 10px', borderRadius: 999,
          border: '1.5px solid var(--border)', background: 'var(--white)',
          color: 'var(--teal-dark)', fontSize: 12, fontFamily: 'inherit', outline: 'none',
        }} />
      <input value={code} onChange={e => setCode(e.target.value)} placeholder="활성화 코드"
        style={{
          minWidth: 0, padding: '8px 10px', borderRadius: 999,
          border: '1.5px solid var(--border)', background: 'var(--white)',
          color: 'var(--teal-dark)', fontSize: 12, fontFamily: 'inherit', outline: 'none',
        }} />
      <button onClick={activate} disabled={busy}
        style={{ cursor: busy ? 'not-allowed' : 'pointer', padding: '8px 12px', borderRadius: 999, border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--teal)', fontSize: 12, fontWeight: 700, fontFamily: 'inherit' }}>
        {busy ? '확인 중...' : '활성화'}
      </button>
      {message && <div style={{ gridColumn: '1 / -1', fontSize: 10.5, color: message.includes('오류') || message.includes('일치하지') ? '#b84040' : 'var(--teal-mid)', lineHeight: 1.4 }}>{message}</div>}
    </div>
  );
}

// ─── 메인 에디터 ─────────────────────────────────────────────────────────
function emptyCvData() {
  return {
    ...window.CV_DATA,
    firstName: '', lastName: '', birthDay: '', birthMonth: '', birthYear: '', birthDate: '',
    birthPlace: '', nationality: '', street: '', postalCode: '', city: '', address: '', ort: '',
    email: '', phone: '', school: '', schoolAddress: '', degree: '', programDegree: '',
    instrument: '', applicationSemester: '', programName: '',
    ausbildung: [], wettbewerbe: [], buehne: [], meisterkurse: [], sprachen: [], repertoire: [],
    anschreibenAbsatz: ['', '', ''],
    photo: null,
  };
}

function Editor() {
  const [doc, setDoc] = useState('cv'); // 'cv' | 'anschreiben'
  const [mode, setMode] = useState('content'); // 내용 입력 또는 스타일 편집
  const [contentScope, setContentScope] = useState('common');
  const [mobilePane, setMobilePane] = useState('edit');
  const [tab, setTab] = useState('preset');
  const [cfg, setCfg] = useState(PRESETS.klassisch.cfg);
  const [activePresetId, setActivePresetId] = useState('klassisch');
  const [activeAnschreibenPresetId, setActiveAnschreibenPresetId] = useState(null);
  const [data, setData] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('cv_data'));
      if (saved) return saved;
    } catch {}
    return emptyCvData();
  });
  const [accessPlan, setAccessPlan] = useState(() => localStorage.getItem('cv_access_plan') || (localStorage.getItem('cv_activated') ? 'packet' : ''));
  const [exportDoc, setExportDoc] = useState('cv');
  const [exporting, setExporting] = useState(false);
  const [pendingDownload, setPendingDownload] = useState(null);
  const [showMissingOnly, setShowMissingOnly] = useState(false);
  const [autosaveText, setAutosaveText] = useState('자동 저장됨');
  const [zoomMode, setZoomMode] = useState('fit');
  const [bw, setBW] = useState(false);
  const stageRef = useRef(null);
  const exportRef = useRef(null);
  const [scale, setScale] = useState(0.7);
  const unlocked = !!accessPlan;

  function set(patch) { setCfg(c => ({ ...c, ...patch })); setActivePresetId(null); setActiveAnschreibenPresetId(null); }
  function applyPreset(id) {
    if (doc === 'anschreiben') {
      const p = ANSCHREIBEN_PRESETS[id];
      if (!p) return;
      setCfg(c => ({ ...c, ...p.cfg }));
      setActiveAnschreibenPresetId(id);
      setActivePresetId(null);
    } else {
      setCfg(PRESETS[id].cfg);
      setActivePresetId(id);
      setActiveAnschreibenPresetId(null);
    }
  }
  function printDocument(targetDoc = doc) {
    const originalTitle = document.title;
    document.title = targetDoc === 'cv' ? 'Lebenslauf' : 'Anschreiben';
    window.print();
    window.setTimeout(() => {
      document.title = originalTitle;
    }, 1000);
  }
  function loadScriptOnce(src, globalName) {
    if (window[globalName]) return Promise.resolve();
    const existing = document.querySelector(`script[data-lazy-src="${src}"]`);
    if (existing) {
      return new Promise((resolve, reject) => {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', reject, { once: true });
      });
    }
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.dataset.lazySrc = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  async function loadPdfLibraries() {
    await loadScriptOnce('https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js', 'html2canvas');
    await loadScriptOnce('https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js', 'jspdf');
  }
  async function downloadPdf(targetDoc = doc) {
    try {
      await loadPdfLibraries();
    } catch {
      printDocument(targetDoc);
      return;
    }
    setExporting(true);
    setExportDoc(targetDoc);
    setDoc(targetDoc);
    await new Promise(resolve => window.setTimeout(resolve, 80));
    const node = exportRef.current;
    if (!node) {
      setExporting(false);
      return;
    }
    try {
      const canvas = await window.html2canvas(node, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        width: 794,
        height: 1123,
      });
      const img = canvas.toDataURL('image/jpeg', 0.98);
      const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'pt', format: [794, 1123] });
      pdf.addImage(img, 'JPEG', 0, 0, 794, 1123);
      const namePfx = [data.lastName, data.firstName].filter(s => (s||'').trim()).map(s => s.trim()).join('_');
      pdf.save(targetDoc === 'cv'
        ? (namePfx ? `${namePfx}_Lebenslauf.pdf` : 'Lebenslauf.pdf')
        : (namePfx ? `${namePfx}_Anschreiben.pdf` : 'Anschreiben.pdf'));
    } finally {
      setExporting(false);
    }
  }
  function requestDownload(targetDoc = doc) {
    if (contentCounts(data).missing.length) {
      setContentScope('common');
      setShowMissingOnly(true);
      setMobilePane('edit');
      return;
    }
    const currentAccess = window.cvEditorAccess || accessPlan;
    const hasAccess = currentAccess === 'packet' || currentAccess === targetDoc;
    // 활성화 안 됐으면 잠금화면 먼저 표시 (다운로드 대기 중 기억함)
    if (!hasAccess) {
      if (window.showActivationGate) window.showActivationGate(targetDoc);
      return;
    }
    setPendingDownload(targetDoc);
  }
  function accessCanSave(plan, targetDoc) {
    return plan === 'packet' || plan === targetDoc;
  }
  async function confirmDownload() {
    const target = pendingDownload || doc;
    if (target === 'packet') {
      await downloadPdf('cv');
      await downloadPdf('anschreiben');
    } else {
      await downloadPdf(target);
    }
    setPendingDownload(null);
  }
  function resetSampleData() {
    setData(window.CV_DATA);
    setDoc('cv');
    setMode('content');
    setContentScope('common');
    setMobilePane('edit');
  }
  function clearAllData() {
    setData(emptyCvData());
    setContentScope('common');
    setMobilePane('edit');
  }

  // 잠금화면에서 활성화 성공 시 대기 중이던 다운로드를 자동으로 재개.
  useEffect(() => {
    function onActivated(e) {
      const targetDoc = e.detail?.targetDoc || doc;
      const nextAccess = e.detail?.accessPlan || window.cvEditorAccess || 'packet';
      setAccessPlan(nextAccess);
      if (accessCanSave(nextAccess, targetDoc)) setPendingDownload(targetDoc);
    }
    window.addEventListener('cv-activation-success', onActivated);
    return () => window.removeEventListener('cv-activation-success', onActivated);
  }, [doc]);

  // 입력 데이터 자동 저장 — 새로고침·탭 닫기 후에도 복원된다.
  useEffect(() => {
    setAutosaveText('저장 중');
    const t = window.setTimeout(() => {
      try { localStorage.setItem('cv_data', JSON.stringify(data)); } catch {}
      setAutosaveText('자동 저장됨');
    }, 180);
    return () => window.clearTimeout(t);
  }, [data]);

  // Cmd+S / Ctrl+S 단축키로 현재 문서 PDF 저장.
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        requestDownload(doc);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doc]);

  // 미리보기 영역 크기에 맞춰 A4 페이지를 자동 축소한다.
  useEffect(() => {
    function fit() {
      if (!stageRef.current) return;
      const r = stageRef.current.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const sx = (r.width  - 64) / 794;
      const sy = (r.height - 64) / 1123;
      if (zoomMode === 'fit') setScale(Math.max(Math.min(sx, sy, 1), 0.28));
    }
    window.setTimeout(fit, 0);
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [mobilePane, doc, zoomMode]);

  useEffect(() => {
    if (zoomMode === 'fit') return;
    setScale(zoomMode === '100' ? 1 : 0.75);
  }, [zoomMode]);

  const renderedCfg = useMemo(() => {
    if (!bw) return cfg;
    // 흑백 확인용: 실제 설정은 유지하고 미리보기 팔레트만 무채색으로 바꾼다.
    return { ...cfg, palette: { ...cfg.palette, accent: '#1a1714', ink: '#1a1714', bg: '#ffffff', sub: '#6b6b6b', soft: '#f0f0f0' } };
  }, [cfg, bw]);

  const visibleTabs = doc === 'anschreiben' ? ANSCHREIBEN_TABS : TABS;
  const activeTab = visibleTabs.some(t => t.id === tab) ? tab : visibleTabs[0].id;
  const TabBody = ({
    preset: PresetTab, layout: LayoutTab, typo: TypoTab, color: ColorTab,
    photo: PhotoTab, header: HeaderTab, density: DensityTab, name: NameTab
  })[activeTab];
  const stats = contentCounts(data);
  const canSave = stats.missing.length === 0;
  const currentDocLabel = doc === 'cv' ? '이력서' : '지원서';
  const currentDocUnlocked = accessCanSave(accessPlan, doc);
  const exportDocUnlocked = accessCanSave(accessPlan, exportDoc);
  const pendingDocUnlocked = accessCanSave(accessPlan, pendingDownload || doc);
  const mobileTitle = mobilePane === 'preview'
    ? `${doc === 'cv' ? '이력서' : '지원서'} 미리보기 중`
    : `${contentScope === 'common' ? '공통 정보' : contentScope === 'cv' ? '이력서' : contentScope === 'anschreiben' ? '지원서' : '최종 확인'} 입력 중`;
  const missingPanel = (
    <div style={{ paddingTop: 6 }}>
      {stats.missing.length ? stats.missing.map(item => (
        <button key={item.key} onClick={() => { setContentScope('common'); setShowMissingOnly(false); }}
          style={{ width: '100%', marginBottom: 8, padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(184,64,64,.22)', background: 'rgba(184,64,64,.05)', color: '#8a2e2e', fontFamily: 'inherit', fontSize: 12, textAlign: 'left', cursor: 'pointer' }}>
          {item.section} · {item.label}
        </button>
      )) : (
        <div style={{ padding: 14, borderRadius: 10, background: 'rgba(43,74,74,.05)', color: 'var(--teal)', fontSize: 12, fontWeight: 700 }}>빠진 필수 항목이 없습니다.</div>
      )}
    </div>
  );

  return (
    <div className={`cv-editor-shell ${mobilePane === 'preview' ? 'preview-active' : ''}`}>
      {/* 입력 패널 */}
      <aside className="cv-editor-panel">
        <div style={{ padding: '20px 22px 14px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 10, letterSpacing: '.12em', color: 'var(--text-muted)', marginBottom: 6 }}>지원 서류 · 에디터</div>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--teal-dark)', marginBottom: 12 }}>{doc === 'cv' ? '이력서 (Lebenslauf)' : '지원서 (Anschreiben)'}</div>
          <div className="cv-mobile-current-title">{mobileTitle}</div>
          <div style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(43,74,74,.06)', borderRadius: 10, marginBottom: 8 }}>
            {[{id:'cv',label:'이력서'},{id:'anschreiben',label:'지원서'}].map(d => (
              <button key={d.id} onClick={() => { setDoc(d.id); setTab('preset'); setMobilePane('preview'); }}
                style={{
                  flex: 1, cursor: 'pointer', padding: '7px 10px', borderRadius: 7,
                  border: 'none',
                  background: doc === d.id ? 'var(--teal)' : 'transparent',
                  color: doc === d.id ? 'var(--off-white)' : 'var(--teal-mid)',
                  fontSize: 11.5, fontFamily: 'inherit', fontWeight: 600,
                }}>{d.label}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4, padding: 4, background: 'rgba(43,74,74,.06)', borderRadius: 10 }}>
            {[{id:'content',label:'1 · 내용'},{id:'style',label:'2 · 스타일'}].map(m => (
              <button key={m.id} onClick={() => setMode(m.id)}
                style={{
                  flex: 1, cursor: 'pointer', padding: '8px 12px', borderRadius: 7,
                  border: 'none',
                  background: mode === m.id ? 'var(--white)' : 'transparent',
                  color: mode === m.id ? 'var(--teal-dark)' : 'var(--teal-mid)',
                  fontSize: 12, fontFamily: 'inherit', fontWeight: 600,
                  boxShadow: mode === m.id ? '0 1px 2px rgba(0,0,0,.06)' : 'none',
                }}>{m.label}</button>
            ))}
          </div>
          <div className="cv-mobile-pane-tabs">
            {[{id:'edit',label:'입력하기'},{id:'preview',label:'미리보기'}].map(p => (
              <button key={p.id} className="cv-mobile-toggle-btn" onClick={() => setMobilePane(p.id)}
                style={{
                  flex: 1,
                  background: mobilePane === p.id ? 'var(--teal)' : 'transparent',
                  color: mobilePane === p.id ? 'var(--off-white)' : 'var(--teal-mid)',
                }}>{p.label}</button>
            ))}
          </div>
        </div>
        <CompletionStrip data={data} />
        {mode === 'content' && <StepNav scope={contentScope} setScope={setContentScope} setDoc={setDoc} />}
        {mode === 'content' && <ApplicationSummary data={data} />}
        {mode === 'content' && (
          <div style={{ padding: '9px 22px', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => setShowMissingOnly(v => !v)}
              style={{ cursor: 'pointer', padding: '7px 11px', borderRadius: 999, border: '1.5px solid var(--border)', background: showMissingOnly ? 'var(--teal)' : 'var(--white)', color: showMissingOnly ? 'var(--off-white)' : 'var(--teal)', fontSize: 11.5, fontFamily: 'inherit', fontWeight: 700 }}>
              빠진 항목만 보기
            </button>
            <span style={{ flex: 1, minWidth: 80, fontSize: 11, color: 'var(--text-muted)' }}>{autosaveText}</span>
            <button onClick={resetSampleData} style={{ cursor: 'pointer', padding: '7px 10px', borderRadius: 999, border: '1px solid var(--border)', background: 'var(--white)', color: 'var(--teal-mid)', fontSize: 11, fontFamily: 'inherit', fontWeight: 700 }}>예시 복원</button>
            <button onClick={clearAllData} style={{ cursor: 'pointer', padding: '7px 10px', borderRadius: 999, border: '1px solid rgba(184,64,64,.24)', background: 'var(--white)', color: '#b84040', fontSize: 11, fontFamily: 'inherit', fontWeight: 700 }}>전체 비우기</button>
          </div>
        )}
        {mode === 'style' && (
          <div className="cv-style-tabs">
            {visibleTabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{
                  cursor: 'pointer', padding: '6px 11px', borderRadius: 999,
                  border: 'none',
                  background: activeTab === t.id ? 'var(--teal)' : 'transparent',
                  color: activeTab === t.id ? 'var(--off-white)' : 'var(--teal-mid)',
                  fontSize: 12, fontFamily: 'inherit', fontWeight: 500,
                }}>{t.label}</button>
            ))}
          </div>
        )}
        <div style={{ flex: 1, padding: mode === 'content' ? '8px 22px 24px' : '20px 22px', overflowY: 'auto' }}>
          {mode === 'content'
            ? (
                <>
                  {showMissingOnly ? missingPanel : (
                    <>
                      <MissingBanner data={data} />
                      {contentScope === 'common' && <window.ContentPanel data={data} setData={setData} scope="common" />}
                      {contentScope === 'cv' && <window.ContentPanel data={data} setData={setData} scope="cv" />}
                      {contentScope === 'anschreiben' && <window.AnschreibenPanel data={data} setData={setData} />}
                      {contentScope === 'review' && <ReviewPanel data={data} setScope={setContentScope} />}
                    </>
                  )}
                </>
              )
            : <TabBody cfg={cfg} set={set} applyPreset={applyPreset} activePresetId={activePresetId} activeAnschreibenPresetId={activeAnschreibenPresetId} doc={doc} />}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', fontSize: 12, color: 'var(--teal-dark)' }}>
          {/* 행 1 — 잠금 상태 배너 또는 Pro 활성화 배너 */}
          {unlocked ? (
            <div style={{ padding: '10px 22px', borderBottom: '1px solid var(--border)', background: 'rgba(43,74,74,.05)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="7" r="6.5" stroke="var(--teal)" strokeWidth="1.2"/>
                <path d="M4 7l2 2 4-4" stroke="var(--teal)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--teal)', flex: 1 }}>{accessPlan === 'packet' ? '패키지 활성화됨 · 워터마크 제거됨' : `${accessPlan === 'cv' ? '이력서' : '지원서'} 활성화됨`}</span>
              <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', fontSize: 11.5, color: 'var(--text-muted)', flexShrink: 0 }}>
                <input type="checkbox" checked={bw} onChange={e => setBW(e.target.checked)} style={{ accentColor: 'var(--teal)' }} />
                흑백
              </label>
            </div>
          ) : (
            <div style={{ padding: '12px 22px', borderBottom: '1px solid var(--border)', background: 'rgba(43,74,74,.03)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal-dark)', marginBottom: 2 }}>초안·미리보기는 무료 · PDF만 결제 오픈 후</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>지금은 결제를 받지 않습니다</div>
              </div>
              <a href="landing.html#pricing"
                style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--off-white)', background: 'var(--teal)', borderRadius: 999, padding: '7px 14px', textDecoration: 'none', whiteSpace: 'nowrap', flexShrink: 0 }}>
                요금 안내 →
              </a>
            </div>
          )}
          {/* 행 2 — 저장 동작은 현재 미리보기 문서와 전체 패키지로 정리 */}
          <div style={{ padding: '12px 22px', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 8, alignItems: 'stretch' }}>
            <button onClick={() => requestDownload(doc)} disabled={exporting || !canSave}
              style={{ minWidth: 0, cursor: canSave ? 'pointer' : 'not-allowed', padding: '10px 14px', borderRadius: 999, border: 'none', background: canSave ? 'var(--teal)' : 'rgba(43,74,74,.18)', color: canSave ? 'var(--off-white)' : 'var(--text-muted)', fontSize: 12, fontWeight: 800, fontFamily: 'inherit', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {exporting ? '저장 중...' : canSave ? `${currentDocLabel} PDF 저장` : '필수 완료 후 저장'}
            </button>
            <button onClick={() => requestDownload('packet')} disabled={exporting || !canSave}
              style={{ flexShrink: 0, cursor: canSave ? 'pointer' : 'not-allowed', padding: '10px 13px', borderRadius: 999, border: '1.5px solid var(--border)', background: 'var(--white)', color: canSave ? 'var(--teal)' : 'var(--text-muted)', fontSize: 12, fontWeight: 800, fontFamily: 'inherit', whiteSpace: 'nowrap', opacity: canSave ? 1 : .62 }}>
              패키지 저장
            </button>
          </div>
        </div>
      </aside>

      {/* 미리보기 */}
      <div className="cv-mobile-preview-note">아래 미리보기는 화면 너비에 맞춰 축소됩니다. PDF 저장은 데스크톱 화면에서 가장 안정적입니다.</div>
      <section ref={stageRef} className="cv-preview-stage">
        <div style={{ position: 'absolute', top: 16, left: 22, right: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, zIndex: 30 }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            {[{id:'cv',label:'이력서'},{id:'anschreiben',label:'지원서'}].map(item => (
              <button key={item.id} onClick={() => setDoc(item.id)}
                style={{ cursor: 'pointer', padding: '7px 11px', borderRadius: 999, border: '1px solid rgba(43,74,74,.18)', background: doc === item.id ? 'var(--teal)' : 'rgba(255,255,255,.9)', color: doc === item.id ? 'var(--off-white)' : 'var(--teal)', fontSize: 11.5, fontFamily: 'inherit', fontWeight: 800 }}>
                {item.label}
              </button>
            ))}
            {['fit','75','100'].map(z => (
              <button key={z} onClick={() => setZoomMode(z)}
                style={{ cursor: 'pointer', padding: '7px 9px', borderRadius: 999, border: '1px solid rgba(43,74,74,.18)', background: zoomMode === z ? 'rgba(219,204,232,.8)' : 'rgba(255,255,255,.9)', color: 'var(--teal)', fontSize: 11, fontFamily: 'inherit', fontWeight: 700 }}>
                {z === 'fit' ? '맞춤' : `${z}%`}
              </button>
            ))}
          </div>
        </div>
        <div style={{
          width: 794 * scale, height: 1123 * scale,
          boxShadow: '0 1px 0 rgba(43,74,74,.04), 0 30px 60px rgba(18,30,30,.14)',
          background: 'var(--white)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: 794, height: 1123 }}>
            <DocumentPage doc={doc} cfg={renderedCfg} data={data} unlocked={currentDocUnlocked} />
          </div>
        </div>
      </section>
      <div ref={exportRef} className="cv-export-page">
        <DocumentPage doc={exportDoc} cfg={renderedCfg} data={data} unlocked={exportDocUnlocked} />
      </div>
      <ExportConfirmModal targetDoc={pendingDownload} data={data} unlocked={pendingDocUnlocked} exporting={exporting} onCancel={() => setPendingDownload(null)} onConfirm={confirmDownload} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Editor />);
