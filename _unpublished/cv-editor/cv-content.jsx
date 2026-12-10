// 내용 입력 패널 — cv.html의 정보 입력 섹션 구조를 따른다.
// CV_DATA와 같은 구조를 읽고 쓰며, 긴 입력을 위해 접이식 섹션으로 구성한다.

const { useState: useStateC } = React;

// ─── 입력 필드 기본 요소 ─────────────────────────────────────────────────
function CFieldLabel({ children, req }) {
  return (
    <label style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', color: 'var(--teal-mid)', display: 'block', marginBottom: 4 }}>
      {children}{req && <span style={{ color: '#b84040', marginLeft: 4 }}>*</span>}
    </label>
  );
}
function CInput({ value, onChange, placeholder, type = 'text', list }) {
  return (
    <input type={type} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} list={list}
      style={{
        width: '100%', boxSizing: 'border-box',
        padding: '8px 11px', fontSize: 12, fontFamily: 'inherit',
        border: '1.5px solid var(--border)', borderRadius: 8,
        background: 'var(--white)', color: 'var(--teal-dark)', outline: 'none',
      }} />
  );
}
function CDataList({ id, options }) {
  return (
    <datalist id={id}>
      {(options || []).map(option => <option key={option} value={option} />)}
    </datalist>
  );
}
function CSelect({ value, onChange, children }) {
  return (
    <select value={value || ''} onChange={e => onChange(e.target.value)}
      style={{
        width: '100%', boxSizing: 'border-box',
        appearance: 'none', WebkitAppearance: 'none',
        padding: '8px 36px 8px 11px', fontSize: 12, fontFamily: 'inherit',
        border: '1.5px solid var(--border)', borderRadius: 8,
        backgroundColor: 'var(--white)',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%232B4A4A' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
        backgroundSize: 14,
        color: 'var(--teal-dark)', outline: 'none',
      }}>
      {children}
    </select>
  );
}
function CTextarea({ value, onChange, placeholder, rows = 2 }) {
  return (
    <textarea value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
      style={{
        width: '100%', boxSizing: 'border-box', resize: 'vertical',
        padding: '8px 11px', fontSize: 12, fontFamily: 'inherit',
        border: '1.5px solid var(--border)', borderRadius: 8,
        background: 'var(--white)', color: 'var(--teal-dark)', outline: 'none', lineHeight: 1.45,
      }} />
  );
}
function CRow({ children, cols = 2 }) {
  return <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols},1fr)`, gap: 8, marginBottom: 8 }}>{children}</div>;
}
function CField({ label, req, children }) {
  return <div style={{ marginBottom: 8 }}><CFieldLabel req={req}>{label}</CFieldLabel>{children}</div>;
}

function CChoiceWithCustom({ value, onChange, options, placeholder }) {
  const inputRef = React.useRef(null);
  const [customOpen, setCustomOpen] = useStateC(false);
  const normalized = (options || []).map(option => typeof option === 'string'
    ? { value: option, label: option }
    : { value: option.value, label: option.label });
  const inList = normalized.some(option => option.value === (value || ''));
  const showCustom = customOpen || (!!value && !inList);
  React.useEffect(() => {
    if (showCustom && inputRef.current) inputRef.current.focus();
  }, [showCustom]);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <CSelect value={inList ? value : '__custom__'} onChange={v => {
        setCustomOpen(v === '__custom__');
        onChange(v === '__custom__' ? '' : v);
      }}>
        <option value="__custom__">직접 입력</option>
        {normalized.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </CSelect>
      {showCustom && (
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>직접 입력값</div>
          <input ref={inputRef} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
            style={{
              width: '100%', boxSizing: 'border-box',
              padding: '8px 11px', fontSize: 12, fontFamily: 'inherit',
              border: '1.5px solid var(--border)', borderRadius: 8,
              background: 'var(--white)', color: 'var(--teal-dark)', outline: 'none',
            }} />
        </div>
      )}
    </div>
  );
}

function makeBirthDate(data) {
  return [data.birthDay, data.birthMonth, data.birthYear].filter(Boolean).join('/');
}

function makeBorn(data) {
  const date = data.birthDate || '';
  const place = data.birthPlace || '';
  const nationality = data.nationality || '';
  if (place && nationality) return `${date}, ${place} (${nationality})`;
  if (place) return `${date}, ${place}`;
  if (nationality) return `${date} (${nationality})`;
  return date;
}

function makeAddress(data) {
  return [data.street, [data.postalCode, data.city].filter(Boolean).join(' ')].filter(Boolean).join(', ');
}

function makeProgramName(data) {
  const degree = data.programDegree || data.degree || '';
  const instrument = data.instrument || '';
  if (degree && instrument) return `${degree} — Hauptfach ${instrument}`;
  if (degree) return degree;
  if (instrument) return `Hauptfach ${instrument}`;
  return '';
}

function parseMonthYear(value) {
  const text = (value || '').trim();
  const match = text.match(/^(\d{1,2})\s*\/\s*(\d{4})$/);
  if (match) return { month: match[1].padStart(2, '0'), year: match[2] };
  if (/^\d{4}$/.test(text)) return { month: '', year: text };
  return { month: '', year: '' };
}

function formatMonthYear(month, year) {
  if (month && year) return `${month} / ${year}`;
  return year || month || '';
}

function CYearSelect({ value, onChange }) {
  const years = window.CV_ENTRY_YEARS || [];
  return (
    <CSelect value={value || ''} onChange={onChange}>
      <option value="">연도 선택</option>
      {years.map(year => <option key={year} value={year}>{year}</option>)}
    </CSelect>
  );
}

function CMonthYearSelect({ value, onChange, allowPresent = false }) {
  const months = window.CV_ENTRY_MONTHS || [];
  const years = window.CV_ENTRY_YEARS || [];
  const isPresent = value === 'heute';
  const parsed = parseMonthYear(value);
  const mode = isPresent ? 'present' : 'date';

  function changeDate(patch) {
    const next = { ...parsed, ...patch };
    onChange(formatMonthYear(next.month, next.year));
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: allowPresent ? '1fr 1fr 1fr' : '1fr 1fr', gap: 6 }}>
      {allowPresent && (
        <CSelect value={mode} onChange={v => {
          if (v === 'present') onChange('heute');
          else onChange(formatMonthYear(parsed.month || '01', parsed.year || String(new Date().getFullYear())));
        }}>
          <option value="date">월 / 연도</option>
          <option value="present">현재</option>
        </CSelect>
      )}
      {!isPresent && (
        <>
          <CSelect value={parsed.month} onChange={v => changeDate({ month: v })}>
            <option value="">월</option>
            {months.map(month => <option key={month} value={month}>{month}</option>)}
          </CSelect>
          <CSelect value={parsed.year} onChange={v => changeDate({ year: v })}>
            <option value="">연도</option>
            {years.map(year => <option key={year} value={year}>{year}</option>)}
          </CSelect>
        </>
      )}
    </div>
  );
}

function SectionIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  if (name === 'user') return (
    <svg {...common}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  );
  if (name === 'target') return (
    <svg {...common}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v4M22 12h-4M12 22v-4M2 12h4"/></svg>
  );
  if (name === 'graduation') return (
    <svg {...common}><path d="M22 12l-10 6L2 12l10-6 10 6z"/><path d="M12 6v6"/><path d="M6.5 12.5v5.5c0 .828.895 1.5 2 1.5h7c1.105 0 2-.672 2-1.5v-5.5"/></svg>
  );
  if (name === 'award') return (
    <svg {...common}><circle cx="12" cy="7" r="4"/><path d="M8 21l4-3 4 3"/><path d="M4 11l3 3 3-3"/><path d="M20 11l-3 3-3-3"/></svg>
  );
  if (name === 'music') return (
    <svg {...common}><path d="M9 18V5l12-2v13"/><path d="M9 9l12-2"/><circle cx="9" cy="18" r="3"/><circle cx="21" cy="16" r="3"/></svg>
  );
  if (name === 'mic') return (
    <svg {...common}><path d="M12 1v10"/><path d="M19 10.5a7 7 0 0 1-14 0"/><path d="M5 14.5v1a7 7 0 0 0 14 0v-1"/><path d="M8 21h8"/></svg>
  );
  if (name === 'globe') return (
    <svg {...common}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20"/><path d="M8 3a15 15 0 0 0 8 18"/></svg>
  );
  if (name === 'book') return (
    <svg {...common}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 7H20v13"/><path d="M4 4.5v15"/><path d="M12 7v10"/></svg>
  );
  return null;
}

function CSection({ id, title, badge, children, defaultOpen = false, icon }) {
  const [open, setOpen] = useStateC(() => {
    // id가 있으면 localStorage에서 이전 상태를 읽음
    if (id) {
      const saved = localStorage.getItem('cv_sec_' + id);
      if (saved === '1') return true;
      if (saved === '0') return false;
    }
    return defaultOpen;
  });

  function toggle() {
    setOpen(prev => {
      const next = !prev;
      if (id) localStorage.setItem('cv_sec_' + id, next ? '1' : '0');
      return next;
    });
  }

  return (
    <div style={{ borderTop: '1px solid var(--border)' }}>
      <button onClick={toggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: 10,
          padding: '14px 4px', background: 'transparent', border: 'none', cursor: 'pointer',
          fontFamily: 'inherit', fontSize: 13, fontWeight: 600, color: 'var(--teal-dark)', textAlign: 'left',
        }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flex: 1, color: 'var(--teal)' }}>
          {icon && <SectionIcon name={icon} />}
          <span style={{ color: 'inherit' }}>{title}</span>
        </span>
        {badge && <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--teal-mid)', background: 'rgba(219,204,232,.35)', padding: '2px 8px', borderRadius: 999 }}>{badge}</span>}
        <span style={{ color: 'var(--teal-mid)', fontSize: 18, lineHeight: 1, fontWeight: 300 }}>{open ? '−' : '+'}</span>
      </button>
      {open && <div style={{ padding: '4px 4px 18px' }}>{children}</div>}
    </div>
  );
}

// ─── 목록 편집 요소 ─────────────────────────────────────────────────────
function CListItem({ children, onRemove, onDuplicate, onMoveUp, onMoveDown, first, last }) {
  return (
    <div style={{ position: 'relative', padding: 12, paddingRight: 36, marginBottom: 8, background: 'rgba(43,74,74,.04)', border: '1px solid var(--border)', borderRadius: 10 }}>
      {(onDuplicate || onMoveUp || onMoveDown) && (
        <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
          {onMoveUp && <button onClick={onMoveUp} disabled={first} title="위로 이동" style={{ cursor: first ? 'not-allowed' : 'pointer', padding: '4px 7px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--white)', color: first ? 'var(--text-muted)' : 'var(--teal)', fontSize: 11, fontFamily: 'inherit' }}>↑</button>}
          {onMoveDown && <button onClick={onMoveDown} disabled={last} title="아래로 이동" style={{ cursor: last ? 'not-allowed' : 'pointer', padding: '4px 7px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--white)', color: last ? 'var(--text-muted)' : 'var(--teal)', fontSize: 11, fontFamily: 'inherit' }}>↓</button>}
          {onDuplicate && <button onClick={onDuplicate} title="항목 복제" style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 7, border: '1px solid var(--border)', background: 'var(--white)', color: 'var(--teal)', fontSize: 11, fontFamily: 'inherit', fontWeight: 700 }}>복제</button>}
        </div>
      )}
      {children}
      <button onClick={onRemove} title="항목 삭제"
        style={{ position: 'absolute', top: 8, right: 8, width: 22, height: 22, border: 'none', borderRadius: 6, background: 'transparent', color: '#b84040', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>×</button>
    </div>
  );
}
function CAddBtn({ onClick, label }) {
  return (
    <button onClick={onClick}
      style={{
        width: '100%', padding: '10px 12px', borderRadius: 10,
        border: '1.5px dashed rgba(43,74,74,.32)', background: 'transparent',
        cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, color: 'var(--teal)', fontWeight: 600,
      }}>+ {label}</button>
  );
}

function CEmptyHint({ children }) {
  return (
    <div style={{
      padding: '11px 12px', marginBottom: 8, borderRadius: 10,
      border: '1px dashed rgba(43,74,74,.22)', background: 'rgba(43,74,74,.035)',
      color: 'var(--teal-mid)', fontSize: 11.5, lineHeight: 1.5,
    }}>
      {children}
    </div>
  );
}

// ─── 사진 업로드 ────────────────────────────────────────────────────────
function PhotoUpload({ data, setData }) {
  const fileRef = React.useRef(null);
  function onPick(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => setData(d => ({ ...d, photo: ev.target.result, photoZoom: 1, photoOffsetX: 50, photoOffsetY: 35 }));
    reader.readAsDataURL(f);
    e.target.value = '';
  }
  function clear() { setData(d => ({ ...d, photo: null })); }

  const ox = data.photoOffsetX != null ? data.photoOffsetX : 50;
  const oy = data.photoOffsetY != null ? data.photoOffsetY : 35;
  const zoom = data.photoZoom || 1;
  const previewSize = 96;

  return (
    <div style={{ marginBottom: 14 }}>
      <CFieldLabel>증명사진</CFieldLabel>
      <div style={{ display: 'grid', gridTemplateColumns: `${previewSize}px 1fr`, gap: 12, alignItems: 'start' }}>
        {/* 사진 미리보기 */}
        <div onClick={() => fileRef.current && fileRef.current.click()}
          style={{
            width: previewSize, height: previewSize * 1.25, borderRadius: 8,
            border: '1.5px dashed rgba(43,74,74,.32)', overflow: 'hidden',
            cursor: 'pointer', background: 'rgba(43,74,74,.04)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
          }}>
          {data.photo ? (
            <img src={data.photo} alt="" draggable="false"
              style={{
                width: '100%', height: '100%', objectFit: 'cover',
                objectPosition: `${ox}% ${oy}%`,
                transform: `scale(${zoom})`,
                transformOrigin: `${ox}% ${oy}%`,
              }} />
          ) : (
            <div style={{ textAlign: 'center', fontSize: 10, color: 'var(--text-muted)', padding: 8, lineHeight: 1.4 }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>＋</div>
              클릭하여<br />업로드
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input ref={fileRef} type="file" accept="image/*" onChange={onPick} style={{ display: 'none' }} />
          <div style={{ display: 'flex', gap: 6 }}>
            <button onClick={() => fileRef.current && fileRef.current.click()}
              style={{ flex: 1, padding: '7px 10px', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--white)', color: 'var(--teal)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 11, fontWeight: 600 }}>
              {data.photo ? '사진 바꾸기' : '사진 선택'}
            </button>
            {data.photo && (
              <button onClick={clear}
                style={{ padding: '7px 10px', borderRadius: 8, border: '1.5px solid var(--border)', background: 'var(--white)', cursor: 'pointer', fontFamily: 'inherit', fontSize: 11, color: '#b84040' }}>×</button>
            )}
          </div>

          {data.photo && (
            <>
              <PSlider label={`확대 · ${zoom.toFixed(2)}×`} min={1} max={3} step={0.05} value={zoom}
                onChange={v => setData(d => ({ ...d, photoZoom: v }))} />
              <PSlider label={`가로 — ${Math.round(ox)}%`} min={0} max={100} step={1} value={ox}
                onChange={v => setData(d => ({ ...d, photoOffsetX: v }))} />
              <PSlider label={`세로 — ${Math.round(oy)}%`} min={0} max={100} step={1} value={oy}
                onChange={v => setData(d => ({ ...d, photoOffsetY: v }))} />
            </>
          )}
          <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>
            JPG / PNG · 권장 600 × 750 px (4:5)
          </div>
        </div>
      </div>
    </div>
  );
}
function PSlider({ label, min, max, step, value, onChange }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 10, color: 'var(--teal-mid)', fontWeight: 600, letterSpacing: '.04em' }}>
      <span style={{ fontSize: 9 }}>{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))}
        style={{ accentColor: 'var(--teal)', width: '100%' }} />
    </label>
  );
}

// ─── 내용 입력 패널 ───────────────────────────────────────────────────────
function ContentPanel({ data, setData, scope = 'all' }) {
  const upd = (k, v) => setData(d => ({ ...d, [k]: v }));
  const updProgram = (patch) => setData(d => {
    const next = { ...d, ...patch };
    return { ...next, programName: makeProgramName(next) };
  });
  const updBirth = (patch) => setData(d => {
    const next = { ...d, ...patch };
    next.birthDate = makeBirthDate(next);
    return { ...next, born: makeBorn(next) };
  });
  const updAddress = (patch) => setData(d => {
    const next = { ...d, ...patch };
    return { ...next, address: makeAddress(next), ort: next.city || '' };
  });
  const updList = (k, fn) => setData(d => ({ ...d, [k]: fn(d[k]) }));
  const updItem = (k, i, patch) => updList(k, list => list.map((it, j) => j === i ? { ...it, ...patch } : it));
  const removeItem = (k, i) => updList(k, list => list.filter((_, j) => j !== i));
  const addItem = (k, blank) => updList(k, list => [...list, blank]);
  const duplicateItem = (k, i) => updList(k, list => [...list.slice(0, i + 1), { ...list[i] }, ...list.slice(i + 1)]);
  const moveItem = (k, i, dir) => updList(k, list => {
    const nextIndex = i + dir;
    if (nextIndex < 0 || nextIndex >= list.length) return list;
    const next = [...list];
    [next[i], next[nextIndex]] = [next[nextIndex], next[i]];
    return next;
  });
  const semesters = window.CV_SEMESTERS || [];
  const programs = window.CV_PROGRAMS || [];
  const programOptions = programs.map(program => ({ value: program, label: program }));
  const instrumentOptions = (window.CV_INSTRUMENTS || []).map(item => ({
    value: item.de,
    label: `${item.ko} / ${item.de}`,
  }));
  const degrees = window.CV_DEGREES || [];
  const languages = window.CV_LANGUAGES || [];
  const languageLevels = window.CV_LANGUAGE_LEVELS || [];
  const nationalities = window.CV_NATIONALITIES || [];
  const awardResults = window.CV_AWARD_RESULTS || [];
  const educationTypes = window.CV_EDUCATION_TYPES || [];
  const performanceTypes = window.CV_PERFORMANCE_TYPES || [];
  const repertoireEras = window.CV_REPERTOIRE_ERAS || [];
  const competitionScopes = window.CV_COMPETITION_SCOPES || [];
  const birthDays = window.CV_BIRTH_DAYS || [];
  const birthMonths = window.CV_BIRTH_MONTHS || [];
  const birthYears = window.CV_BIRTH_YEARS || [];

  const showCommon = scope === 'all' || scope === 'common';
  const showCv = scope === 'all' || scope === 'cv';

  // 섹션별 완료 뱃지 계산 (cv-editor.jsx가 먼저 실행된 뒤 렌더될 때 사용 가능)
  function sectionBadge(sectionId) {
    const fn = window.requiredItems;
    if (!fn) return '필수';
    const items = fn(data).filter(r => r.section === sectionId);
    const done  = items.filter(r => r.done).length;
    return `${done}/${items.length}${done === items.length ? ' ✓' : ''}`;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {showCommon && <CSection id="personal" icon="user" title="인적 사항" badge={sectionBadge('인적사항')} defaultOpen>
        <PhotoUpload data={data} setData={setData} />
        <CRow>
          <CField label="이름 (Vorname)" req><CInput value={data.firstName} onChange={v => upd('firstName', v)} placeholder="예: Ji Eun" /></CField>
          <CField label="성 (Nachname)" req><CInput value={data.lastName} onChange={v => upd('lastName', v)} placeholder="예: Kim" /></CField>
        </CRow>
        <CField label="생년월일" req>
          <CRow cols={3}>
            <CSelect value={data.birthDay} onChange={v => updBirth({ birthDay: v })}>
              <option value="">일</option>
              {birthDays.map(day => <option key={day} value={day}>{day}</option>)}
            </CSelect>
            <CSelect value={data.birthMonth} onChange={v => updBirth({ birthMonth: v })}>
              <option value="">월</option>
              {birthMonths.map(month => <option key={month} value={month}>{month}</option>)}
            </CSelect>
            <CSelect value={data.birthYear} onChange={v => updBirth({ birthYear: v })}>
              <option value="">년</option>
              {birthYears.map(year => <option key={year} value={year}>{year}</option>)}
            </CSelect>
          </CRow>
          <div style={{ marginTop: 4, fontSize: 12, letterSpacing: 0, color: '#5c5c5c' }}>
            {data.birthDay && data.birthMonth && data.birthYear
              ? `서류 표기 ${data.birthDay}.${data.birthMonth}.${data.birthYear}`
              : '생년월일을 선택하면 서류에 표시됩니다'}
          </div>
        </CField>
        <CRow>
          <CField label="출생지" req><CInput value={data.birthPlace} onChange={v => updBirth({ birthPlace: v })} placeholder="Seoul" /></CField>
          <CField label="국적" req><CChoiceWithCustom value={data.nationality} onChange={v => updBirth({ nationality: v })} options={nationalities} placeholder="" /></CField>
        </CRow>
        <CField label="거리" req><CInput value={data.street} onChange={v => updAddress({ street: v })} placeholder="Beethovenstraße 14" /></CField>
        <CRow>
          <CField label="우편번호" req><CInput value={data.postalCode} onChange={v => updAddress({ postalCode: v })} placeholder="10117" /></CField>
          <CField label="도시 (Ort)" req><CInput value={data.city} onChange={v => updAddress({ city: v })} placeholder="Berlin" /></CField>
        </CRow>
        <CRow>
          <CField label="이메일" req><CInput value={data.email} onChange={v => upd('email', v)} placeholder="예: jieun@mail.de" type="email" /></CField>
          <CField label="전화번호" req><CInput value={data.phone} onChange={v => upd('phone', v)} placeholder="+49 151 …" /></CField>
        </CRow>
      </CSection>}

      {showCommon && <CSection id="target" icon="target" title="지원 목표 (지원서)" badge={sectionBadge('지원목표')} defaultOpen>
        <CField label="지원 학교" req><CSelect value={data.school} onChange={v => {
          const school = (window.CV_SCHOOLS || []).find(s => s.name === v);
          setData(d => ({ ...d, school: v, schoolAddress: school ? school.address : d.schoolAddress }));
        }}>
          {(window.CV_SCHOOLS || []).map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
        </CSelect></CField>
        {data.schoolAddress && (
          <div style={{ margin: '-2px 0 10px', padding: '8px 10px', borderRadius: 8, background: 'rgba(43,74,74,.05)', color: 'var(--teal-mid)', fontSize: 11, lineHeight: 1.45 }}>
            자동 입력 주소: {data.schoolAddress}
          </div>
        )}
        <CRow>
          <CField label="지원 학기" req><CSelect value={data.applicationSemester} onChange={v => upd('applicationSemester', v)}>
            {semesters.map(s => <option key={s} value={s}>{s}</option>)}
          </CSelect></CField>
          <CField label="지원 학위" req>
            <CChoiceWithCustom value={data.degree} onChange={v => updProgram({ degree: v, programDegree: v })} options={degrees} placeholder="" />
          </CField>
        </CRow>
        <CRow>
          <CField label="지원 전공 / 악기" req>
            <CChoiceWithCustom value={data.instrument} onChange={v => updProgram({ instrument: v })} options={instrumentOptions} placeholder="" />
          </CField>
          <CField label="공식 학위명" req><CChoiceWithCustom value={data.programDegree || data.degree} onChange={v => updProgram({ programDegree: v, degree: v })} options={programOptions} placeholder="" /></CField>
        </CRow>
      </CSection>}

      {showCv && <CSection id="education" icon="graduation" title="학력" badge={`${data.ausbildung.length}`} defaultOpen>
        {!data.ausbildung.length && <CEmptyHint>학력은 최근 항목부터 입력하면 독일식 이력서 흐름에 잘 맞습니다.</CEmptyHint>}
        {data.ausbildung.map((e, i) => (
          <CListItem key={i} onRemove={() => removeItem('ausbildung', i)} onDuplicate={() => duplicateItem('ausbildung', i)} onMoveUp={() => moveItem('ausbildung', i, -1)} onMoveDown={() => moveItem('ausbildung', i, 1)} first={i === 0} last={i === data.ausbildung.length - 1}>
            <CRow>
              <CField label="시작"><CMonthYearSelect value={e.from} onChange={v => updItem('ausbildung', i, { from: v })} /></CField>
              <CField label="종료"><CMonthYearSelect value={e.to} onChange={v => updItem('ausbildung', i, { to: v })} allowPresent /></CField>
            </CRow>
            <CField label="기관 유형"><CChoiceWithCustom value={e.type || ''} onChange={v => updItem('ausbildung', i, { type: v })} options={educationTypes} placeholder="" /></CField>
            <CField label="과정명"><CInput value={e.title} onChange={v => updItem('ausbildung', i, { title: v })} placeholder="Vorbereitungsklasse Klavier" /></CField>
            <CField label="기관"><CInput value={e.where} onChange={v => updItem('ausbildung', i, { where: v })} placeholder="UdK Berlin" /></CField>
            <CField label="비고"><CInput value={e.with} onChange={v => updItem('ausbildung', i, { with: v })} placeholder="bei Prof. ..." /></CField>
          </CListItem>
        ))}
        <CAddBtn label="학력 추가" onClick={() => addItem('ausbildung', { from: '', to: '', type: '', title: '', where: '', with: '' })} />
      </CSection>}

      {showCv && <CSection id="awards" icon="award" title="수상 경력" badge={`${data.wettbewerbe.length}`}>
        {!data.wettbewerbe.length && <CEmptyHint>수상 경력이 없다면 비워두어도 됩니다. 필수 항목은 아닙니다.</CEmptyHint>}
        {data.wettbewerbe.map((e, i) => (
          <CListItem key={i} onRemove={() => removeItem('wettbewerbe', i)} onDuplicate={() => duplicateItem('wettbewerbe', i)} onMoveUp={() => moveItem('wettbewerbe', i, -1)} onMoveDown={() => moveItem('wettbewerbe', i, 1)} first={i === 0} last={i === data.wettbewerbe.length - 1}>
            <CRow cols={3}>
              <CField label="연도"><CYearSelect value={e.year} onChange={v => updItem('wettbewerbe', i, { year: v })} /></CField>
              <div style={{ gridColumn: 'span 2' }}>
                <CField label="수상 내역"><CChoiceWithCustom value={e.title} onChange={v => updItem('wettbewerbe', i, { title: v })} options={awardResults} placeholder="" /></CField>
              </div>
            </CRow>
            <CField label="대회 범위"><CChoiceWithCustom value={e.scope || ''} onChange={v => updItem('wettbewerbe', i, { scope: v })} options={competitionScopes} placeholder="" /></CField>
            <CField label="대회명"><CInput value={e.body} onChange={v => updItem('wettbewerbe', i, { body: v })} placeholder="Chopin-Wettbewerb für junge Pianisten" /></CField>
          </CListItem>
        ))}
        <CAddBtn label="수상 경력 추가" onClick={() => addItem('wettbewerbe', { year: '', scope: '', title: '', body: '' })} />
      </CSection>}

      {showCv && <CSection id="performance" icon="music" title="연주 경력" badge={`${data.buehne.length}`}>
        {!data.buehne.length && <CEmptyHint>독주, 협연, 실내악, 반주 등 지원 전공과 관련 있는 연주만 골라 넣어도 충분합니다.</CEmptyHint>}
        {data.buehne.map((e, i) => (
          <CListItem key={i} onRemove={() => removeItem('buehne', i)} onDuplicate={() => duplicateItem('buehne', i)} onMoveUp={() => moveItem('buehne', i, -1)} onMoveDown={() => moveItem('buehne', i, 1)} first={i === 0} last={i === data.buehne.length - 1}>
            <CField label="날짜"><CMonthYearSelect value={e.date} onChange={v => updItem('buehne', i, { date: v })} /></CField>
            <CField label="연주 유형"><CChoiceWithCustom value={e.type || ''} onChange={v => updItem('buehne', i, { type: v })} options={performanceTypes} placeholder="" /></CField>
            <CField label="내용"><CTextarea value={e.body} onChange={v => updItem('buehne', i, { body: v })} placeholder="Solo-Recital — Konzerthaus Berlin" /></CField>
          </CListItem>
        ))}
        <CAddBtn label="연주 경력 추가" onClick={() => addItem('buehne', { date: '', type: '', body: '' })} />
      </CSection>}

      {showCv && <CSection id="masterclass" icon="mic" title="마스터클래스" badge={`${data.meisterkurse.length}`}>
        {!data.meisterkurse.length && <CEmptyHint>마스터클래스가 없다면 비워두어도 됩니다. 주요 레슨이나 아카데미만 추가하세요.</CEmptyHint>}
        {data.meisterkurse.map((e, i) => (
          <CListItem key={i} onRemove={() => removeItem('meisterkurse', i)} onDuplicate={() => duplicateItem('meisterkurse', i)} onMoveUp={() => moveItem('meisterkurse', i, -1)} onMoveDown={() => moveItem('meisterkurse', i, 1)} first={i === 0} last={i === data.meisterkurse.length - 1}>
            <CField label="연도"><CYearSelect value={e.year} onChange={v => updItem('meisterkurse', i, { year: v })} /></CField>
            <CField label="내용"><CTextarea value={e.body} onChange={v => updItem('meisterkurse', i, { body: v })} placeholder="Sommerakademie Mozarteum (Prof. ...)" /></CField>
          </CListItem>
        ))}
        <CAddBtn label="마스터클래스 추가" onClick={() => addItem('meisterkurse', { year: '', body: '' })} />
      </CSection>}

      {showCv && <CSection id="languages" icon="globe" title="언어 능력" badge={`${data.sprachen.length}`}>
        {!data.sprachen.length && <CEmptyHint>독일어, 영어, 한국어처럼 실제 증명하거나 설명 가능한 언어만 적으면 됩니다.</CEmptyHint>}
        {data.sprachen.map((s, i) => (
          <CListItem key={i} onRemove={() => removeItem('sprachen', i)} onDuplicate={() => duplicateItem('sprachen', i)} onMoveUp={() => moveItem('sprachen', i, -1)} onMoveDown={() => moveItem('sprachen', i, 1)} first={i === 0} last={i === data.sprachen.length - 1}>
            <CRow>
              <CField label="언어"><CChoiceWithCustom value={s.name} onChange={v => updItem('sprachen', i, { name: v })} options={languages} placeholder="" /></CField>
              <CField label="수준"><CChoiceWithCustom value={s.level} onChange={v => updItem('sprachen', i, { level: v })} options={languageLevels} placeholder="" /></CField>
            </CRow>
          </CListItem>
        ))}
        <CAddBtn label="언어 추가" onClick={() => addItem('sprachen', { name: '', level: '' })} />
      </CSection>}

      {showCv && <CSection id="repertoire" icon="book" title="레퍼토리 (선택)" badge={`${data.repertoire.length}`}>
        {!data.repertoire.length && <CEmptyHint>레퍼토리는 학교가 요구하거나 오디션 프로그램과 연결될 때만 작성해도 됩니다.</CEmptyHint>}
        {data.repertoire.map((r, i) => (
          <CListItem key={i} onRemove={() => removeItem('repertoire', i)} onDuplicate={() => duplicateItem('repertoire', i)} onMoveUp={() => moveItem('repertoire', i, -1)} onMoveDown={() => moveItem('repertoire', i, 1)} first={i === 0} last={i === data.repertoire.length - 1}>
            <CField label="시대"><CChoiceWithCustom value={r.era || ''} onChange={v => updList('repertoire', list => list.map((x, j) => j === i ? { ...x, era: v } : x))} options={repertoireEras} placeholder="" /></CField>
            <CRow>
              <CField label="작곡가"><CInput value={r.composer || ''} onChange={v => updList('repertoire', list => list.map((x, j) => j === i ? { ...x, composer: v } : x))} placeholder="J. S. Bach" /></CField>
              <CField label="곡이름"><CInput value={r.title || ''} onChange={v => updList('repertoire', list => list.map((x, j) => j === i ? { ...x, title: v } : x))} placeholder="작품명, 조성" /></CField>
            </CRow>
          </CListItem>
        ))}
        <CAddBtn label="곡목 추가" onClick={() => updList('repertoire', list => [...list, { era: '', composer: '', title: '' }])} />
      </CSection>}
    </div>
  );
}

window.ContentPanel = ContentPanel;
window.__CSection = CSection;
window.__CField = CField;
window.__CRow = CRow;
window.__CInput = CInput;
window.__CDataList = CDataList;
window.__CSelect = CSelect;
window.__CTextarea = CTextarea;
window.__CListItem = CListItem;
window.__CAddBtn = CAddBtn;
