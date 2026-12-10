// 지원서 미리보기와 입력 패널.
// CV와 같은 스타일 설정을 사용해 두 문서의 시각 정체성을 맞춘다.

let AD = window.CV_DATA;
const DEFAULT_SALUTATION = 'Sehr geehrte Damen und Herren';
const DEFAULT_CLOSING = 'Mit freundlichen Grüßen';

function getApplicantOrt(data) {
  if (data.city && data.city.trim()) return data.city.trim();
  if (data.ort && data.ort.trim()) return data.ort.trim();
  const address = data.address || '';
  const match = address.match(/\b\d{5}\s+([^,]+)$/);
  return match ? match[1].trim() : '';
}

function formatGermanDate(date = new Date()) {
  const months = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  return `${date.getDate()}. ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function makeOrtDatum(data) {
  const ort = getApplicantOrt(data);
  const datum = formatGermanDate();
  return ort ? `${ort}, den ${datum}` : datum;
}

function makeBetreff(data) {
  const degree = data.programDegree || data.degree || '';
  const autoProgram = [degree, data.instrument ? `Hauptfach ${data.instrument}` : ''].filter(Boolean).join(' — ');
  const program = autoProgram || (data.programName && data.programName.trim());
  const semester = data.applicationSemester && data.applicationSemester.trim();
  if (program && semester) return `Bewerbung für den Studiengang ${program} — ${semester}`;
  if (program) return `Bewerbung für den Studiengang ${program}`;
  return 'Bewerbung um einen Studienplatz';
}

function Anschreiben({ cfg, data }) {
  if (data) AD = data;
  const t = window.TYPO ? window.TYPO[cfg.typo] : null;
  const palette = cfg.palette;
  const density = window.DENSITY ? window.DENSITY[cfg.density] : { sec: 18, pad: 64 };
  const fontHead = t ? t.head : 'serif';
  const fontBody = t ? t.body : 'serif';
  const fontSize = cfg.bodySize + 0.5;
  const lineH = cfg.density === 'compact' ? 1.55 : cfg.density === 'roomy' ? 1.85 : 1.7;
  const pad = density.pad;
  const letterStyle = cfg.letterStyle || 'underline';

  return (
    <div style={{
      width: 794, height: 1123, background: palette.bg, color: palette.ink,
      fontFamily: fontBody, fontSize, lineHeight: lineH,
      padding: `${pad + 8}px ${pad}px ${pad}px`, boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* 발신인 정보 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 32, alignItems: 'start', marginBottom: 36 }}>
        <div style={{ fontSize: fontSize - 1.5, color: palette.sub, lineHeight: 1.55 }}>
          <div style={{ fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink, fontSize: fontSize + 0.5, marginBottom: 2 }}>
            {AD.firstName} {AD.lastName}
          </div>
          <div>{AD.address}</div>
          <div>{AD.email}</div>
          <div>{AD.phone}</div>
        </div>
      </div>

      {/* 수신인 정보 */}
      <div style={{ marginBottom: 28, lineHeight: 1.55 }}>
        <div style={{ fontWeight: 600 }}>{AD.school}</div>
        {AD.schoolAddress && <div>{AD.schoolAddress}</div>}
      </div>

      {/* 날짜 */}
      <div style={{ textAlign: 'right', marginBottom: 28, color: palette.sub }}>{makeOrtDatum(AD)}</div>

      {/* 제목 — letterStyle별 4가지 형식 */}
      {letterStyle === 'filled' ? (
        <div style={{
          fontFamily: fontHead, fontWeight: t ? t.headWeight : 600,
          color: palette.bg || '#fff',
          fontSize: fontSize + 1.5, lineHeight: 1.35, marginBottom: 24,
          background: palette.accent, padding: '12px 14px', borderRadius: 3,
        }}>
          {makeBetreff(AD)}
        </div>
      ) : letterStyle === 'leftbar' ? (
        <div style={{
          fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink,
          fontSize: fontSize + 1.5, lineHeight: 1.35, marginBottom: 24,
          borderLeft: `4px solid ${palette.accent}`,
          padding: '8px 0 8px 14px',
        }}>
          {makeBetreff(AD)}
        </div>
      ) : letterStyle === 'double' ? (
        <div style={{
          fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink,
          fontSize: fontSize + 1.5, lineHeight: 1.35, marginBottom: 24,
          borderTop: `2px solid ${palette.accent}`, borderBottom: `2px solid ${palette.accent}`,
          padding: '12px 0',
        }}>
          {makeBetreff(AD)}
        </div>
      ) : (
        <div style={{
          fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink,
          fontSize: fontSize + 1.5, lineHeight: 1.35, marginBottom: 24,
          borderTop: `1px solid ${palette.ink}`, borderBottom: `1px solid ${palette.ink}`,
          padding: '10px 0',
        }}>
          {makeBetreff(AD)}
        </div>
      )}

      {/* 인사말 */}
      <div style={{ marginBottom: 14 }}>{DEFAULT_SALUTATION},</div>

      {/* 본문 단락 */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        {(AD.anschreibenAbsatz || []).map((p, i) => (
          <p key={i} style={{ margin: 0, textAlign: 'justify', textJustify: 'inter-word' }}>{p}</p>
        ))}
      </div>

      {/* 마무리 인사 — 맺음말과 이름 사이는 손서명(Unterschrift) 자리 */}
      <div style={{ marginTop: 36 }}>
        <div>{DEFAULT_CLOSING}</div>
        <div className="cv-sign-gap" aria-hidden="true">
          <span className="cv-sign-gap-hint">손서명 공간 · 출력 후 여기에 사인합니다</span>
        </div>
        <div style={{ fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink }}>
          {AD.firstName} {AD.lastName}
        </div>
      </div>
    </div>
  );
}

// ─── 지원서 입력 패널 ────────────────────────────────────────────
function APanel({ data, setData }) {
  const upd = (k, v) => setData(d => ({ ...d, [k]: v }));
  const updPara = (i, v) => setData(d => ({ ...d, anschreibenAbsatz: d.anschreibenAbsatz.map((p, j) => j === i ? v : p) }));
  const addPara = () => setData(d => ({ ...d, anschreibenAbsatz: [...(d.anschreibenAbsatz || []), ''] }));
  const removePara = (i) => setData(d => ({ ...d, anschreibenAbsatz: d.anschreibenAbsatz.filter((_, j) => j !== i) }));

  // cv-content.jsx의 공통 입력 컴포넌트를 재사용한다.
  const Section = window.__CSection;
  const Field   = window.__CField;
  const Input   = window.__CInput;
  const Select  = window.__CSelect;
  const Textarea = window.__CTextarea;
  const ListItem = window.__CListItem;
  const AddBtn  = window.__CAddBtn;
  const schools = window.CV_SCHOOLS || [];

  return (
    <div>
      <Section title="수신인" defaultOpen>
        <Field label="학교 선택"><Select value={data.school} onChange={v => {
          const school = schools.find(s => s.name === v);
          setData(d => ({ ...d, school: v, schoolAddress: school ? school.address : d.schoolAddress }));
        }}>
          {schools.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
        </Select></Field>
        <Field label="주소"><Input value={data.schoolAddress} onChange={v => upd('schoolAddress', v)} placeholder="Bundesallee 1-12, 10719 Berlin" /></Field>
      </Section>

      <Section title="인사 & 날짜" defaultOpen>
        <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--teal-mid)', background: 'rgba(43,74,74,.04)', border: '1px solid var(--border)', borderRadius: 10, padding: 12 }}>
          인사말은 <strong>{DEFAULT_SALUTATION}</strong>로 고정됩니다.<br />
          맺음말은 <strong>{DEFAULT_CLOSING}</strong>로 고정됩니다.<br />
          맺음말과 이름 사이 빈칸은 손서명(Unterschrift) 자리입니다. 출력·우편 제출 시 여기에 사인하세요. PDF·인쇄본에는 안내 문구가 나오지 않습니다.<br />
          날짜는 오늘 날짜로 자동 입력되고, 장소는 필수 정보의 Ort 값을 가져옵니다.
        </div>
      </Section>

      <Section title="제목" defaultOpen>
        <div style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--teal-mid)', background: 'rgba(43,74,74,.04)', border: '1px solid var(--border)', borderRadius: 10, padding: 12 }}>
          제목은 이력서의 지원 목표에 있는 공식 과정명, 주전공 / 악기, 학기 정보를 조합해 자동으로 입력됩니다.
          <div style={{ marginTop: 8, color: 'var(--teal-dark)', fontWeight: 600 }}>{makeBetreff(data)}</div>
        </div>
      </Section>

      <Section title="지원서 — 단락" defaultOpen>
        {(data.anschreibenAbsatz || []).map((p, i) => (
          <ListItem key={i} onRemove={() => removePara(i)}>
            <div style={{ fontSize: 10, color: '#888', marginBottom: 4, fontWeight: 600 }}>단락 {i + 1}</div>
            <Textarea value={p} onChange={v => updPara(i, v)} rows={5} />
          </ListItem>
        ))}
        <AddBtn label="단락 추가" onClick={addPara} />
      </Section>
    </div>
  );
}

window.Anschreiben = Anschreiben;
window.AnschreibenPanel = APanel;
window.__makeBetreff = makeBetreff;
