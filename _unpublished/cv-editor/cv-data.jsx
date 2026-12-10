// 한국 음대생 예시 데이터.
// 같은 데이터가 모든 템플릿에 들어가므로 템플릿 차이만 비교할 수 있다.

// 지원서 수신인 선택용 학교 목록.
// 주소는 지원서 자동 입력에만 쓰이며 universities.json 원본 데이터는 건드리지 않는다.
const CV_SCHOOLS = [
  { name: 'Hochschule für Musik Hanns Eisler Berlin', address: 'Charlottenstraße 55, 10117 Berlin' },
  { name: 'Hochschule für Musik und Theater Hamburg', address: 'Harvestehuder Weg 12, 20148 Hamburg' },
  { name: 'Universität der Künste Berlin', address: 'Bundesallee 1-12, 10719 Berlin' },
  { name: 'Hochschule für Künste Bremen', address: 'Dechanatstraße 13-15, 28195 Bremen' },
  { name: 'Hochschule für Musik Detmold', address: 'Neustadt 22, 32756 Detmold' },
  { name: 'Hochschule für Musik Carl Maria von Weber Dresden', address: 'Wettiner Platz 13, 01067 Dresden' },
  { name: 'Robert Schumann Hochschule Düsseldorf', address: 'Fischerstraße 110, 40476 Düsseldorf' },
  { name: 'Folkwang Universität der Künste', address: 'Klemensborn 39, 45239 Essen' },
  { name: 'Hochschule für Musik und Darstellende Kunst Frankfurt am Main', address: 'Eschersheimer Landstraße 29-39, 60322 Frankfurt am Main' },
  { name: 'Hochschule für Musik Freiburg', address: 'Mendelssohn-Bartholdy-Platz 1, 79102 Freiburg im Breisgau' },
  { name: 'Hochschule für Musik, Theater und Medien Hannover', address: 'Neues Haus 1, 30175 Hannover' },
  { name: 'Hochschule für Musik Karlsruhe', address: 'Am Schloss Gottesaue 7, 76131 Karlsruhe' },
  { name: 'Hochschule für Musik und Tanz Köln', address: 'Unter Krahnenbäumen 87, 50668 Köln' },
  { name: 'Hochschule für Musik und Theater Felix Mendelssohn Bartholdy Leipzig', address: 'Grassistraße 8, 04107 Leipzig' },
  { name: 'Musikhochschule Lübeck', address: 'Große Petersgrube 21, 23552 Lübeck' },
  { name: 'Staatliche Hochschule für Musik und Darstellende Kunst Mannheim', address: 'N 7, 18, 68161 Mannheim' },
  { name: 'Hochschule für Musik und Theater München', address: 'Arcisstraße 12, 80333 München' },
  { name: 'Hochschule für Musik Nürnberg', address: 'Veilhofstraße 34, 90489 Nürnberg' },
  { name: 'Hochschule für Musik und Theater Rostock', address: 'Beim St.-Katharinenstift 8, 18055 Rostock' },
  { name: 'Hochschule für Musik Saar', address: 'Bismarckstraße 1, 66111 Saarbrücken' },
  { name: 'Staatliche Hochschule für Musik und Darstellende Kunst Stuttgart', address: 'Urbanstraße 25, 70182 Stuttgart' },
  { name: 'Staatliche Hochschule für Musik Trossingen', address: 'Schultheiß-Koch-Platz 3, 78647 Trossingen' },
  { name: 'Hochschule für Musik Franz Liszt Weimar', address: 'Platz der Demokratie 2/3, 99423 Weimar' },
  { name: 'Hochschule für Musik Würzburg', address: 'Hofstallstraße 6-8, 97070 Würzburg' },
];

const CV_SEMESTERS = [
  'Wintersemester 2026 / 27',
  'Sommersemester 2027',
  'Wintersemester 2027 / 28',
  'Sommersemester 2028',
];

const CV_PROGRAMS = [
  'Bachelor',
  'Bachelor of Music',
  'Master',
  'Master of Music',
  'Master of Arts',
  'Master of Education',
  'Konzertexamen',
  'Promotion',
];

const CV_BIRTH_DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const CV_BIRTH_MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const CV_BIRTH_YEARS = Array.from({ length: 45 }, (_, i) => String(1990 + i));
const CV_ENTRY_MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const CV_ENTRY_YEARS = Array.from({ length: 46 }, (_, i) => String(1990 + i));

const CV_DEGREES = [
  'Bachelor',
  'Bachelor of Music',
  'Konzertexamen',
  'Master',
  'Master of Arts',
  'Master of Education',
  'Master of Music',
  'Promotion',
];

const CV_INSTRUMENTS = [
  { ko: '교회음악', de: 'Kirchenmusik' },
  { ko: '기타', de: 'Gitarre' },
  { ko: '기타·일렉트릭베이스', de: 'Gitarre / E-Bass' },
  { ko: '드라마투르기', de: 'Dramaturgie' },
  { ko: '류트', de: 'Laute' },
  { ko: '리코더', de: 'Blockflöte' },
  { ko: '리트반주(피아니스트)', de: 'Liedgestaltung / Liedbegleitung' },
  { ko: '바로크 바이올린', de: 'Barockvioline' },
  { ko: '바로크 오보에', de: 'Barockoboe' },
  { ko: '바로크 첼로', de: 'Barockvioloncello' },
  { ko: '바순', de: 'Fagott' },
  { ko: '바이올린', de: 'Violine' },
  { ko: '비올라', de: 'Viola' },
  { ko: '비올라 다 감바', de: 'Viola da Gamba' },
  { ko: '색소폰', de: 'Saxophon' },
  { ko: '성악', de: 'Gesang' },
  { ko: '성악(재즈·팝)', de: 'Gesang Jazz / Pop' },
  { ko: '실내악', de: 'Kammermusik' },
  { ko: '아코디언', de: 'Akkordeon' },
  { ko: '역사적 건반악기', de: 'Historische Tasteninstrumente' },
  { ko: '오르간', de: 'Orgel' },
  { ko: '오보에', de: 'Oboe' },
  { ko: '오케스트라지휘', de: 'Orchesterdirigieren' },
  { ko: '오페라성악', de: 'Operngesang' },
  { ko: '음악교육', de: 'Musikpädagogik' },
  { ko: '음악극연출', de: 'Musiktheaterregie' },
  { ko: '음악이론', de: 'Musiktheorie' },
  { ko: '작곡', de: 'Komposition' },
  { ko: '재즈', de: 'Jazz' },
  { ko: '재즈/록/팝', de: 'Jazz / Rock / Pop' },
  { ko: '전자음악', de: 'Elektronische Musik' },
  { ko: '첼로', de: 'Violoncello' },
  { ko: '쳄발로', de: 'Cembalo' },
  { ko: '쳄발로(고악기)', de: 'Cembalo / Alte Musik' },
  { ko: '코레페티션', de: 'Korrepetition' },
  { ko: '콘트라바스', de: 'Kontrabass' },
  { ko: '클라리넷', de: 'Klarinette' },
  { ko: '타악기', de: 'Schlagzeug' },
  { ko: '튜바', de: 'Tuba' },
  { ko: '트라베르소(바로크 플루트)', de: 'Traversflöte' },
  { ko: '트럼펫', de: 'Trompete' },
  { ko: '트롬본', de: 'Posaune' },
  { ko: '플루트', de: 'Flöte' },
  { ko: '피아노', de: 'Klavier' },
  { ko: '하프', de: 'Harfe' },
  { ko: '합창지휘', de: 'Chorleitung' },
  { ko: '호른', de: 'Horn' },
  { ko: '화성법·대위법', de: 'Tonsatz' },
];

const CV_LANGUAGES = [
  'Koreanisch',
  'Deutsch',
  'Englisch',
  'Französisch',
  'Italienisch',
  'Spanisch',
  'Japanisch',
  'Chinesisch',
];

const CV_LANGUAGE_LEVELS = [
  { value: 'Muttersprache', label: 'Muttersprache / 모국어' },
  { value: 'Fließend', label: 'Fließend / 유창함' },
  { value: 'Verhandlungssicher', label: 'Verhandlungssicher / 전문적 유창함' },
  { value: 'Fortgeschritten', label: 'Fortgeschritten / 고급' },
  { value: 'Mittelstufe', label: 'Mittelstufe / 중급' },
  { value: 'Grundkenntnisse', label: 'Grundkenntnisse / 기초' },
  { value: 'A1', label: 'A1 / 입문' },
  { value: 'A2', label: 'A2 / 초급' },
  { value: 'B1', label: 'B1 / 중급' },
  { value: 'B2', label: 'B2 / 중상급' },
  { value: 'C1', label: 'C1 / 고급' },
  { value: 'C2', label: 'C2 / 원어민급' },
  { value: 'B2 — TestDaF Stufe 4', label: 'B2 — TestDaF Stufe 4 / TestDaF 4' },
  { value: 'C1 — DSH-2', label: 'C1 — DSH-2 / DSH-2' },
];

const CV_NATIONALITIES = [
  { value: 'Republik Korea', label: 'Republik Korea / 대한민국' },
  { value: 'Deutschland', label: 'Deutschland / 독일' },
  { value: 'Japan', label: 'Japan / 일본' },
  { value: 'China', label: 'China / 중국' },
  { value: 'Taiwan', label: 'Taiwan / 대만' },
  { value: 'Hongkong', label: 'Hongkong / 홍콩' },
  { value: 'USA', label: 'USA / 미국' },
  { value: 'Kanada', label: 'Kanada / 캐나다' },
  { value: 'Frankreich', label: 'Frankreich / 프랑스' },
  { value: 'Italien', label: 'Italien / 이탈리아' },
  { value: 'Spanien', label: 'Spanien / 스페인' },
  { value: 'Österreich', label: 'Österreich / 오스트리아' },
  { value: 'Schweiz', label: 'Schweiz / 스위스' },
];

const CV_AWARD_RESULTS = [
  '1. Preis',
  '2. Preis',
  '3. Preis',
  'Finalistin',
  'Sonderpreis',
  'Förderpreis',
  'Stipendium',
  'Auszeichnung',
  'Teilnahme',
];

const CV_EDUCATION_TYPES = [
  'Vorbereitungsklasse / 예비반',
  'Musikgymnasium / 예술고등학교',
  'Universität / 대학교',
  'Privatunterricht / 개인 레슨',
  'Akademie / 아카데미',
  'Meisterkurs / 마스터클래스',
];

const CV_PERFORMANCE_TYPES = [
  'Solo-Recital / 독주회',
  'Konzert mit Orchester / 협연',
  'Kammermusik / 실내악',
  'Liederabend / 성악 반주',
  'Orchester / 오케스트라',
  'Festival / 페스티벌',
];

const CV_REPERTOIRE_ERAS = [
  'Barock / 바로크',
  'Klassik / 고전',
  'Romantik / 낭만',
  'Impressionismus / 인상주의',
  'Moderne / 현대',
  'Zeitgenössisch / 동시대',
];

const CV_COMPETITION_SCOPES = [
  'International / 국제',
  'National / 전국',
  'Regional / 지역',
  'Hochschule / 교내',
  'Stipendium / 장학',
];

const CV_DATA = {
  firstName: 'Jimin',
  lastName: 'Kim',
  instrument: 'Klavier',
  birthDay: '03',
  birthMonth: '05',
  birthYear: '2003',
  birthDate: '03/05/2003',
  birthPlace: 'Seoul',
  nationality: 'Republik Korea',
  born: '03/05/03, Seoul (Republik Korea)',
  street: 'Beethovenstraße 14',
  postalCode: '10117',
  city: 'Berlin',
  address: 'Beethovenstraße 14, 10117 Berlin',
  ort: 'Berlin',
  email: 'jimin.kim@protonmail.com',
  phone: '+49 151 2345 6789',

  ausbildung: [
    {
      from: '09 / 2024',
      to: 'heute',
      type: 'Vorbereitungsklasse / 예비반',
      title: 'Vorbereitungsklasse Klavier',
      where: 'Universität der Künste Berlin',
      with: 'bei Prof. Dr. M. Hartmann',
    },
    {
      from: '03 / 2021',
      to: '02 / 2024',
      type: 'Musikgymnasium / 예술고등학교',
      title: 'Seoul Arts High School — Klavier',
      where: 'Seoul, Republik Korea',
      with: 'Hauptfach Klavier, Nebenfach Komposition',
    },
    {
      from: '03 / 2018',
      to: '02 / 2021',
      type: 'Musikgymnasium / 예술고등학교',
      title: 'Yewon Middle School',
      where: 'Seoul, Republik Korea',
      with: 'Klavier — bei Prof. Soo-Yeon Lee',
    },
  ],

  wettbewerbe: [
    { year: '2025', scope: 'International / 국제', title: '2. Preis', body: 'Internationaler Klavierwettbewerb Ettlingen, Kategorie B' },
    { year: '2024', scope: 'International / 국제', title: '1. Preis', body: 'Chopin-Wettbewerb für junge Pianisten, Hannover' },
    { year: '2023', scope: 'International / 국제', title: 'Finalistin', body: 'Concours Long-Thibaud-Crespin, Paris' },
    { year: '2023', scope: 'National / 전국', title: '1. Preis', body: 'Korean National Piano Competition, Seoul' },
  ],

  buehne: [
    { date: '04 / 2025', type: 'Solo-Recital / 독주회', body: 'Solo-Recital — Konzerthaus Berlin, Kleiner Saal' },
    { date: '11 / 2024', type: 'Konzert mit Orchester / 협연', body: 'Klavierkonzert Nr. 2 (Rachmaninow) mit dem Seoul Philharmonic' },
    { date: '06 / 2024', type: 'Kammermusik / 실내악', body: 'Kammerkonzert — Schloss Elmau, Beethoven Trio op. 70/1' },
    { date: '03 / 2024', type: 'Liederabend / 성악 반주', body: 'Liederabend mit S. Park (Sopran), Lotte Concert Hall' },
  ],

  meisterkurse: [
    { year: '2025', body: 'Internationale Sommerakademie Mozarteum (Prof. R. Buchbinder)' },
    { year: '2024', body: 'Verbier Festival Academy (Prof. M. Pletnev)' },
    { year: '2023', body: 'PianoTexas International Festival (Prof. T. Vásáry)' },
  ],

  sprachen: [
    { name: 'Koreanisch', level: 'Muttersprache' },
    { name: 'Deutsch', level: 'B2 — TestDaF Stufe 4' },
    { name: 'Englisch', level: 'C1 — IELTS 7.5' },
  ],

  repertoire: [
    { era: 'Barock / 바로크', composer: 'J. S. Bach', title: 'Wohltemperiertes Klavier I, Präludium & Fuge cis-Moll' },
    { era: 'Klassik / 고전', composer: 'L. v. Beethoven', title: 'Klaviersonate Nr. 31 As-Dur op. 110' },
    { era: 'Romantik / 낭만', composer: 'F. Chopin', title: '24 Préludes op. 28' },
    { era: 'Romantik / 낭만', composer: 'S. Rachmaninow', title: 'Klavierkonzert Nr. 2 c-Moll' },
    { era: 'Impressionismus / 인상주의', composer: 'M. Ravel', title: 'Gaspard de la nuit' },
  ],

  // 사용자가 업로드한 사진과 위치 조정값
  photo: null,
  photoZoom: 1,
  photoOffsetX: 50, // 0-100 위치값
  photoOffsetY: 35,

  // 지원서 입력값
  degree: 'Bachelor of Music',
  applicationSemester: 'Wintersemester 2026 / 27',
  programName: 'Bachelor of Music — Hauptfach Klavier',
  school: 'Universität der Künste Berlin',
  schoolAddress: 'Bundesallee 1-12, 10719 Berlin',
  betreff: 'Bewerbung für den Studiengang Bachelor of Music · Hauptfach Klavier — Wintersemester 2026 / 27',
  anschreibenAbsatz: [
    'mit großer Freude bewerbe ich mich um einen Studienplatz im Bachelorstudiengang Klavier an der Universität der Künste Berlin. Die Möglichkeit, in einer der lebendigsten Musiklandschaften Europas zu studieren, ist für mich eine besondere Motivation.',
    'Seit meinem siebten Lebensjahr gilt meine Hingabe der Musik. Nach dem Abschluss der Seoul Arts High School besuche ich derzeit die Vorbereitungsklasse von Prof. Dr. M. Hartmann an der UdK Berlin, wo ich mein Verständnis für stilistische Tiefe und klangliche Differenzierung weiterentwickle.',
    'Internationale Wettbewerbserfolge — unter anderem der 1. Preis beim Chopin-Wettbewerb für junge Pianisten in Hannover sowie ein 2. Preis in Ettlingen — und Auftritte im Konzerthaus Berlin und in der Lotte Concert Hall in Seoul haben mein Interesse an pianistischer Vielseitigkeit geprägt. Sprachlich bereite ich mich mit dem TestDaF (Stufe 4) auf das Studium vor.',
    'Eine Aufnahme an Ihrer Hochschule wäre für mich der nächste konsequente Schritt. Über die Einladung zur Eignungsprüfung würde ich mich sehr freuen.',
  ],
  anschreibenGruss: 'Mit freundlichen Grüßen',
};

window.CV_DATA = CV_DATA;
window.CV_SCHOOLS = CV_SCHOOLS;
window.CV_SEMESTERS = CV_SEMESTERS;
window.CV_PROGRAMS = CV_PROGRAMS;
window.CV_BIRTH_DAYS = CV_BIRTH_DAYS;
window.CV_BIRTH_MONTHS = CV_BIRTH_MONTHS;
window.CV_BIRTH_YEARS = CV_BIRTH_YEARS;
window.CV_ENTRY_MONTHS = CV_ENTRY_MONTHS;
window.CV_ENTRY_YEARS = CV_ENTRY_YEARS;
window.CV_DEGREES = CV_DEGREES;
window.CV_INSTRUMENTS = CV_INSTRUMENTS;
window.CV_LANGUAGES = CV_LANGUAGES;
window.CV_LANGUAGE_LEVELS = CV_LANGUAGE_LEVELS;
window.CV_NATIONALITIES = CV_NATIONALITIES;
window.CV_AWARD_RESULTS = CV_AWARD_RESULTS;
window.CV_EDUCATION_TYPES = CV_EDUCATION_TYPES;
window.CV_PERFORMANCE_TYPES = CV_PERFORMANCE_TYPES;
window.CV_REPERTOIRE_ERAS = CV_REPERTOIRE_ERAS;
window.CV_COMPETITION_SCOPES = CV_COMPETITION_SCOPES;
