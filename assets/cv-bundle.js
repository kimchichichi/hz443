var CVEditor = (() => {
  // cv-data.jsx
  var CV_SCHOOLS = [
    { name: "Hochschule f\xFCr Musik Hanns Eisler Berlin", address: "Charlottenstra\xDFe 55, 10117 Berlin" },
    { name: "Hochschule f\xFCr Musik und Theater Hamburg", address: "Harvestehuder Weg 12, 20148 Hamburg" },
    { name: "Universit\xE4t der K\xFCnste Berlin", address: "Bundesallee 1-12, 10719 Berlin" },
    { name: "Hochschule f\xFCr K\xFCnste Bremen", address: "Dechanatstra\xDFe 13-15, 28195 Bremen" },
    { name: "Hochschule f\xFCr Musik Detmold", address: "Neustadt 22, 32756 Detmold" },
    { name: "Hochschule f\xFCr Musik Carl Maria von Weber Dresden", address: "Wettiner Platz 13, 01067 Dresden" },
    { name: "Robert Schumann Hochschule D\xFCsseldorf", address: "Fischerstra\xDFe 110, 40476 D\xFCsseldorf" },
    { name: "Folkwang Universit\xE4t der K\xFCnste", address: "Klemensborn 39, 45239 Essen" },
    { name: "Hochschule f\xFCr Musik und Darstellende Kunst Frankfurt am Main", address: "Eschersheimer Landstra\xDFe 29-39, 60322 Frankfurt am Main" },
    { name: "Hochschule f\xFCr Musik Freiburg", address: "Mendelssohn-Bartholdy-Platz 1, 79102 Freiburg im Breisgau" },
    { name: "Hochschule f\xFCr Musik, Theater und Medien Hannover", address: "Neues Haus 1, 30175 Hannover" },
    { name: "Hochschule f\xFCr Musik Karlsruhe", address: "Am Schloss Gottesaue 7, 76131 Karlsruhe" },
    { name: "Hochschule f\xFCr Musik und Tanz K\xF6ln", address: "Unter Krahnenb\xE4umen 87, 50668 K\xF6ln" },
    { name: "Hochschule f\xFCr Musik und Theater Felix Mendelssohn Bartholdy Leipzig", address: "Grassistra\xDFe 8, 04107 Leipzig" },
    { name: "Musikhochschule L\xFCbeck", address: "Gro\xDFe Petersgrube 21, 23552 L\xFCbeck" },
    { name: "Staatliche Hochschule f\xFCr Musik und Darstellende Kunst Mannheim", address: "N 7, 18, 68161 Mannheim" },
    { name: "Hochschule f\xFCr Musik und Theater M\xFCnchen", address: "Arcisstra\xDFe 12, 80333 M\xFCnchen" },
    { name: "Hochschule f\xFCr Musik N\xFCrnberg", address: "Veilhofstra\xDFe 34, 90489 N\xFCrnberg" },
    { name: "Hochschule f\xFCr Musik und Theater Rostock", address: "Beim St.-Katharinenstift 8, 18055 Rostock" },
    { name: "Hochschule f\xFCr Musik Saar", address: "Bismarckstra\xDFe 1, 66111 Saarbr\xFCcken" },
    { name: "Staatliche Hochschule f\xFCr Musik und Darstellende Kunst Stuttgart", address: "Urbanstra\xDFe 25, 70182 Stuttgart" },
    { name: "Staatliche Hochschule f\xFCr Musik Trossingen", address: "Schulthei\xDF-Koch-Platz 3, 78647 Trossingen" },
    { name: "Hochschule f\xFCr Musik Franz Liszt Weimar", address: "Platz der Demokratie 2/3, 99423 Weimar" },
    { name: "Hochschule f\xFCr Musik W\xFCrzburg", address: "Hofstallstra\xDFe 6-8, 97070 W\xFCrzburg" }
  ];
  var CV_SEMESTERS = [
    "Wintersemester 2026 / 27",
    "Sommersemester 2027",
    "Wintersemester 2027 / 28",
    "Sommersemester 2028"
  ];
  var CV_PROGRAMS = [
    "Bachelor",
    "Bachelor of Music",
    "Master",
    "Master of Music",
    "Master of Arts",
    "Master of Education",
    "Konzertexamen",
    "Promotion"
  ];
  var CV_BIRTH_DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
  var CV_BIRTH_MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  var CV_BIRTH_YEARS = Array.from({ length: new Date().getFullYear() - 1940 + 1 }, (_, i) => String(1940 + i));
  var CV_ENTRY_MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0"));
  var CV_ENTRY_YEARS = Array.from({ length: new Date().getFullYear() + 6 - 1960 + 1 }, (_, i) => String(1960 + i));
  var CV_DEGREES = [
    "Bachelor",
    "Bachelor of Music",
    "Konzertexamen",
    "Master",
    "Master of Arts",
    "Master of Education",
    "Master of Music",
    "Promotion"
  ];
  var CV_INSTRUMENTS = [
    { ko: "\uAD50\uD68C\uC74C\uC545", de: "Kirchenmusik" },
    { ko: "\uAE30\uD0C0", de: "Gitarre" },
    { ko: "\uAE30\uD0C0\xB7\uC77C\uB809\uD2B8\uB9AD\uBCA0\uC774\uC2A4", de: "Gitarre / E-Bass" },
    { ko: "\uB4DC\uB77C\uB9C8\uD22C\uB974\uAE30", de: "Dramaturgie" },
    { ko: "\uB958\uD2B8", de: "Laute" },
    { ko: "\uB9AC\uCF54\uB354", de: "Blockfl\xF6te" },
    { ko: "\uB9AC\uD2B8\uBC18\uC8FC(\uD53C\uC544\uB2C8\uC2A4\uD2B8)", de: "Liedgestaltung / Liedbegleitung" },
    { ko: "\uBC14\uB85C\uD06C \uBC14\uC774\uC62C\uB9B0", de: "Barockvioline" },
    { ko: "\uBC14\uB85C\uD06C \uC624\uBCF4\uC5D0", de: "Barockoboe" },
    { ko: "\uBC14\uB85C\uD06C \uCCBC\uB85C", de: "Barockvioloncello" },
    { ko: "\uBC14\uC21C", de: "Fagott" },
    { ko: "\uBC14\uC774\uC62C\uB9B0", de: "Violine" },
    { ko: "\uBE44\uC62C\uB77C", de: "Viola" },
    { ko: "\uBE44\uC62C\uB77C \uB2E4 \uAC10\uBC14", de: "Viola da Gamba" },
    { ko: "\uC0C9\uC18C\uD3F0", de: "Saxophon" },
    { ko: "\uC131\uC545", de: "Gesang" },
    { ko: "\uC131\uC545(\uC7AC\uC988\xB7\uD31D)", de: "Gesang Jazz / Pop" },
    { ko: "\uC2E4\uB0B4\uC545", de: "Kammermusik" },
    { ko: "\uC544\uCF54\uB514\uC5B8", de: "Akkordeon" },
    { ko: "\uC5ED\uC0AC\uC801 \uAC74\uBC18\uC545\uAE30", de: "Historische Tasteninstrumente" },
    { ko: "\uC624\uB974\uAC04", de: "Orgel" },
    { ko: "\uC624\uBCF4\uC5D0", de: "Oboe" },
    { ko: "\uC624\uCF00\uC2A4\uD2B8\uB77C\uC9C0\uD718", de: "Orchesterdirigieren" },
    { ko: "\uC624\uD398\uB77C\uC131\uC545", de: "Operngesang" },
    { ko: "\uC74C\uC545\uAD50\uC721", de: "Musikp\xE4dagogik" },
    { ko: "\uC74C\uC545\uADF9\uC5F0\uCD9C", de: "Musiktheaterregie" },
    { ko: "\uC74C\uC545\uC774\uB860", de: "Musiktheorie" },
    { ko: "\uC791\uACE1", de: "Komposition" },
    { ko: "\uC7AC\uC988", de: "Jazz" },
    { ko: "\uC7AC\uC988/\uB85D/\uD31D", de: "Jazz / Rock / Pop" },
    { ko: "\uC804\uC790\uC74C\uC545", de: "Elektronische Musik" },
    { ko: "\uCCBC\uB85C", de: "Violoncello" },
    { ko: "\uCCC4\uBC1C\uB85C", de: "Cembalo" },
    { ko: "\uCCC4\uBC1C\uB85C(\uACE0\uC545\uAE30)", de: "Cembalo / Alte Musik" },
    { ko: "\uCF54\uB808\uD398\uD2F0\uC158", de: "Korrepetition" },
    { ko: "\uCF58\uD2B8\uB77C\uBC14\uC2A4", de: "Kontrabass" },
    { ko: "\uD074\uB77C\uB9AC\uB137", de: "Klarinette" },
    { ko: "\uD0C0\uC545\uAE30", de: "Schlagzeug" },
    { ko: "\uD29C\uBC14", de: "Tuba" },
    { ko: "\uD2B8\uB77C\uBCA0\uB974\uC18C(\uBC14\uB85C\uD06C \uD50C\uB8E8\uD2B8)", de: "Traversfl\xF6te" },
    { ko: "\uD2B8\uB7FC\uD3AB", de: "Trompete" },
    { ko: "\uD2B8\uB86C\uBCF8", de: "Posaune" },
    { ko: "\uD50C\uB8E8\uD2B8", de: "Fl\xF6te" },
    { ko: "\uD53C\uC544\uB178", de: "Klavier" },
    { ko: "\uD558\uD504", de: "Harfe" },
    { ko: "\uD569\uCC3D\uC9C0\uD718", de: "Chorleitung" },
    { ko: "\uD638\uB978", de: "Horn" },
    { ko: "\uD654\uC131\uBC95\xB7\uB300\uC704\uBC95", de: "Tonsatz" }
  ];
  var CV_LANGUAGES = [
    "Koreanisch",
    "Deutsch",
    "Englisch",
    "Franz\xF6sisch",
    "Italienisch",
    "Spanisch",
    "Japanisch",
    "Chinesisch"
  ];
  var CV_LANGUAGE_LEVELS = [
    { value: "Muttersprache", label: "Muttersprache / \uBAA8\uAD6D\uC5B4" },
    { value: "Flie\xDFend", label: "Flie\xDFend / \uC720\uCC3D\uD568" },
    { value: "Verhandlungssicher", label: "Verhandlungssicher / \uC804\uBB38\uC801 \uC720\uCC3D\uD568" },
    { value: "Fortgeschritten", label: "Fortgeschritten / \uACE0\uAE09" },
    { value: "Mittelstufe", label: "Mittelstufe / \uC911\uAE09" },
    { value: "Grundkenntnisse", label: "Grundkenntnisse / \uAE30\uCD08" },
    { value: "A1", label: "A1 / \uC785\uBB38" },
    { value: "A2", label: "A2 / \uCD08\uAE09" },
    { value: "B1", label: "B1 / \uC911\uAE09" },
    { value: "B2", label: "B2 / \uC911\uC0C1\uAE09" },
    { value: "C1", label: "C1 / \uACE0\uAE09" },
    { value: "C2", label: "C2 / \uC6D0\uC5B4\uBBFC\uAE09" },
    { value: "B2 \u2014 TestDaF Stufe 4", label: "B2 \u2014 TestDaF Stufe 4 / TestDaF 4" },
    { value: "C1 \u2014 DSH-2", label: "C1 \u2014 DSH-2 / DSH-2" }
  ];
  var CV_NATIONALITIES = [
    { value: "Republik Korea", label: "Republik Korea / \uB300\uD55C\uBBFC\uAD6D" },
    { value: "Deutschland", label: "Deutschland / \uB3C5\uC77C" },
    { value: "Japan", label: "Japan / \uC77C\uBCF8" },
    { value: "China", label: "China / \uC911\uAD6D" },
    { value: "Taiwan", label: "Taiwan / \uB300\uB9CC" },
    { value: "Hongkong", label: "Hongkong / \uD64D\uCF69" },
    { value: "USA", label: "USA / \uBBF8\uAD6D" },
    { value: "Kanada", label: "Kanada / \uCE90\uB098\uB2E4" },
    { value: "Frankreich", label: "Frankreich / \uD504\uB791\uC2A4" },
    { value: "Italien", label: "Italien / \uC774\uD0C8\uB9AC\uC544" },
    { value: "Spanien", label: "Spanien / \uC2A4\uD398\uC778" },
    { value: "\xD6sterreich", label: "\xD6sterreich / \uC624\uC2A4\uD2B8\uB9AC\uC544" },
    { value: "Schweiz", label: "Schweiz / \uC2A4\uC704\uC2A4" }
  ];
  var CV_AWARD_RESULTS = [
    "1. Preis",
    "2. Preis",
    "3. Preis",
    "Finale",
    "Sonderpreis",
    "F\xF6rderpreis",
    "Stipendium",
    "Auszeichnung",
    "Teilnahme"
  ];
  var CV_EDUCATION_TYPES = [
    "Vorbereitungsklasse / \uC608\uBE44\uBC18",
    "Musikgymnasium / \uC608\uC220\uACE0\uB4F1\uD559\uAD50",
    "Universit\xE4t / \uB300\uD559\uAD50",
    "Privatunterricht / \uAC1C\uC778 \uB808\uC2A8",
    "Akademie / \uC544\uCE74\uB370\uBBF8",
    "Meisterkurs / \uB9C8\uC2A4\uD130\uD074\uB798\uC2A4"
  ];
  var CV_PERFORMANCE_TYPES = [
    "Solo-Recital / \uB3C5\uC8FC\uD68C",
    "Konzert mit Orchester / \uD611\uC5F0",
    "Kammermusik / \uC2E4\uB0B4\uC545",
    "Liederabend / \uC131\uC545 \uBC18\uC8FC",
    "Orchester / \uC624\uCF00\uC2A4\uD2B8\uB77C",
    "Festival / \uD398\uC2A4\uD2F0\uBC8C"
  ];
  var CV_REPERTOIRE_ERAS = [
    "Barock / \uBC14\uB85C\uD06C",
    "Klassik / \uACE0\uC804",
    "Romantik / \uB0AD\uB9CC",
    "Impressionismus / \uC778\uC0C1\uC8FC\uC758",
    "Moderne / \uD604\uB300",
    "Zeitgen\xF6ssisch / \uB3D9\uC2DC\uB300"
  ];
  var CV_COMPETITION_SCOPES = [
    "International / \uAD6D\uC81C",
    "National / \uC804\uAD6D",
    "Regional / \uC9C0\uC5ED",
    "Hochschule / \uAD50\uB0B4",
    "Stipendium / \uC7A5\uD559"
  ];
  var CV_DATA = {
    firstName: "Jimin",
    lastName: "Kim",
    instrument: "Klavier",
    birthDay: "03",
    birthMonth: "05",
    birthYear: "2003",
    birthDate: "03.05.2003",
    birthPlace: "Seoul",
    nationality: "Republik Korea",
    born: "03.05.2003, Seoul (Republik Korea)",
    street: "Beethovenstra\xDFe 14",
    postalCode: "10117",
    city: "Berlin",
    address: "Beethovenstra\xDFe 14, 10117 Berlin",
    ort: "Berlin",
    email: "jimin.kim@protonmail.com",
    phone: "+49 151 2345 6789",
    ausbildung: [
      {
        from: "09 / 2024",
        to: "heute",
        type: "Vorbereitungsklasse / \uC608\uBE44\uBC18",
        title: "Vorbereitungsklasse Klavier",
        where: "Universit\xE4t der K\xFCnste Berlin",
        with: "bei Prof. Dr. M. Hartmann"
      },
      {
        from: "03 / 2021",
        to: "02 / 2024",
        type: "Musikgymnasium / \uC608\uC220\uACE0\uB4F1\uD559\uAD50",
        title: "Seoul Arts High School \u2014 Klavier",
        where: "Seoul, Republik Korea",
        with: "Hauptfach Klavier, Nebenfach Komposition"
      },
      {
        from: "03 / 2018",
        to: "02 / 2021",
        type: "Musikgymnasium / \uC608\uC220\uACE0\uB4F1\uD559\uAD50",
        title: "Yewon Middle School",
        where: "Seoul, Republik Korea",
        with: "Klavier \u2014 bei Prof. Soo-Yeon Lee"
      }
    ],
    wettbewerbe: [
      { year: "2025", scope: "International / \uAD6D\uC81C", title: "2. Preis", body: "Internationaler Klavierwettbewerb Ettlingen, Kategorie B" },
      { year: "2024", scope: "International / \uAD6D\uC81C", title: "1. Preis", body: "Chopin-Wettbewerb f\xFCr junge Pianisten, Hannover" },
      { year: "2023", scope: "International / \uAD6D\uC81C", title: "Finale", body: "Concours Long-Thibaud-Crespin, Paris" },
      { year: "2023", scope: "National / \uC804\uAD6D", title: "1. Preis", body: "Korean National Piano Competition, Seoul" }
    ],
    buehne: [
      { date: "04 / 2025", type: "Solo-Recital / \uB3C5\uC8FC\uD68C", body: "Solo-Recital \u2014 Konzerthaus Berlin, Kleiner Saal" },
      { date: "11 / 2024", type: "Konzert mit Orchester / \uD611\uC5F0", body: "Klavierkonzert Nr. 2 (Rachmaninow) mit dem Seoul Philharmonic" },
      { date: "06 / 2024", type: "Kammermusik / \uC2E4\uB0B4\uC545", body: "Kammerkonzert \u2014 Schloss Elmau, Beethoven Trio op. 70/1" },
      { date: "03 / 2024", type: "Liederabend / \uC131\uC545 \uBC18\uC8FC", body: "Liederabend mit S. Park (Sopran), Lotte Concert Hall" }
    ],
    meisterkurse: [
      { year: "2025", body: "Internationale Sommerakademie Mozarteum (Prof. R. Buchbinder)" },
      { year: "2024", body: "Verbier Festival Academy (Prof. M. Pletnev)" },
      { year: "2023", body: "PianoTexas International Festival (Prof. T. V\xE1s\xE1ry)" }
    ],
    sprachen: [
      { name: "Koreanisch", level: "Muttersprache" },
      { name: "Deutsch", level: "B2 \u2014 TestDaF Stufe 4" },
      { name: "Englisch", level: "C1 \u2014 IELTS 7.5" }
    ],
    repertoire: [
      { era: "Barock / \uBC14\uB85C\uD06C", composer: "J. S. Bach", title: "Wohltemperiertes Klavier I, Pr\xE4ludium & Fuge cis-Moll" },
      { era: "Klassik / \uACE0\uC804", composer: "L. v. Beethoven", title: "Klaviersonate Nr. 31 As-Dur op. 110" },
      { era: "Romantik / \uB0AD\uB9CC", composer: "F. Chopin", title: "24 Pr\xE9ludes op. 28" },
      { era: "Romantik / \uB0AD\uB9CC", composer: "S. Rachmaninow", title: "Klavierkonzert Nr. 2 c-Moll" },
      { era: "Impressionismus / \uC778\uC0C1\uC8FC\uC758", composer: "M. Ravel", title: "Gaspard de la nuit" }
    ],
    // 사용자가 업로드한 사진과 위치 조정값
    photo: null,
    photoZoom: 1,
    photoOffsetX: 50,
    // 0-100 위치값
    photoOffsetY: 35,
    // 지원서 입력값
    degree: "Bachelor of Music",
    applicationSemester: "Wintersemester 2026 / 27",
    programName: "Bachelor of Music \u2014 Hauptfach Klavier",
    school: "Universit\xE4t der K\xFCnste Berlin",
    schoolAddress: "Bundesallee 1-12, 10719 Berlin",
    betreff: "Bewerbung f\xFCr den Studiengang Bachelor of Music \xB7 Hauptfach Klavier \u2014 Wintersemester 2026 / 27",
    anschreibenAbsatz: [
      "mit gro\xDFer Freude bewerbe ich mich um einen Studienplatz im Bachelorstudiengang Klavier an der Universit\xE4t der K\xFCnste Berlin. Die M\xF6glichkeit, in einer der lebendigsten Musiklandschaften Europas zu studieren, ist f\xFCr mich eine besondere Motivation.",
      "Seit meinem siebten Lebensjahr gilt meine Hingabe der Musik. Nach dem Abschluss der Seoul Arts High School besuche ich derzeit die Vorbereitungsklasse von Prof. Dr. M. Hartmann an der UdK Berlin, wo ich mein Verst\xE4ndnis f\xFCr stilistische Tiefe und klangliche Differenzierung weiterentwickle.",
      "Internationale Wettbewerbserfolge \u2014 unter anderem der 1. Preis beim Chopin-Wettbewerb f\xFCr junge Pianisten in Hannover sowie ein 2. Preis in Ettlingen \u2014 und Auftritte im Konzerthaus Berlin und in der Lotte Concert Hall in Seoul haben mein Interesse an pianistischer Vielseitigkeit gepr\xE4gt. Sprachlich bereite ich mich mit dem TestDaF (Stufe 4) auf das Studium vor.",
      "Eine Aufnahme an Ihrer Hochschule w\xE4re f\xFCr mich der n\xE4chste konsequente Schritt. \xDCber die Einladung zur Eignungspr\xFCfung w\xFCrde ich mich sehr freuen."
    ],
    anschreibenGruss: "Mit freundlichen Gr\xFC\xDFen"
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

  // cv-composable.jsx
  var D = window.CV_DATA;
  var TYPO = {
    garamond: { head: '"EB Garamond", "Times New Roman", Georgia, serif', body: '"EB Garamond", "Times New Roman", Georgia, serif', headWeight: 600, bodyWeight: 400 },
    inter: { head: '"Inter", "Helvetica Neue", Arial, sans-serif', body: '"Inter", "Helvetica Neue", Arial, sans-serif', headWeight: 600, bodyWeight: 400 },
    editorial: { head: '"Playfair Display", "EB Garamond", serif', body: '"Source Sans 3", "Inter", sans-serif', headWeight: 700, bodyWeight: 400 },
    bold: { head: '"Inter", sans-serif', body: '"Inter", sans-serif', headWeight: 800, bodyWeight: 400 }
  };
  var PALETTES = [
    { id: "mono", name: "Schwarzwei\xDF", ink: "#1a1714", accent: "#1a1714", bg: "#ffffff", sub: "#6b6b6b", soft: "#f4f3f0" },
    { id: "warm", name: "Warm Cream", ink: "#3a2c1f", accent: "#a64a1c", bg: "#fbf6ee", sub: "#8c7a66", soft: "#f4ece0" },
    { id: "berlin", name: "Berlin Blue", ink: "#0f1729", accent: "#2b4a7a", bg: "#ffffff", sub: "#5a6478", soft: "#eef1f7" },
    { id: "burgundy", name: "Burgund", ink: "#1f1410", accent: "#7a2f2f", bg: "#ffffff", sub: "#6b5e58", soft: "#f5ecea" },
    { id: "forest", name: "Tannengr\xFCn", ink: "#14201a", accent: "#2e6b4a", bg: "#ffffff", sub: "#5e7268", soft: "#eaf1ed" },
    { id: "charcoal", name: "Charcoal", ink: "#0a0a0a", accent: "#a8854a", bg: "#ffffff", sub: "#6b6b6b", soft: "#f3efe7" }
  ];
  function repertoireText(item) {
    if (typeof item === "string") return deLabel(item);
    return [item.composer, item.title].filter(Boolean).join(" \u2014 ");
  }
  // 선택지의 "독일어 / 한글" 중 서류에는 독일어만 남긴다
  function deLabel(value) {
    const text = String(value || "").trim();
    return text.split(" / ")[0].trim();
  }
  // 화면의 "09 / 2024" 는 서류에서 09.2024 로 나간다
  function germanMonthYear(value) {
    const text = String(value || "").trim();
    if (!text || text === "heute") return text;
    const match = text.match(/^(\d{1,2})\s*\/\s*(\d{4})$/);
    if (!match) return text;
    return `${match[1].padStart(2, "0")}.${match[2]}`;
  }
  // 슬래시로 저장된 생년월일만 점 표기로 바꾼다. 두 자리 연도는 추측하지 않는다
  function germanBirth(value) {
    return String(value || "").replace(/\b(\d{2})\/(\d{2})\/(\d{4})\b/g, "$1.$2.$3");
  }
  function PhotoSlot({ shape, w, h, tint }) {
    if (shape === "none") return null;
    const radius = shape === "circle" ? "50%" : shape === "rounded" ? 14 : 0;
    const photo = D && D.photo;
    if (photo) {
      const zoom = D.photoZoom || 1;
      const ox = D.photoOffsetX != null ? D.photoOffsetX : 50;
      const oy = D.photoOffsetY != null ? D.photoOffsetY : 35;
      return /* @__PURE__ */ React.createElement("div", { style: {
        width: w,
        height: h,
        borderRadius: radius,
        overflow: "hidden",
        flexShrink: 0,
        background: tint
      } }, /* @__PURE__ */ React.createElement(
        "img",
        {
          src: photo,
          alt: "",
          draggable: "false",
          style: {
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${ox}% ${oy}%`,
            transform: `scale(${zoom})`,
            transformOrigin: `${ox}% ${oy}%`,
            display: "block"
          }
        }
      ));
    }
    return null;
  }
  function shadeHex(hex, pct) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16 & 255) + pct));
    const g = Math.max(0, Math.min(255, (n >> 8 & 255) + pct));
    const b = Math.max(0, Math.min(255, (n & 255) + pct));
    return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  function withAlpha(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}, ${a})`;
  }
  // pad는 A4 안쪽 여백(px). 과하면 본문이 비어 보이고, 적으면 답답해진다
  var DENSITY = {
    compact: { sec: 10, row: 3, pad: 36, headerGap: 5 },
    standard: { sec: 14, row: 5, pad: 44, headerGap: 8 },
    roomy: { sec: 20, row: 8, pad: 56, headerGap: 11 }
  };
  function SecHead({ title, n, style, palette, typo, density }) {
    const t = TYPO[typo];
    const base = {
      margin: 0,
      padding: 0,
      color: palette.ink,
      fontFamily: t.head,
      fontWeight: t.headWeight
    };
    if (style === "underline") {
      return /* @__PURE__ */ React.createElement("h2", { style: { ...base, fontSize: 11, letterSpacing: ".22em", textTransform: "uppercase", borderBottom: `1px solid ${palette.ink}`, paddingBottom: 4, marginBottom: density.headerGap } }, title);
    }
    if (style === "box") {
      return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 10, marginBottom: density.headerGap } }, /* @__PURE__ */ React.createElement("span", { style: { background: palette.ink, color: palette.bg, padding: "2px 6px", fontSize: 10, fontWeight: 800, letterSpacing: ".04em", fontFamily: TYPO.inter.head } }, n), /* @__PURE__ */ React.createElement("h2", { style: { ...base, fontSize: 13, letterSpacing: "-0.01em", textTransform: "uppercase" } }, title));
    }
    if (style === "caps") {
      return /* @__PURE__ */ React.createElement("h2", { style: { ...base, fontSize: 10, letterSpacing: ".32em", textTransform: "uppercase", color: palette.sub, marginBottom: density.headerGap } }, title);
    }
    if (style === "numbered") {
      // 로마자 번호: 에디토리얼 느낌은 유지하되, 제목·간격이 과하면 미리보기가 비어 보인다
      return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 8, marginBottom: density.headerGap, borderBottom: `1px solid ${withAlpha(palette.ink, 0.2)}`, paddingBottom: 3 } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: TYPO.editorial.head, fontStyle: "italic", color: palette.accent, fontSize: 13, lineHeight: 1, minWidth: 14 } }, n), /* @__PURE__ */ React.createElement("h2", { style: { ...base, fontSize: 13, letterSpacing: "-0.01em", lineHeight: 1.2 } }, title));
    }
    return /* @__PURE__ */ React.createElement("h2", { style: { ...base, fontSize: 14, marginBottom: density.headerGap } }, title);
  }
  function NameBlock({ cfg, palette, t, sizeBoost = 1, oneLine = false }) {
    const accent = palette.accent;
    if (cfg.nameStyle === "big") {
      return /* @__PURE__ */ React.createElement("div", { style: { fontFamily: t.head, fontWeight: t.headWeight, fontSize: 44 * sizeBoost, lineHeight: 1, letterSpacing: "-0.02em", color: palette.ink } }, D.firstName, " ", D.lastName);
    }
    if (cfg.nameStyle === "split") {
      return /* @__PURE__ */ React.createElement("div", { style: { fontFamily: t.head, fontWeight: 400, lineHeight: 0.95, letterSpacing: "-0.02em" } }, /* @__PURE__ */ React.createElement("div", { style: { fontStyle: "italic", color: palette.sub, fontSize: 40 * sizeBoost } }, D.firstName), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 700, color: palette.ink, fontSize: 40 * sizeBoost } }, D.lastName));
    }
    if (cfg.nameStyle === "caps") {
      return /* @__PURE__ */ React.createElement("div", { style: { fontFamily: t.head, fontWeight: 500, fontSize: 32 * sizeBoost, letterSpacing: ".12em", textTransform: "uppercase", color: palette.ink, lineHeight: 1.05 } }, D.firstName, " ", D.lastName);
    }
    if (cfg.nameStyle === "colored") {
      return /* @__PURE__ */ React.createElement("div", { style: { fontFamily: t.head, fontWeight: 800, fontSize: 44 * sizeBoost, letterSpacing: "-0.04em", lineHeight: 0.95 } }, /* @__PURE__ */ React.createElement("div", { style: { color: palette.ink } }, D.firstName), /* @__PURE__ */ React.createElement("div", { style: { color: accent } }, D.lastName));
    }
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, letterSpacing: ".32em", textTransform: "uppercase", color: palette.sub, marginBottom: 4 } }, "Lebenslauf"), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: t.head, fontWeight: t.headWeight, fontSize: 22 * sizeBoost, color: palette.ink } }, D.firstName, " ", D.lastName));
  }
  function Row({ when, h1, h2, sub, palette, t, density }) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "84px 1fr", gap: 12, marginBottom: density.row, lineHeight: 1.45 } }, /* @__PURE__ */ React.createElement("div", { style: { fontVariantNumeric: "tabular-nums", color: palette.sub, fontSize: 10, fontStyle: "italic" } }, when), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600, color: palette.ink } }, h1), h2 && /* @__PURE__ */ React.createElement("div", { style: { color: palette.sub } }, h2), sub && /* @__PURE__ */ React.createElement("div", { style: { color: palette.sub, fontSize: 10, marginTop: 1, fontStyle: "italic" } }, sub)));
  }
  function Sections({ cfg, palette, t, density }) {
    const sections = [
      { n: "I", title: "Ausbildung", keep: (D.ausbildung || []).length, body: (D.ausbildung || []).map((e, i) => /* @__PURE__ */ React.createElement(Row, { key: i, when: [germanMonthYear(e.from), germanMonthYear(e.to)].filter(Boolean).join(" \u2013 "), h1: e.title, h2: e.where, sub: e.with, palette, t, density })) },
      { n: "II", title: "Wettbewerbe", keep: (D.wettbewerbe || []).length, body: (D.wettbewerbe || []).map((e, i) => /* @__PURE__ */ React.createElement(Row, { key: i, when: e.year, h1: e.title, h2: e.body, palette, t, density })) },
      { n: "III", title: "Konzerterfahrung", keep: (D.buehne || []).length, body: (D.buehne || []).map((e, i) => /* @__PURE__ */ React.createElement(Row, { key: i, when: germanMonthYear(e.date), h1: e.body, palette, t, density })) },
      { n: "IV", title: "Meisterkurse", keep: (D.meisterkurse || []).length, body: (D.meisterkurse || []).map((e, i) => /* @__PURE__ */ React.createElement(Row, { key: i, when: e.year, h1: e.body, palette, t, density })) },
      { n: "V", title: "Sprachen", keep: (D.sprachen || []).length, body: /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, color: palette.ink } }, (D.sprachen || []).map((s, i) => /* @__PURE__ */ React.createElement("div", { key: i }, /* @__PURE__ */ React.createElement("b", null, s.name), /* @__PURE__ */ React.createElement("div", { style: { color: palette.sub, fontSize: 10, marginTop: 1 } }, s.level)))) },
      { n: "VI", title: "Repertoire", keep: (D.repertoire || []).length, body: (D.repertoire || []).map((r, i) => /* @__PURE__ */ React.createElement(Row, { key: i, when: deLabel(r.era), h1: repertoireText(r), palette, t, density })) }
    ];
    return sections.filter((s) => s.keep).map((s) => /* @__PURE__ */ React.createElement("section", { key: s.n, style: { marginBottom: density.sec } }, /* @__PURE__ */ React.createElement(SecHead, { title: s.title, n: s.n, style: cfg.headerStyle, palette, typo: cfg.typo, density }), s.body));
  }
  function Sidebar({ cfg, palette, t, density, side }) {
    const dark = cfg.sidebarTone === "dark";
    const bg = dark ? palette.ink : palette.soft;
    const ink = dark ? "#fff" : palette.ink;
    const sub = dark ? withAlpha("#ffffff", 0.65) : palette.sub;
    const photoTint = dark ? shadeHex(palette.ink, 30) : palette.soft === "#ffffff" ? "#eee" : palette.soft;
    // height:100%는 칸 높이가 정해지기 전에 풀려서 막대가 용지보다 짧게 남는다
    // 사이드바 안쪽에 맞춰 사진을 제한한다 (넘치면 Kontakt가 아래로 밀린다)
    const photoMax = 152;
    const photoW = Math.min(cfg.photoSize || 128, photoMax);
    const photoH = cfg.photoShape === "circle" ? photoW : Math.round(photoW * 1.15);
    // 사이드바는 사진·제목·본문 모두 가운데 정렬
    return /* @__PURE__ */ React.createElement("aside", { style: { background: bg, color: ink, padding: "36px 14px", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, alignSelf: "stretch", height: "auto", boxSizing: "border-box", textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", width: "100%" } }, /* @__PURE__ */ React.createElement(PhotoSlot, { shape: cfg.photoShape, w: photoW, h: photoH, tint: photoTint })), [D.email, D.phone, D.address].filter(Boolean).length ? /* @__PURE__ */ React.createElement(SidebarBlock, { title: "Kontakt", sub, ink }, [D.email, D.phone, D.address].filter(Boolean).map((line, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: line === D.address ? { marginTop: i ? 6 : 0, color: sub } : null }, line))) : null, (function() {
      const date = germanBirth(String(D.born || "").split(",")[0]).trim();
      const lines = [date ? "geb. " + date : "", D.nationality || "", D.instrument ? "Hauptfach " + deLabel(D.instrument) : ""].filter(Boolean);
      return lines.length ? /* @__PURE__ */ React.createElement(SidebarBlock, { title: "Profil", sub, ink }, lines.map((line, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: i ? { color: sub } : null }, line))) : null;
    })());
  }
  function SidebarBlock({ title, sub, ink, children }) {
    return /* @__PURE__ */ React.createElement("div", { style: { width: "100%", textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 9, fontWeight: 700, letterSpacing: ".22em", textTransform: "uppercase", color: sub, marginBottom: 8 } }, title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, lineHeight: 1.55, color: ink, wordBreak: "break-word" } }, children));
  }
  function Header({ cfg, palette, t, density, layout }) {
    const banner = layout === "banner";
    return /* @__PURE__ */ React.createElement("div", { style: {
      display: "grid",
      gridTemplateColumns: cfg.photoShape === "none" ? "1fr" : cfg.photoPos === "left" ? "auto 1fr" : "1fr auto",
      gap: 16,
      alignItems: "end",
      marginBottom: density.sec + 4,
      padding: banner ? `36px ${density.pad}px 26px` : 0,
      background: banner ? palette.soft : "transparent",
      borderBottom: banner ? `1px solid ${withAlpha(palette.ink, 0.12)}` : "none"
    } }, cfg.photoPos === "left" && cfg.photoShape !== "none" && /* @__PURE__ */ React.createElement(PhotoSlot, { shape: cfg.photoShape, w: cfg.photoSize, h: cfg.photoShape === "circle" ? cfg.photoSize : cfg.photoSize * 1.25, tint: palette.soft }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(NameBlock, { cfg, palette, t, sizeBoost: cfg.nameStyle === "split" ? 1 : 1 }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, color: palette.sub, fontStyle: "italic", fontSize: 12 } }, [D.instrument ? deLabel(D.instrument) : "", germanBirth(D.born)].filter(Boolean).join(" \u00b7 ")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12, fontSize: 10.5, color: palette.ink, display: "flex", flexWrap: "wrap", gap: 14 } }, [D.email, D.phone, D.address].filter(Boolean).map((line, i) => /* @__PURE__ */ React.createElement("span", { key: i }, line)))), cfg.photoPos === "right" && cfg.photoShape !== "none" && /* @__PURE__ */ React.createElement(PhotoSlot, { shape: cfg.photoShape, w: cfg.photoSize, h: cfg.photoShape === "circle" ? cfg.photoSize : cfg.photoSize * 1.25, tint: palette.soft }));
  }
  function CV({ cfg, data }) {
    if (data) D = data;
    const t = TYPO[cfg.typo];
    const palette = cfg.palette;
    const density = DENSITY[cfg.density];
    const compact = cfg.density === "compact";
    const baseStyle = {
      width: 794,
      minHeight: 1123,
      height: "auto",
      flex: "1 1 auto",
      background: palette.bg,
      color: palette.ink,
      fontFamily: t.body,
      fontSize: cfg.bodySize,
      fontWeight: t.bodyWeight,
      boxSizing: "border-box",
      overflow: "visible"
    };
    if (cfg.layout === "sidebar-left" || cfg.layout === "sidebar-right") {
      const right = cfg.layout === "sidebar-right";
      const bar = cfg.sidebarTone === "dark" ? palette.ink : palette.soft;
      const sideW = 220;
      // 막대 색을 칸 전체에 깔아, 내용이 짧아도 용지 아래에 흰 줄이 남지 않게 한다
      const barFill = right ? `linear-gradient(to left, ${bar} ${sideW}px, ${palette.bg} ${sideW}px)` : `linear-gradient(to right, ${bar} ${sideW}px, ${palette.bg} ${sideW}px)`;
      const sectionNodes = /* @__PURE__ */ React.createElement(Sections, { cfg, palette, t, density, compact });
      const hasSections = (D.ausbildung || []).length + (D.wettbewerbe || []).length + (D.buehne || []).length + (D.meisterkurse || []).length + (D.sprachen || []).length + (D.repertoire || []).length > 0;
      return /* @__PURE__ */ React.createElement("div", { style: { ...baseStyle, display: "grid", gridTemplateColumns: right ? `1fr ${sideW}px` : `${sideW}px 1fr`, gridTemplateRows: "minmax(1123px, 1fr)", alignItems: "stretch", height: "100%", background: barFill } }, !right && /* @__PURE__ */ React.createElement(Sidebar, { cfg, palette, t, density, side: "left" }), /* @__PURE__ */ React.createElement("main", { style: { padding: `${Math.max(28, density.pad - 8)}px ${Math.max(24, density.pad - 12)}px` } }, /* @__PURE__ */ React.createElement(NameBlock, { cfg, palette, t }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8, color: palette.sub, fontStyle: "italic", fontSize: 12, marginBottom: density.sec + 4 } }, [D.programDegree || D.degree, D.instrument ? "Hauptfach " + deLabel(D.instrument) : ""].filter(Boolean).join(" \u00b7 ")), hasSections ? sectionNodes : /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8, color: palette.sub, fontSize: 11, lineHeight: 1.55, borderTop: `1px solid ${withAlpha(palette.ink, 0.12)}`, paddingTop: 12 } }, "Ausbildung · Wettbewerbe · Konzerte — 항목을 추가하면 이 칸에 채워집니다.")), right && /* @__PURE__ */ React.createElement(Sidebar, { cfg, palette, t, density, side: "right" }));
    }
    if (cfg.layout === "banner") {
      return /* @__PURE__ */ React.createElement("div", { style: { ...baseStyle } }, /* @__PURE__ */ React.createElement(Header, { cfg, palette, t, density, layout: "banner" }), /* @__PURE__ */ React.createElement("div", { style: { padding: `0 ${density.pad}px ${density.pad}px` } }, /* @__PURE__ */ React.createElement(Sections, { cfg, palette, t, density, compact })));
    }
    return /* @__PURE__ */ React.createElement("div", { style: { ...baseStyle, padding: `${density.pad}px ${density.pad}px` } }, /* @__PURE__ */ React.createElement(Header, { cfg, palette, t, density, layout: "single" }), /* @__PURE__ */ React.createElement(Sections, { cfg, palette, t, density, compact }));
  }
  window.ComposableCV = CV;
  window.PALETTES = PALETTES;
  window.TYPO = TYPO;
  window.DENSITY = DENSITY;

  // cv-content.jsx
  var { useState: useStateC } = React;
  function CFieldLabel({ children, req, htmlFor }) {
    return /* @__PURE__ */ React.createElement("label", { htmlFor, style: { fontSize: 12, fontWeight: 700, letterSpacing: 0, color: "var(--teal-mid)", display: "block", marginBottom: 4 } }, children, req && /* @__PURE__ */ React.createElement("span", { style: { color: "#b84040", marginLeft: 4 } }, "*"));
  }
  function CInput({ value, onChange, placeholder, type = "text", list, id }) {
    return /* @__PURE__ */ React.createElement(
      "input",
      {
        id,
        type,
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        placeholder,
        list,
        style: {
          width: "100%",
          boxSizing: "border-box",
          padding: "8px 11px",
          fontSize: 12,
          fontFamily: "inherit",
          border: "1.5px solid var(--border)",
          borderRadius: 8,
          background: "var(--white)",
          color: "var(--teal-dark)",
          outline: "none"
        }
      }
    );
  }
  function CDataList({ id, options }) {
    return /* @__PURE__ */ React.createElement("datalist", { id }, (options || []).map((option) => /* @__PURE__ */ React.createElement("option", { key: option, value: option })));
  }
  function CSelect({ value, onChange, children, id, ariaLabel }) {
    return /* @__PURE__ */ React.createElement(
      "select",
      {
        id,
        "aria-label": ariaLabel,
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        style: {
          width: "100%",
          boxSizing: "border-box",
          appearance: "none",
          WebkitAppearance: "none",
          padding: "8px 36px 8px 11px",
          fontSize: 12,
          fontFamily: "inherit",
          border: "1.5px solid var(--border)",
          borderRadius: 8,
          backgroundColor: "var(--white)",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%232B4A4A' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
          backgroundSize: 14,
          color: "var(--teal-dark)",
          outline: "none"
        }
      },
      children
    );
  }
  function CTextarea({ value, onChange, placeholder, rows = 2, id }) {
    return /* @__PURE__ */ React.createElement(
      "textarea",
      {
        id,
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        placeholder,
        rows,
        style: {
          width: "100%",
          boxSizing: "border-box",
          resize: "vertical",
          padding: "8px 11px",
          fontSize: 12,
          fontFamily: "inherit",
          border: "1.5px solid var(--border)",
          borderRadius: 8,
          background: "var(--white)",
          color: "var(--teal-dark)",
          outline: "none",
          lineHeight: 1.45
        }
      }
    );
  }
  function CRow({ children, cols = 2 }) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: `repeat(${cols},1fr)`, gap: 8, marginBottom: 8 } }, children);
  }
  function CField({ label, req, children }) {
    const fid = React.useId();
    const child = React.isValidElement(children) ? React.cloneElement(children, { id: fid }) : children;
    return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement(CFieldLabel, { req, htmlFor: fid }, label), child);
  }
  function CChoiceWithCustom({ value, onChange, options, placeholder, id }) {
    const inputRef = React.useRef(null);
    const [customOpen, setCustomOpen] = useStateC(false);
    const normalized = (options || []).map((option) => typeof option === "string" ? { value: option, label: option } : { value: option.value, label: option.label });
    const inList = normalized.some((option) => option.value === (value || ""));
    const showCustom = customOpen || !!value && !inList;
    React.useEffect(() => {
      if (showCustom && inputRef.current) inputRef.current.focus();
    }, [showCustom]);
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement(CSelect, { id, value: inList ? value : showCustom ? "__custom__" : "", onChange: (v) => {
      setCustomOpen(v === "__custom__");
      onChange(v === "__custom__" ? "" : v);
    } }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC120\uD0DD"), /* @__PURE__ */ React.createElement("option", { value: "__custom__" }, "\uC9C1\uC811 \uC785\uB825"), normalized.map((option) => /* @__PURE__ */ React.createElement("option", { key: option.value, value: option.value }, option.label))), showCustom && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, fontWeight: 700, color: "var(--text-muted)", marginBottom: 4 } }, "\uC9C1\uC811 \uC785\uB825\uAC12"), /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: inputRef,
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        placeholder,
        style: {
          width: "100%",
          boxSizing: "border-box",
          padding: "8px 11px",
          fontSize: 12,
          fontFamily: "inherit",
          border: "1.5px solid var(--border)",
          borderRadius: 8,
          background: "var(--white)",
          color: "var(--teal-dark)",
          outline: "none"
        }
      }
    )));
  }
  function daysInMonth(month, year) {
    const m = parseInt(month, 10);
    if (!m) return 31;
    const y = parseInt(year, 10);
    if (!y) return new Date(2001, m, 0).getDate();
    return new Date(y, m, 0).getDate();
  }
  function makeBirthDate(data) {
    if (!data.birthDay || !data.birthMonth || !data.birthYear) return "";
    if (parseInt(data.birthDay, 10) > daysInMonth(data.birthMonth, data.birthYear)) return "";
    return [data.birthDay, data.birthMonth, data.birthYear].join(".");
  }
  function makeBorn(data) {
    const date = data.birthDate || "";
    const place = (data.birthPlace || "").trim();
    const nationality = (data.nationality || "").trim();
    const placePart = [place, nationality ? `(${nationality})` : ""].filter(Boolean).join(" ");
    return [date, placePart].filter(Boolean).join(", ");
  }
  function makeAddress(data) {
    return [data.street, [data.postalCode, data.city].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  }
  function makeProgramName(data) {
    const degree = data.programDegree || data.degree || "";
    const instrument = deLabel(data.instrument || "");
    if (degree && instrument) return `${degree} \u2014 Hauptfach ${instrument}`;
    if (degree) return degree;
    if (instrument) return `Hauptfach ${instrument}`;
    return "";
  }
  function parseMonthYear(value) {
    const text = (value || "").trim();
    const match = text.match(/^(\d{1,2})\s*\/\s*(\d{4})$/);
    if (match) return { month: match[1].padStart(2, "0"), year: match[2] };
    if (/^\d{4}$/.test(text)) return { month: "", year: text };
    return { month: "", year: "" };
  }
  function formatMonthYear(month, year) {
    if (month && year) return `${month} / ${year}`;
    return year || month || "";
  }
  function CYearSelect({ value, onChange }) {
    const years = window.CV_ENTRY_YEARS || [];
    return /* @__PURE__ */ React.createElement(CSelect, { value: value || "", onChange }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC5F0\uB3C4 \uC120\uD0DD"), years.map((year) => /* @__PURE__ */ React.createElement("option", { key: year, value: year }, year)));
  }
  function CMonthYearSelect({ value, onChange, allowPresent = false }) {
    const months = window.CV_ENTRY_MONTHS || [];
    const years = window.CV_ENTRY_YEARS || [];
    const isPresent = value === "heute";
    const parsed = parseMonthYear(value);
    const mode = isPresent ? "present" : "date";
    function changeDate(patch) {
      const next = { ...parsed, ...patch };
      onChange(formatMonthYear(next.month, next.year));
    }
    return /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: allowPresent ? "1fr 1fr 1fr" : "1fr 1fr", gap: 6 } }, allowPresent && /* @__PURE__ */ React.createElement(CSelect, { value: mode, onChange: (v) => {
      if (v === "present") onChange("heute");
      else onChange(formatMonthYear(parsed.month || "01", parsed.year || String((/* @__PURE__ */ new Date()).getFullYear())));
    } }, /* @__PURE__ */ React.createElement("option", { value: "date" }, "\uC6D4 / \uC5F0\uB3C4"), /* @__PURE__ */ React.createElement("option", { value: "present" }, "\uD604\uC7AC")), !isPresent && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CSelect, { value: parsed.month, onChange: (v) => changeDate({ month: v }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC6D4"), months.map((month) => /* @__PURE__ */ React.createElement("option", { key: month, value: month }, month))), /* @__PURE__ */ React.createElement(CSelect, { value: parsed.year, onChange: (v) => changeDate({ year: v }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC5F0\uB3C4"), years.map((year) => /* @__PURE__ */ React.createElement("option", { key: year, value: year }, year)))));
  }
  function SectionIcon({ name }) {
    const common = {
      width: 18,
      height: 18,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    };
    if (name === "user") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "7", r: "4" }));
    if (name === "target") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M12 2v4M22 12h-4M12 22v-4M2 12h4" }));
    if (name === "graduation") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M22 12l-10 6L2 12l10-6 10 6z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 6v6" }), /* @__PURE__ */ React.createElement("path", { d: "M6.5 12.5v5.5c0 .828.895 1.5 2 1.5h7c1.105 0 2-.672 2-1.5v-5.5" }));
    if (name === "award") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "7", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M8 21l4-3 4 3" }), /* @__PURE__ */ React.createElement("path", { d: "M4 11l3 3 3-3" }), /* @__PURE__ */ React.createElement("path", { d: "M20 11l-3 3-3-3" }));
    if (name === "music") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M9 18V5l12-2v13" }), /* @__PURE__ */ React.createElement("path", { d: "M9 9l12-2" }), /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "18", r: "3" }), /* @__PURE__ */ React.createElement("circle", { cx: "21", cy: "16", r: "3" }));
    if (name === "mic") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M12 1v10" }), /* @__PURE__ */ React.createElement("path", { d: "M19 10.5a7 7 0 0 1-14 0" }), /* @__PURE__ */ React.createElement("path", { d: "M5 14.5v1a7 7 0 0 0 14 0v-1" }), /* @__PURE__ */ React.createElement("path", { d: "M8 21h8" }));
    if (name === "globe") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "M2 12h20" }), /* @__PURE__ */ React.createElement("path", { d: "M12 2a15 15 0 0 1 0 20" }), /* @__PURE__ */ React.createElement("path", { d: "M8 3a15 15 0 0 0 8 18" }));
    if (name === "book") return /* @__PURE__ */ React.createElement("svg", { ...common }, /* @__PURE__ */ React.createElement("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }), /* @__PURE__ */ React.createElement("path", { d: "M4 4.5A2.5 2.5 0 0 1 6.5 7H20v13" }), /* @__PURE__ */ React.createElement("path", { d: "M4 4.5v15" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7v10" }));
    return null;
  }
  function CSection({ id, title, badge, children, defaultOpen = false, icon }) {
    const [open, setOpen] = useStateC(() => {
      if (id) {
        const saved = localStorage.getItem("cv_sec_" + id);
        if (saved === "1") return true;
        if (saved === "0") return false;
      }
      return defaultOpen;
    });
    function toggle() {
      setOpen((prev) => {
        const next = !prev;
        if (id) localStorage.setItem("cv_sec_" + id, next ? "1" : "0");
        return next;
      });
    }
    return /* @__PURE__ */ React.createElement("div", { style: { borderTop: "1px solid var(--border)" } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: toggle,
        style: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "14px 4px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: 13,
          fontWeight: 600,
          color: "var(--teal-dark)",
          textAlign: "left"
        }
      },
      /* @__PURE__ */ React.createElement("span", { style: { display: "inline-flex", alignItems: "center", gap: 10, flex: 1, color: "var(--teal)" } }, icon && /* @__PURE__ */ React.createElement(SectionIcon, { name: icon }), /* @__PURE__ */ React.createElement("span", { style: { color: "inherit" } }, title)),
      badge && /* @__PURE__ */ React.createElement("span", { className: "cv-sec-badge", style: { fontSize: 10, fontWeight: 600, color: "#777777", background: "rgba(200,255,46,.35)", padding: "2px 8px", borderRadius: 999 } }, badge),
      /* @__PURE__ */ React.createElement("span", { style: { color: "var(--teal-mid)", fontSize: 18, lineHeight: 1, fontWeight: 300 } }, open ? "\u2212" : "+")
    ), open && /* @__PURE__ */ React.createElement("div", { style: { padding: "4px 4px 18px" } }, children));
  }
  function CListItem({ children, onRemove, onDuplicate, onMoveUp, onMoveDown, first, last }) {
    return /* @__PURE__ */ React.createElement("div", { style: { position: "relative", padding: 12, paddingRight: 36, marginBottom: 8, background: "rgba(17,17,17,.04)", border: "1px solid var(--border)", borderRadius: 10 } }, (onDuplicate || onMoveUp || onMoveDown) && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, marginBottom: 8 } }, onMoveUp && /* @__PURE__ */ React.createElement("button", { onClick: onMoveUp, disabled: first, title: "\uC704\uB85C \uC774\uB3D9", style: { cursor: first ? "not-allowed" : "pointer", padding: "4px 7px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--white)", color: first ? "var(--text-muted)" : "var(--teal)", fontSize: 11, fontFamily: "inherit" } }, "\u2191"), onMoveDown && /* @__PURE__ */ React.createElement("button", { onClick: onMoveDown, disabled: last, title: "\uC544\uB798\uB85C \uC774\uB3D9", style: { cursor: last ? "not-allowed" : "pointer", padding: "4px 7px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--white)", color: last ? "var(--text-muted)" : "var(--teal)", fontSize: 11, fontFamily: "inherit" } }, "\u2193"), onDuplicate && /* @__PURE__ */ React.createElement("button", { onClick: onDuplicate, title: "\uD56D\uBAA9 \uBCF5\uC81C", style: { cursor: "pointer", padding: "4px 8px", borderRadius: 7, border: "1px solid var(--border)", background: "var(--white)", color: "var(--teal)", fontSize: 11, fontFamily: "inherit", fontWeight: 700 } }, "\uBCF5\uC81C")), children, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: onRemove,
        title: "\uD56D\uBAA9 \uC0AD\uC81C",
        style: { position: "absolute", top: 8, right: 8, width: 22, height: 22, border: "none", borderRadius: 6, background: "transparent", color: "#b84040", cursor: "pointer", fontSize: 16, lineHeight: 1 }
      },
      "\xD7"
    ));
  }
  function CAddBtn({ onClick, label }) {
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick,
        style: {
          width: "100%",
          padding: "10px 12px",
          borderRadius: 10,
          border: "1.5px dashed rgba(17,17,17,.32)",
          background: "transparent",
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: 12,
          color: "var(--teal)",
          fontWeight: 600
        }
      },
      "+ ",
      label
    );
  }
  function CEmptyHint({ children }) {
    return /* @__PURE__ */ React.createElement("div", { style: {
      padding: "11px 12px",
      marginBottom: 8,
      borderRadius: 10,
      border: "1px dashed rgba(17,17,17,.22)",
      background: "rgba(17,17,17,.035)",
      color: "var(--teal-mid)",
      fontSize: 11.5,
      lineHeight: 1.5
    } }, children);
  }
  function PhotoUpload({ data, setData }) {
    const fileRef = React.useRef(null);
    function onPick(e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = (ev) => setData((d) => ({ ...d, photo: ev.target.result, photoZoom: 1, photoOffsetX: 50, photoOffsetY: 35 }));
      reader.readAsDataURL(f);
      e.target.value = "";
    }
    function clear() {
      setData((d) => ({ ...d, photo: null }));
    }
    const ox = data.photoOffsetX != null ? data.photoOffsetX : 50;
    const oy = data.photoOffsetY != null ? data.photoOffsetY : 35;
    const zoom = data.photoZoom || 1;
    const previewSize = 96;
    return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement(CFieldLabel, null, "\uC99D\uBA85\uC0AC\uC9C4"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: data.photo ? `${previewSize}px 1fr` : "1fr", gap: 12, alignItems: "start" } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          width: data.photo ? previewSize : 0,
          height: data.photo ? previewSize * 1.25 : 0,
          borderRadius: 8,
          border: data.photo ? "1.5px solid var(--border)" : "none",
          overflow: "hidden",
          background: "rgba(17,17,17,.04)",
          display: data.photo ? "flex" : "none",
          alignItems: "center",
          justifyContent: "center",
          position: "relative"
        }
      },
      data.photo ? /* @__PURE__ */ React.createElement(
        "img",
        {
          src: data.photo,
          alt: "증명사진 미리보기",
          draggable: "false",
          style: {
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: `${ox}% ${oy}%`,
            transform: `scale(${zoom})`,
            transformOrigin: `${ox}% ${oy}%`
          }
        }
      ) : null
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement("input", { ref: fileRef, type: "file", accept: "image/*", onChange: onPick, "aria-label": "증명사진 파일 선택", style: { display: "none" } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: () => fileRef.current && fileRef.current.click(),
        style: { flex: 1, padding: "10px 12px", borderRadius: 0, border: "1.5px solid var(--border)", background: "var(--white)", color: "var(--teal)", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600, letterSpacing: 0, minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }
      },
      data.photo ? "\uC0AC\uC9C4 \uBC14\uAFB8\uAE30" : "\uC99D\uBA85\uC0AC\uC9C4 \uB123\uAE30"
    ), data.photo && /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: clear,
        style: { padding: "7px 10px", borderRadius: 8, border: "1.5px solid var(--border)", background: "var(--white)", cursor: "pointer", fontFamily: "inherit", fontSize: 11, color: "#b84040" }
      },
      "\xD7"
    )), data.photo && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(
      PSlider,
      {
        label: `\uD655\uB300 \xB7 ${zoom.toFixed(2)}\xD7`,
        min: 1,
        max: 3,
        step: 0.05,
        value: zoom,
        onChange: (v) => setData((d) => ({ ...d, photoZoom: v }))
      }
    ), /* @__PURE__ */ React.createElement(
      PSlider,
      {
        label: `\uAC00\uB85C \u2014 ${Math.round(ox)}%`,
        min: 0,
        max: 100,
        step: 1,
        value: ox,
        onChange: (v) => setData((d) => ({ ...d, photoOffsetX: v }))
      }
    ), /* @__PURE__ */ React.createElement(
      PSlider,
      {
        label: `\uC138\uB85C \u2014 ${Math.round(oy)}%`,
        min: 0,
        max: 100,
        step: 1,
        value: oy,
        onChange: (v) => setData((d) => ({ ...d, photoOffsetY: v }))
      }
    )))));
  }
  function PSlider({ label, min, max, step, value, onChange }) {
    return /* @__PURE__ */ React.createElement("label", { style: { display: "flex", flexDirection: "column", gap: 2, fontSize: 10, color: "var(--teal-mid)", fontWeight: 600, letterSpacing: ".04em" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 9 } }, label), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min,
        max,
        step,
        value,
        onChange: (e) => onChange(parseFloat(e.target.value)),
        style: { accentColor: "var(--teal)", width: "100%" }
      }
    ));
  }
  function ContentPanel({ data, setData, scope = "all" }) {
    const upd = (k, v) => setData((d) => ({ ...d, [k]: v }));
    const updProgram = (patch) => setData((d) => {
      const next = { ...d, ...patch };
      return { ...next, programName: makeProgramName(next) };
    });
    const updBirth = (patch) => setData((d) => {
      const next = { ...d, ...patch };
      if (next.birthDay && parseInt(next.birthDay, 10) > daysInMonth(next.birthMonth, next.birthYear)) next.birthDay = "";
      next.birthDate = makeBirthDate(next);
      return { ...next, born: makeBorn(next) };
    });
    const updAddress = (patch) => setData((d) => {
      const next = { ...d, ...patch };
      return { ...next, address: makeAddress(next), ort: next.city || "" };
    });
    const updList = (k, fn) => setData((d) => ({ ...d, [k]: fn(d[k]) }));
    const updItem = (k, i, patch) => updList(k, (list) => list.map((it, j) => j === i ? { ...it, ...patch } : it));
    const removeItem = (k, i) => updList(k, (list) => list.filter((_, j) => j !== i));
    const addItem = (k, blank) => updList(k, (list) => [...list, blank]);
    const duplicateItem = (k, i) => updList(k, (list) => [...list.slice(0, i + 1), { ...list[i] }, ...list.slice(i + 1)]);
    const moveItem = (k, i, dir) => updList(k, (list) => {
      const nextIndex = i + dir;
      if (nextIndex < 0 || nextIndex >= list.length) return list;
      const next = [...list];
      [next[i], next[nextIndex]] = [next[nextIndex], next[i]];
      return next;
    });
    const semesters = window.CV_SEMESTERS || [];
    const programs = window.CV_PROGRAMS || [];
    const programOptions = programs.map((program) => ({ value: program, label: program }));
    const instrumentOptions = (window.CV_INSTRUMENTS || []).map((item) => ({
      value: item.de,
      label: `${item.ko} / ${item.de}`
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
    const showCommon = scope === "all" || scope === "common";
    const showCv = scope === "all" || scope === "cv";
    function sectionBadge(sectionId) {
      const fn = window.requiredItems;
      if (!fn) return "\uD544\uC218";
      const items = fn(data).filter((r) => r.section === sectionId);
      const done = items.filter((r) => r.done).length;
      return `${done}/${items.length}${done === items.length ? " \u2713" : ""}`;
    }
    return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column" } }, showCommon && /* @__PURE__ */ React.createElement(CSection, { id: "personal", icon: "user", title: "\uC778\uC801 \uC0AC\uD56D", badge: sectionBadge("\uC778\uC801\uC0AC\uD56D"), defaultOpen: true }, /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC774\uB984 (Vorname)", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.firstName, onChange: (v) => upd("firstName", v), placeholder: "\uC608: Ji Eun" })), /* @__PURE__ */ React.createElement(CField, { label: "\uC131 (Nachname)", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.lastName, onChange: (v) => upd("lastName", v), placeholder: "\uC608: Kim" }))), /* @__PURE__ */ React.createElement("fieldset", { style: { border: "none", padding: 0, margin: "0 0 8px" } }, /* @__PURE__ */ React.createElement("legend", { style: { fontSize: 12, fontWeight: 700, letterSpacing: 0, color: "var(--teal-mid)", padding: 0, marginBottom: 4 } }, "\uC0DD\uB144\uC6D4\uC77C", /* @__PURE__ */ React.createElement("span", { style: { color: "#b84040", marginLeft: 4 } }, "*")), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(CSelect, { value: data.birthDay, onChange: (v) => updBirth({ birthDay: v }), ariaLabel: "\uC77C" }, [{ value: "", label: "\uC77C" }].concat(birthDays.filter((day) => Number(day) <= daysInMonth(data.birthMonth, data.birthYear)).map((day) => ({ value: day, label: day }))).map((day) => /* @__PURE__ */ React.createElement("option", { key: day.value || "day-ph", value: day.value }, day.label))), data.birthDay ? /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { fontSize: 12, fontWeight: 700, color: "var(--teal-mid)" } }, "\uC77C") : null), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(CSelect, { value: data.birthMonth, onChange: (v) => updBirth({ birthMonth: v }), ariaLabel: "\uC6D4" }, [{ value: "", label: "\uC6D4" }].concat(birthMonths.map((month) => ({ value: month, label: month }))).map((month) => /* @__PURE__ */ React.createElement("option", { key: month.value || "month-ph", value: month.value }, month.label))), data.birthMonth ? /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { fontSize: 12, fontWeight: 700, color: "var(--teal-mid)" } }, "\uC6D4") : null), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(CSelect, { value: data.birthYear, onChange: (v) => updBirth({ birthYear: v }), ariaLabel: "\uB144" }, [{ value: "", label: "\uB144" }].concat(birthYears.map((year) => ({ value: year, label: year }))).map((year) => /* @__PURE__ */ React.createElement("option", { key: year.value || "year-ph", value: year.value }, year.label))), data.birthYear ? /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { fontSize: 12, fontWeight: 700, color: "var(--teal-mid)" } }, "\uB144") : null)), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 4, fontSize: 12, letterSpacing: 0, color: "#5c5c5c" } }, (data.birthDay && data.birthMonth && data.birthYear) ? `\uC11C\uB958 \uD45C\uAE30 ${data.birthDay}.${data.birthMonth}.${data.birthYear}` : "\uc0dd\ub144\uc6d4\uc77c\uc744 \uc120\ud0dd\ud558\uba74 \uc11c\ub958\uc5d0 \ud45C\uC2DC\uB429\uB2C8\uB2E4")), /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uCD9C\uC0DD\uC9C0", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.birthPlace, onChange: (v) => updBirth({ birthPlace: v }), placeholder: "\uC608: \uB3C4\uC2DC" })), /* @__PURE__ */ React.createElement(CField, { label: "\uAD6D\uC801", req: true }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: data.nationality, onChange: (v) => updBirth({ nationality: v }), options: nationalities, placeholder: "" }))), /* @__PURE__ */ React.createElement(CField, { label: "\uAC70\uB9AC", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.street, onChange: (v) => updAddress({ street: v }), placeholder: "\uAC70\uB9AC\uC640 \uBC88\uC9C0" })), /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC6B0\uD3B8\uBC88\uD638", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.postalCode, onChange: (v) => updAddress({ postalCode: v }), placeholder: "10115" })), /* @__PURE__ */ React.createElement(CField, { label: "\uB3C4\uC2DC (Ort)", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.city, onChange: (v) => updAddress({ city: v }), placeholder: "\uC608: \uB3C4\uC2DC" }))), /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC774\uBA54\uC77C", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.email, onChange: (v) => upd("email", v), placeholder: "name@mail.de", type: "email" })), /* @__PURE__ */ React.createElement(CField, { label: "\uC804\uD654\uBC88\uD638", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.phone, onChange: (v) => upd("phone", v), placeholder: "+49 151 \u2026" })), /* @__PURE__ */ React.createElement(PhotoUpload, { data, setData }))), showCommon && /* @__PURE__ */ React.createElement(CSection, { id: "target", icon: "target", title: "\uC9C0\uC6D0 \uBAA9\uD45C (\uC9C0\uC6D0\uC11C)", badge: sectionBadge("\uC9C0\uC6D0\uBAA9\uD45C"), defaultOpen: true }, /* @__PURE__ */ React.createElement(CField, { label: "\uC9C0\uC6D0 \uD559\uAD50", req: true }, /* @__PURE__ */ React.createElement(CSelect, { value: data.school, onChange: (v) => {
      const school = (window.CV_SCHOOLS || []).find((s) => s.name === v);
      setData((d) => ({ ...d, school: v, schoolAddress: school ? school.address : v ? d.schoolAddress : "" }));
    } }, [/* @__PURE__ */ React.createElement("option", { key: "school-ph", value: "" }, "\uD559\uAD50 \uC120\uD0DD")].concat((window.CV_SCHOOLS || []).map((s) => /* @__PURE__ */ React.createElement("option", { key: s.name, value: s.name }, s.name))))), /* @__PURE__ */ React.createElement(CField, { label: "\uD559\uAD50 \uC8FC\uC18C", req: true }, /* @__PURE__ */ React.createElement(CInput, { value: data.schoolAddress, onChange: (v) => upd("schoolAddress", v), placeholder: "\uD559\uAD50\uB97C \uACE0\uB974\uBA74 \uC8FC\uC18C\uAC00 \uCC44\uC6CC\uC9D1\uB2C8\uB2E4" })), /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC9C0\uC6D0 \uD559\uAE30", req: true }, /* @__PURE__ */ React.createElement(CSelect, { value: data.applicationSemester, onChange: (v) => upd("applicationSemester", v) }, [/* @__PURE__ */ React.createElement("option", { key: "sem-ph", value: "" }, "\uD559\uAE30 \uC120\uD0DD")].concat(semesters.map((s) => /* @__PURE__ */ React.createElement("option", { key: s, value: s }, s))))), /* @__PURE__ */ React.createElement(CField, { label: "\uC9C0\uC6D0 \uD559\uC704", req: true }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: data.degree, onChange: (v) => updProgram({ degree: v }), options: degrees, placeholder: "" }))), /* @__PURE__ */ React.createElement(CField, { label: "\uC9C0\uC6D0 \uC804\uACF5 / \uC545\uAE30", req: true }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: data.instrument, onChange: (v) => updProgram({ instrument: v }), options: instrumentOptions, placeholder: "" })), /* @__PURE__ */ React.createElement("p", { style: { margin: "-2px 0 8px", fontSize: 12, lineHeight: 1.45, letterSpacing: 0, color: "#5c5c5c" } }, "\uC11C\uB958\uC5D0\uB294 \uACE0\uB978 \uD559\uC704\uBA85\uC774 \uADF8\uB300\uB85C \uB4E4\uC5B4\uAC11\uB2C8\uB2E4.")), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "education", icon: "graduation", title: "\uD559\uB825", badge: `${data.ausbildung.length}`, defaultOpen: true }, !data.ausbildung.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uD559\uB825\uC740 \uCD5C\uADFC \uD56D\uBAA9\uBD80\uD130 \uC785\uB825\uD558\uBA74 \uB3C5\uC77C\uC2DD \uC774\uB825\uC11C \uD750\uB984\uC5D0 \uC798 \uB9DE\uC2B5\uB2C8\uB2E4."), data.ausbildung.map((e, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("ausbildung", i), onDuplicate: () => duplicateItem("ausbildung", i), onMoveUp: () => moveItem("ausbildung", i, -1), onMoveDown: () => moveItem("ausbildung", i, 1), first: i === 0, last: i === data.ausbildung.length - 1 }, /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC2DC\uC791" }, /* @__PURE__ */ React.createElement(CMonthYearSelect, { value: e.from, onChange: (v) => updItem("ausbildung", i, { from: v }) })), /* @__PURE__ */ React.createElement(CField, { label: "\uC885\uB8CC" }, /* @__PURE__ */ React.createElement(CMonthYearSelect, { value: e.to, onChange: (v) => updItem("ausbildung", i, { to: v }), allowPresent: true }))), /* @__PURE__ */ React.createElement(CField, { label: "\uAE30\uAD00 \uC720\uD615" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: e.type || "", onChange: (v) => updItem("ausbildung", i, { type: v }), options: educationTypes, placeholder: "" })), /* @__PURE__ */ React.createElement(CField, { label: "\uACFC\uC815\uBA85" }, /* @__PURE__ */ React.createElement(CInput, { value: e.title, onChange: (v) => updItem("ausbildung", i, { title: v }), placeholder: "Vorbereitungsklasse Klavier" })), /* @__PURE__ */ React.createElement(CField, { label: "\uAE30\uAD00" }, /* @__PURE__ */ React.createElement(CInput, { value: e.where, onChange: (v) => updItem("ausbildung", i, { where: v }), placeholder: "UdK Berlin" })), /* @__PURE__ */ React.createElement(CField, { label: "\uBE44\uACE0" }, /* @__PURE__ */ React.createElement(CInput, { value: e.with, onChange: (v) => updItem("ausbildung", i, { with: v }), placeholder: "bei Prof. ..." })))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uD559\uB825 \uCD94\uAC00", onClick: () => addItem("ausbildung", { from: "", to: "", type: "", title: "", where: "", with: "" }) })), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "awards", icon: "award", title: "\uC218\uC0C1 \uACBD\uB825", badge: `${data.wettbewerbe.length}` }, !data.wettbewerbe.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uC218\uC0C1 \uACBD\uB825\uC774 \uC5C6\uB2E4\uBA74 \uBE44\uC6CC\uB450\uC5B4\uB3C4 \uB429\uB2C8\uB2E4. \uD544\uC218 \uD56D\uBAA9\uC740 \uC544\uB2D9\uB2C8\uB2E4."), data.wettbewerbe.map((e, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("wettbewerbe", i), onDuplicate: () => duplicateItem("wettbewerbe", i), onMoveUp: () => moveItem("wettbewerbe", i, -1), onMoveDown: () => moveItem("wettbewerbe", i, 1), first: i === 0, last: i === data.wettbewerbe.length - 1 }, /* @__PURE__ */ React.createElement(CRow, { cols: 3 }, /* @__PURE__ */ React.createElement(CField, { label: "\uC5F0\uB3C4" }, /* @__PURE__ */ React.createElement(CYearSelect, { value: e.year, onChange: (v) => updItem("wettbewerbe", i, { year: v }) })), /* @__PURE__ */ React.createElement("div", { style: { gridColumn: "span 2" } }, /* @__PURE__ */ React.createElement(CField, { label: "\uC218\uC0C1 \uB0B4\uC5ED" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: e.title, onChange: (v) => updItem("wettbewerbe", i, { title: v }), options: awardResults, placeholder: "" })))), /* @__PURE__ */ React.createElement(CField, { label: "\uB300\uD68C \uBC94\uC704" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: e.scope || "", onChange: (v) => updItem("wettbewerbe", i, { scope: v }), options: competitionScopes, placeholder: "" })), /* @__PURE__ */ React.createElement(CField, { label: "\uB300\uD68C\uBA85" }, /* @__PURE__ */ React.createElement(CInput, { value: e.body, onChange: (v) => updItem("wettbewerbe", i, { body: v }), placeholder: "Chopin-Wettbewerb f\xFCr junge Pianisten" })))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uC218\uC0C1 \uACBD\uB825 \uCD94\uAC00", onClick: () => addItem("wettbewerbe", { year: "", scope: "", title: "", body: "" }) })), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "performance", icon: "music", title: "\uC5F0\uC8FC \uACBD\uB825", badge: `${data.buehne.length}` }, !data.buehne.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uB3C5\uC8FC, \uD611\uC5F0, \uC2E4\uB0B4\uC545, \uBC18\uC8FC \uB4F1 \uC9C0\uC6D0 \uC804\uACF5\uACFC \uAD00\uB828 \uC788\uB294 \uC5F0\uC8FC\uB9CC \uACE8\uB77C \uB123\uC5B4\uB3C4 \uCDA9\uBD84\uD569\uB2C8\uB2E4."), data.buehne.map((e, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("buehne", i), onDuplicate: () => duplicateItem("buehne", i), onMoveUp: () => moveItem("buehne", i, -1), onMoveDown: () => moveItem("buehne", i, 1), first: i === 0, last: i === data.buehne.length - 1 }, /* @__PURE__ */ React.createElement(CField, { label: "\uB0A0\uC9DC" }, /* @__PURE__ */ React.createElement(CMonthYearSelect, { value: e.date, onChange: (v) => updItem("buehne", i, { date: v }) })), /* @__PURE__ */ React.createElement(CField, { label: "\uC5F0\uC8FC \uC720\uD615" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: e.type || "", onChange: (v) => updItem("buehne", i, { type: v }), options: performanceTypes, placeholder: "" })), /* @__PURE__ */ React.createElement(CField, { label: "\uB0B4\uC6A9" }, /* @__PURE__ */ React.createElement(CTextarea, { value: e.body, onChange: (v) => updItem("buehne", i, { body: v }), placeholder: "Solo-Recital \u2014 Konzerthaus Berlin" })))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uC5F0\uC8FC \uACBD\uB825 \uCD94\uAC00", onClick: () => addItem("buehne", { date: "", type: "", body: "" }) })), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "masterclass", icon: "mic", title: "\uB9C8\uC2A4\uD130\uD074\uB798\uC2A4", badge: `${data.meisterkurse.length}` }, !data.meisterkurse.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uB9C8\uC2A4\uD130\uD074\uB798\uC2A4\uAC00 \uC5C6\uB2E4\uBA74 \uBE44\uC6CC\uB450\uC5B4\uB3C4 \uB429\uB2C8\uB2E4. \uC8FC\uC694 \uB808\uC2A8\uC774\uB098 \uC544\uCE74\uB370\uBBF8\uB9CC \uCD94\uAC00\uD558\uC138\uC694."), data.meisterkurse.map((e, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("meisterkurse", i), onDuplicate: () => duplicateItem("meisterkurse", i), onMoveUp: () => moveItem("meisterkurse", i, -1), onMoveDown: () => moveItem("meisterkurse", i, 1), first: i === 0, last: i === data.meisterkurse.length - 1 }, /* @__PURE__ */ React.createElement(CField, { label: "\uC5F0\uB3C4" }, /* @__PURE__ */ React.createElement(CYearSelect, { value: e.year, onChange: (v) => updItem("meisterkurse", i, { year: v }) })), /* @__PURE__ */ React.createElement(CField, { label: "\uB0B4\uC6A9" }, /* @__PURE__ */ React.createElement(CTextarea, { value: e.body, onChange: (v) => updItem("meisterkurse", i, { body: v }), placeholder: "Sommerakademie Mozarteum (Prof. ...)" })))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uB9C8\uC2A4\uD130\uD074\uB798\uC2A4 \uCD94\uAC00", onClick: () => addItem("meisterkurse", { year: "", body: "" }) })), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "languages", icon: "globe", title: "\uC5B8\uC5B4 \uB2A5\uB825", badge: `${data.sprachen.length}` }, !data.sprachen.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uB3C5\uC77C\uC5B4, \uC601\uC5B4, \uD55C\uAD6D\uC5B4\uCC98\uB7FC \uC2E4\uC81C \uC99D\uBA85\uD558\uAC70\uB098 \uC124\uBA85 \uAC00\uB2A5\uD55C \uC5B8\uC5B4\uB9CC \uC801\uC73C\uBA74 \uB429\uB2C8\uB2E4."), data.sprachen.map((s, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("sprachen", i), onDuplicate: () => duplicateItem("sprachen", i), onMoveUp: () => moveItem("sprachen", i, -1), onMoveDown: () => moveItem("sprachen", i, 1), first: i === 0, last: i === data.sprachen.length - 1 }, /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC5B8\uC5B4" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: s.name, onChange: (v) => updItem("sprachen", i, { name: v }), options: languages, placeholder: "" })), /* @__PURE__ */ React.createElement(CField, { label: "\uC218\uC900" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: s.level, onChange: (v) => updItem("sprachen", i, { level: v }), options: languageLevels, placeholder: "" }))))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uC5B8\uC5B4 \uCD94\uAC00", onClick: () => addItem("sprachen", { name: "", level: "" }) })), showCv && /* @__PURE__ */ React.createElement(CSection, { id: "repertoire", icon: "book", title: "\uB808\uD37C\uD1A0\uB9AC (\uC120\uD0DD)", badge: `${data.repertoire.length}` }, !data.repertoire.length && /* @__PURE__ */ React.createElement(CEmptyHint, null, "\uB808\uD37C\uD1A0\uB9AC\uB294 \uD559\uAD50\uAC00 \uC694\uAD6C\uD558\uAC70\uB098 \uC624\uB514\uC158 \uD504\uB85C\uADF8\uB7A8\uACFC \uC5F0\uACB0\uB420 \uB54C\uB9CC \uC791\uC131\uD574\uB3C4 \uB429\uB2C8\uB2E4."), data.repertoire.map((r, i) => /* @__PURE__ */ React.createElement(CListItem, { key: i, onRemove: () => removeItem("repertoire", i), onDuplicate: () => duplicateItem("repertoire", i), onMoveUp: () => moveItem("repertoire", i, -1), onMoveDown: () => moveItem("repertoire", i, 1), first: i === 0, last: i === data.repertoire.length - 1 }, /* @__PURE__ */ React.createElement(CField, { label: "\uC2DC\uB300" }, /* @__PURE__ */ React.createElement(CChoiceWithCustom, { value: r.era || "", onChange: (v) => updList("repertoire", (list) => list.map((x, j) => j === i ? { ...x, era: v } : x)), options: repertoireEras, placeholder: "" })), /* @__PURE__ */ React.createElement(CRow, null, /* @__PURE__ */ React.createElement(CField, { label: "\uC791\uACE1\uAC00" }, /* @__PURE__ */ React.createElement(CInput, { value: r.composer || "", onChange: (v) => updList("repertoire", (list) => list.map((x, j) => j === i ? { ...x, composer: v } : x)), placeholder: "J. S. Bach" })), /* @__PURE__ */ React.createElement(CField, { label: "\uACE1\uC774\uB984" }, /* @__PURE__ */ React.createElement(CInput, { value: r.title || "", onChange: (v) => updList("repertoire", (list) => list.map((x, j) => j === i ? { ...x, title: v } : x)), placeholder: "\uC791\uD488\uBA85, \uC870\uC131" }))))), /* @__PURE__ */ React.createElement(CAddBtn, { label: "\uACE1\uBAA9 \uCD94\uAC00", onClick: () => updList("repertoire", (list) => [...list, { era: "", composer: "", title: "" }]) })));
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

  // cv-anschreiben.jsx
  var AD = window.CV_DATA;
  var DEFAULT_SALUTATION = "Sehr geehrte Damen und Herren";
  var DEFAULT_CLOSING = "Mit freundlichen Gr\xFC\xDFen";
  function getApplicantOrt(data) {
    if (data.city && data.city.trim()) return data.city.trim();
    if (data.ort && data.ort.trim()) return data.ort.trim();
    const address = data.address || "";
    const match = address.match(/\b\d{5}\s+([^,]+)$/);
    return match ? match[1].trim() : "";
  }
  var GERMAN_MONTHS = ["Januar", "Februar", "M\xE4rz", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
  function todayDateParts() {
    const now = /* @__PURE__ */ new Date();
    return {
      day: String(now.getDate()).padStart(2, "0"),
      month: String(now.getMonth() + 1).padStart(2, "0"),
      year: String(now.getFullYear())
    };
  }
  // 비어 있으면 오늘. 직접 고른 날짜가 달력에 있을 때만 그 날짜를 쓴다.
  function letterDateParts(data) {
    if (data.letterDateAuto === false) {
      const month = String(data.letterMonth || "").padStart(2, "0");
      const year = String(data.letterYear || "");
      const max = daysInMonth(month, year);
      const dayNum = parseInt(data.letterDay, 10);
      if (/^\d{4}$/.test(year) && month !== "00" && dayNum >= 1 && dayNum <= max) {
        return { day: String(dayNum).padStart(2, "0"), month, year };
      }
      return null;
    }
    return todayDateParts();
  }
  function formatGermanDate(parts) {
    const monthIndex = parseInt(parts.month, 10) - 1;
    return `${parseInt(parts.day, 10)}. ${GERMAN_MONTHS[monthIndex]} ${parts.year}`;
  }
  function makeOrtDatum(data) {
    const ort = getApplicantOrt(data);
    const parts = letterDateParts(data);
    if (!parts) return ort;
    const datum = formatGermanDate(parts);
    return ort ? `${ort}, den ${datum}` : datum;
  }
  function makeBetreff(data) {
    const degree = data.programDegree || data.degree || "";
    const autoProgram = [degree, data.instrument ? `Hauptfach ${deLabel(data.instrument)}` : ""].filter(Boolean).join(" \u2014 ");
    const program = autoProgram || data.programName && data.programName.trim();
    const semester = data.applicationSemester && data.applicationSemester.trim();
    if (program && semester) return `Bewerbung f\xFCr den Studiengang ${program} \u2014 ${semester}`;
    if (program) return `Bewerbung f\xFCr den Studiengang ${program}`;
    return "";
  }
  function Anschreiben({ cfg, data }) {
    if (data) AD = data;
    const t = window.TYPO ? window.TYPO[cfg.typo] : null;
    const palette = cfg.palette;
    const density = window.DENSITY ? window.DENSITY[cfg.density] : { sec: 18, pad: 64 };
    const fontHead = t ? t.head : "serif";
    const fontBody = t ? t.body : "serif";
    const fontSize = cfg.bodySize + 0.5;
    const lineH = cfg.density === "compact" ? 1.55 : cfg.density === "roomy" ? 1.85 : 1.7;
    const pad = density.pad;
    const letterStyle = cfg.letterStyle || "underline";
    const betreff = makeBetreff(AD);
    return /* @__PURE__ */ React.createElement("div", { style: {
      width: 794,
      minHeight: 1123,
      height: "auto",
      background: palette.bg,
      color: palette.ink,
      fontFamily: fontBody,
      fontSize,
      lineHeight: lineH,
      padding: `${pad + 8}px ${pad}px ${pad}px`,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column"
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 32, alignItems: "start", marginBottom: 36 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: fontSize - 1.5, color: palette.sub, lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink, fontSize: fontSize + 0.5, marginBottom: 2 } }, AD.firstName, " ", AD.lastName), /* @__PURE__ */ React.createElement("div", null, AD.address), /* @__PURE__ */ React.createElement("div", null, AD.email), /* @__PURE__ */ React.createElement("div", null, AD.phone))), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 28, lineHeight: 1.55 } }, /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 600 } }, AD.school), AD.schoolAddress && /* @__PURE__ */ React.createElement("div", null, AD.schoolAddress)), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "right", marginBottom: 28, color: palette.sub } }, makeOrtDatum(AD)), !betreff ? null : letterStyle === "filled" ? /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: fontHead,
      fontWeight: t ? t.headWeight : 600,
      color: palette.bg || "#fff",
      fontSize: fontSize + 1.5,
      lineHeight: 1.35,
      marginBottom: 24,
      background: palette.accent,
      padding: "12px 14px",
      borderRadius: 3
    } }, betreff) : letterStyle === "leftbar" ? /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: fontHead,
      fontWeight: t ? t.headWeight : 600,
      color: palette.ink,
      fontSize: fontSize + 1.5,
      lineHeight: 1.35,
      marginBottom: 24,
      borderLeft: `4px solid ${palette.accent}`,
      padding: "8px 0 8px 14px"
    } }, betreff) : letterStyle === "double" ? /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: fontHead,
      fontWeight: t ? t.headWeight : 600,
      color: palette.ink,
      fontSize: fontSize + 1.5,
      lineHeight: 1.35,
      marginBottom: 24,
      borderTop: `2px solid ${palette.accent}`,
      borderBottom: `2px solid ${palette.accent}`,
      padding: "12px 0"
    } }, betreff) : /* @__PURE__ */ React.createElement("div", { style: {
      fontFamily: fontHead,
      fontWeight: t ? t.headWeight : 600,
      color: palette.ink,
      fontSize: fontSize + 1.5,
      lineHeight: 1.35,
      marginBottom: 24,
      borderTop: `1px solid ${palette.ink}`,
      borderBottom: `1px solid ${palette.ink}`,
      padding: "10px 0"
    } }, betreff), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 14 } }, DEFAULT_SALUTATION, ","), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 12, flex: 1 } }, (AD.anschreibenAbsatz || []).filter((p) => (p || "").trim()).map((p, i) => /* @__PURE__ */ React.createElement("p", { key: i, style: { margin: 0, textAlign: "justify", textJustify: "inter-word" } }, p))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 36 } }, /* @__PURE__ */ React.createElement("div", null, DEFAULT_CLOSING), /* @__PURE__ */ React.createElement("div", { className: "cv-sign-gap", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { className: "cv-sign-gap-hint" }, "손서명 공간 · 출력 후 여기에 사인합니다")), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: fontHead, fontWeight: t ? t.headWeight : 600, color: palette.ink } }, AD.firstName, " ", AD.lastName)));
  }
  function letterDateControls(data, setData) {
    const auto = data.letterDateAuto !== false;
    const parts = letterDateParts(data) || { day: data.letterDay || "", month: data.letterMonth || "", year: data.letterYear || "" };
    const nowYear = (/* @__PURE__ */ new Date()).getFullYear();
    const years = [];
    for (let year = nowYear - 1; year <= nowYear + 3; year++) years.push(String(year));
    const monthValue = parts.month ? String(parts.month).padStart(2, "0") : "";
    const dayMax = daysInMonth(monthValue, parts.year);
    function useToday(on) {
      if (on) {
        setData((d) => ({ ...d, letterDateAuto: true }));
        return;
      }
      const today = todayDateParts();
      setData((d) => ({
        ...d,
        letterDateAuto: false,
        letterDay: d.letterDay || today.day,
        letterMonth: d.letterMonth || today.month,
        letterYear: d.letterYear || today.year
      }));
    }
    function setPart(patch) {
      setData((d) => {
        const next = { ...d, letterDateAuto: false, ...patch };
        if (next.letterDay && parseInt(next.letterDay, 10) > daysInMonth(next.letterMonth, next.letterYear)) next.letterDay = "";
        return next;
      });
    }
    return /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10 } }, /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, color: "var(--teal-dark)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: auto, onChange: (e) => useToday(e.target.checked), style: { accentColor: "var(--teal)" } }), "\uC2DC\uC2A4\uD15C \uB0A0\uC9DC(\uC624\uB298) \uC0AC\uC6A9"), !auto && /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: 6, marginBottom: 8 } }, /* @__PURE__ */ React.createElement(window.__CSelect, { value: parts.day || "", onChange: (v) => setPart({ letterDay: v }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC77C"), Array.from({ length: dayMax || 31 }, (_, i) => String(i + 1).padStart(2, "0")).map((day) => /* @__PURE__ */ React.createElement("option", { key: day, value: day }, day))), /* @__PURE__ */ React.createElement(window.__CSelect, { value: monthValue, onChange: (v) => setPart({ letterMonth: v }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC6D4"), GERMAN_MONTHS.map((name, i) => {
      const value = String(i + 1).padStart(2, "0");
      return /* @__PURE__ */ React.createElement("option", { key: value, value }, name);
    })), /* @__PURE__ */ React.createElement(window.__CSelect, { value: parts.year || "", onChange: (v) => setPart({ letterYear: v }) }, /* @__PURE__ */ React.createElement("option", { value: "" }, "\uC5F0\uB3C4"), years.map((year) => /* @__PURE__ */ React.createElement("option", { key: year, value: year }, year)))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--teal-dark)" } }, makeOrtDatum(data) || "\uB0A0\uC9DC\uB97C \uACE8\uB77C \uC8FC\uC138\uC694."));
  }
  function APanel({ data, setData }) {
    const upd = (k, v) => setData((d) => ({ ...d, [k]: v }));
    const updPara = (i, v) => setData((d) => ({ ...d, anschreibenAbsatz: d.anschreibenAbsatz.map((p, j) => j === i ? v : p) }));
    const addPara = () => setData((d) => ({ ...d, anschreibenAbsatz: [...d.anschreibenAbsatz || [], ""] }));
    const removePara = (i) => setData((d) => ({ ...d, anschreibenAbsatz: d.anschreibenAbsatz.filter((_, j) => j !== i) }));
    const Section = window.__CSection;
    const Field = window.__CField;
    const Input = window.__CInput;
    const Select = window.__CSelect;
    const Textarea = window.__CTextarea;
    const ListItem = window.__CListItem;
    const AddBtn = window.__CAddBtn;
    const schools = window.CV_SCHOOLS || [];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Section, { title: "\uC218\uC2E0\uC778", defaultOpen: true }, /* @__PURE__ */ React.createElement(Field, { label: "\uD559\uAD50 \uC120\uD0DD" }, /* @__PURE__ */ React.createElement(Select, { value: data.school, onChange: (v) => {
      const school = schools.find((s) => s.name === v);
      setData((d) => ({ ...d, school: v, schoolAddress: school ? school.address : "" }));
    } }, [/* @__PURE__ */ React.createElement("option", { key: "school-empty", value: "" }, "\uD559\uAD50 \uC120\uD0DD")].concat(schools.map((s) => /* @__PURE__ */ React.createElement("option", { key: s.name, value: s.name }, s.name))))), /* @__PURE__ */ React.createElement(Field, { label: "\uC8FC\uC18C" }, /* @__PURE__ */ React.createElement(Input, { value: data.schoolAddress, onChange: (v) => upd("schoolAddress", v), placeholder: "\uAC70\uB9AC, \uC6B0\uD3B8\uBC88\uD638 \uB3C4\uC2DC" }))), /* @__PURE__ */ React.createElement(Section, { title: "\uC778\uC0AC & \uB0A0\uC9DC", defaultOpen: true }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, lineHeight: 1.6, color: "var(--teal-mid)", background: "rgba(17,17,17,.04)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 } }, "\uC778\uC0AC\uB9D0\uC740 ", /* @__PURE__ */ React.createElement("strong", null, DEFAULT_SALUTATION), "\uB85C \uACE0\uC815\uB429\uB2C8\uB2E4.", /* @__PURE__ */ React.createElement("br", null), "\uB9FA\uC74C\uB9D0\uC740 ", /* @__PURE__ */ React.createElement("strong", null, DEFAULT_CLOSING), "\uB85C \uACE0\uC815\uB429\uB2C8\uB2E4.", /* @__PURE__ */ React.createElement("br", null), "\uB9FA\uC74C\uB9D0\uACFC \uC774\uB984 \uC0AC\uC774 \uBE48\uCE78\uC740 \uC190\uC11C\uBA85(Unterschrift) \uC790\uB9AC\uC785\uB2C8\uB2E4. \uCD9C\uB825\u00B7\uC6B0\uD3B8 \uC81C\uCD9C \uC2DC \uC5EC\uAE30\uC5D0 \uC0AC\uC778\uD558\uC138\uC694. PDF\u00B7\uC778\uC1C4\uBCF8\uC5D0\uB294 \uC548\uB0B4 \uBB38\uAD6C\uAC00 \uB098\uC624\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", /* @__PURE__ */ React.createElement("br", null), "\uB0A0\uC9DC\uB294 \uC624\uB298\uB85C \uB450\uAC70\uB098 \uC9C1\uC811 \uACE0\uB97C \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uC7A5\uC18C\uB294 \uB3C4\uC2DC(Ort)\uB97C \uAC00\uC838\uC635\uB2C8\uB2E4."), letterDateControls(data, setData)), /* @__PURE__ */ React.createElement(Section, { title: "\uC81C\uBAA9", defaultOpen: true }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, lineHeight: 1.6, color: "var(--teal-mid)", background: "rgba(17,17,17,.04)", border: "1px solid var(--border)", borderRadius: 10, padding: 12 } }, "\uC81C\uBAA9\uC740 \uC774\uB825\uC11C\uC758 \uC9C0\uC6D0 \uBAA9\uD45C\uC5D0 \uC788\uB294 \uACF5\uC2DD \uACFC\uC815\uBA85, \uC8FC\uC804\uACF5 / \uC545\uAE30, \uD559\uAE30 \uC815\uBCF4\uB97C \uC870\uD569\uD574 \uC790\uB3D9\uC73C\uB85C \uC785\uB825\uB429\uB2C8\uB2E4.", /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8, color: "var(--teal-dark)", fontWeight: 600 } }, makeBetreff(data) || "\uC9C0\uC6D0 \uBAA9\uD45C\uB97C \uC785\uB825\uD558\uBA74 \uC81C\uBAA9\uC774 \uB9CC\uB4E4\uC5B4\uC9D1\uB2C8\uB2E4."))), /* @__PURE__ */ React.createElement(Section, { title: "\uC9C0\uC6D0\uC11C \u2014 \uB2E8\uB77D", defaultOpen: true }, (data.anschreibenAbsatz || []).map((p, i) => /* @__PURE__ */ React.createElement(ListItem, { key: i, onRemove: () => removePara(i) }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, color: "#888", marginBottom: 4, fontWeight: 600 } }, "\uB2E8\uB77D ", i + 1), /* @__PURE__ */ React.createElement(Textarea, { value: p, onChange: (v) => updPara(i, v), rows: 5 }))), /* @__PURE__ */ React.createElement(AddBtn, { label: "\uB2E8\uB77D \uCD94\uAC00", onClick: addPara })));
  }
  window.Anschreiben = Anschreiben;
  window.AnschreibenPanel = APanel;
  window.__makeBetreff = makeBetreff;

  // cv-editor.jsx
  var { useState, useEffect, useLayoutEffect, useRef, useMemo } = React;
  var PALETTES2 = window.PALETTES;
  var CV2 = window.ComposableCV;
  var PRESETS = {
    klassisch: {
      name: "01 \xB7 \uD074\uB798\uC2DD",
      cfg: { layout: "single", typo: "garamond", palette: PALETTES2[0], photoShape: "rect", photoSize: 110, photoPos: "right", headerStyle: "underline", density: "standard", nameStyle: "caps", bodySize: 11, sidebarTone: "light" }
    },
    editorial: {
      name: "03 \xB7 \uC5D0\uB514\uD1A0\uB9AC\uC5BC",
      cfg: { layout: "single", typo: "editorial", palette: PALETTES2[1], photoShape: "circle", photoSize: 110, photoPos: "right", headerStyle: "numbered", density: "standard", nameStyle: "split", bodySize: 11, sidebarTone: "light" }
    },
    bauhaus: {
      name: "04 \xB7 \uBC14\uC6B0\uD558\uC6B0\uC2A4 / \uC2A4\uC704\uC2A4",
      cfg: { layout: "banner", typo: "bold", palette: { ...PALETTES2[3], accent: "#c8341c" }, photoShape: "rect", photoSize: 140, photoPos: "right", headerStyle: "box", density: "standard", nameStyle: "colored", bodySize: 10.5, sidebarTone: "light" }
    },
    performer: {
      name: "06 \xB7 \uC5F0\uC8FC\uC790\uD615",
      cfg: { layout: "sidebar-left", typo: "inter", palette: PALETTES2[0], photoShape: "rect", photoSize: 128, photoPos: "left", headerStyle: "caps", density: "standard", nameStyle: "big", bodySize: 10.5, sidebarTone: "dark" }
    }
  };
  var ANSCHREIBEN_PRESETS = {
    klassisch: {
      name: "01 \xB7 \uD074\uB798\uC2DD",
      cfg: { typo: "garamond", palette: PALETTES2[0], bodySize: 11, density: "standard", letterStyle: "underline" }
    },
    warm: {
      name: "02 \xB7 \uC5D0\uB514\uD1A0\uB9AC\uC5BC",
      cfg: { typo: "editorial", palette: PALETTES2[1], bodySize: 11, density: "standard", letterStyle: "leftbar" }
    },
    modern: {
      name: "03 \xB7 \uBAA8\uB358",
      cfg: { typo: "inter", palette: PALETTES2[2], bodySize: 10.5, density: "compact", letterStyle: "filled" }
    },
    minimal: {
      name: "04 \xB7 \uBBF8\uB2C8\uBA40",
      cfg: { typo: "bold", palette: PALETTES2[5], bodySize: 11, density: "roomy", letterStyle: "double" }
    }
  };
  var TABS = [
    { id: "preset", label: "\uD15C\uD50C\uB9BF" },
    { id: "layout", label: "\uB808\uC774\uC544\uC6C3" },
    { id: "typo", label: "\uC11C\uCCB4" },
    { id: "color", label: "\uC0C9\uC0C1" },
    { id: "photo", label: "\uC0AC\uC9C4" },
    { id: "header", label: "\uD5E4\uB354" },
    { id: "density", label: "\uAC04\uACA9" },
    { id: "name", label: "\uC774\uB984 \uC2A4\uD0C0\uC77C" }
  ];
  var ANSCHREIBEN_TABS = TABS.filter((t) => ["preset", "typo", "color", "density"].includes(t.id));
  function Chip({ on, onClick, children, full, title }) {
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick,
        title,
        style: {
          appearance: "none",
          cursor: "pointer",
          textAlign: "left",
          padding: "10px 12px",
          borderRadius: 10,
          border: `1.5px solid ${on ? "var(--teal)" : "var(--border)"}`,
          background: on ? "var(--teal)" : "var(--white)",
          color: on ? "var(--off-white)" : "var(--teal-dark)",
          fontSize: 12,
          fontFamily: "inherit",
          fontWeight: 500,
          width: full ? "100%" : "auto",
          display: "flex",
          alignItems: "center",
          gap: 8,
          transition: "background .15s, border-color .15s"
        }
      },
      children
    );
  }
  function FieldLabel({ children }) {
    return /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, fontWeight: 700, letterSpacing: ".08em", color: "var(--text-muted)", margin: "0 0 8px" } }, children);
  }
  function LayoutIcon({ kind }) {
    const W = 28, H = 36, fr = "var(--teal)", fill = "rgba(17,17,17,.10)";
    if (kind === "single") return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: W - 2, height: H - 2, fill: "none", stroke: fr, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "5", width: W - 10, height: "6", fill }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "14", width: W - 10, height: "2", fill }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "18", width: W - 10, height: "2", fill }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "22", width: W - 10, height: "2", fill }));
    if (kind === "sidebar-left") return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: W - 2, height: H - 2, fill: "none", stroke: fr, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: "10", height: H - 2, fill }));
    if (kind === "sidebar-right") return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: W - 2, height: H - 2, fill: "none", stroke: fr, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: W - 11, y: "1", width: "10", height: H - 2, fill }));
    return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}` }, /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: W - 2, height: H - 2, fill: "none", stroke: fr, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "1", y: "1", width: W - 2, height: "10", fill }));
  }
  function PhotoIcon({ shape }) {
    if (shape === "none") return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 22 22" }, /* @__PURE__ */ React.createElement("line", { x1: "3", y1: "3", x2: "19", y2: "19", stroke: "var(--teal)", strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("line", { x1: "19", y1: "3", x2: "3", y2: "19", stroke: "var(--teal)", strokeWidth: "1.5" }));
    const r = shape === "circle" ? 11 : shape === "rounded" ? 4 : 0;
    return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 22 22" }, /* @__PURE__ */ React.createElement("rect", { x: "2", y: "2", width: "18", height: "18", rx: r, ry: r, fill: "rgba(17,17,17,.10)", stroke: "var(--teal)", strokeWidth: "1.5" }));
  }
  function PresetThumb({ layout, sidebarDark, accent, bg, active }) {
    const W = 52, H = 66;
    const borderColor = active ? "var(--teal)" : "#ddd";
    if (layout === "banner") {
      return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: { display: "block" } }, /* @__PURE__ */ React.createElement("rect", { width: W, height: H, rx: 3, fill: bg, stroke: borderColor, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "0", width: W, height: "18", rx: 3, fill: accent }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "12", width: W, height: "6", fill: accent }), [25, 32, 39, 47, 55].filter((y) => y < H - 3).map((y) => /* @__PURE__ */ React.createElement("rect", { key: y, x: "5", y, width: W - 10, height: "3", rx: 1, fill: "#ddd" })));
    }
    if (layout === "sidebar-left") {
      const sw = 15;
      const sideColor = sidebarDark ? "#1a1714" : "#e4e0d8";
      return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: { display: "block" } }, /* @__PURE__ */ React.createElement("rect", { width: W, height: H, rx: 3, fill: bg, stroke: borderColor, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "0", width: sw, height: H, rx: 3, fill: sideColor }), /* @__PURE__ */ React.createElement("rect", { x: "0", y: "3", width: sw, height: H - 3, fill: sideColor }), /* @__PURE__ */ React.createElement("rect", { x: "2", y: "5", width: sw - 4, height: sw, rx: 2, fill: sidebarDark ? "#3c3c3c" : "#bbb" }), [26, 34, 42, 52].filter((y) => y < H - 3).map((y) => /* @__PURE__ */ React.createElement("rect", { key: y, x: sw + 5, y, width: W - sw - 9, height: "3", rx: 1, fill: "#ddd" })));
    }
    return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: { display: "block" } }, /* @__PURE__ */ React.createElement("rect", { width: W, height: H, rx: 3, fill: bg, stroke: borderColor, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "5", width: W - 10, height: "14", rx: 2, fill: accent, opacity: "0.85" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "22", width: W - 10, height: "0.8", fill: "#ccc" }), [26, 32, 38, 45, 52].filter((y) => y < H - 3).map((y) => /* @__PURE__ */ React.createElement("rect", { key: y, x: "5", y, width: W - 10, height: "3", rx: 1, fill: "#ddd" })));
  }
  var ANSCHREIBEN_THUMB_CFG = {
    klassisch: { accent: "#1a1714", bg: "#ffffff", betreffStyle: "underline" },
    warm: { accent: "#a64a1c", bg: "#fbf6ee", betreffStyle: "leftbar" },
    modern: { accent: "#2b4a7a", bg: "#ffffff", betreffStyle: "filled" },
    minimal: { accent: "#a8854a", bg: "#ffffff", betreffStyle: "double" }
  };
  function AnschreibenThumb({ accent, bg, betreffStyle, active }) {
    const W = 52, H = 66;
    const borderColor = active ? "var(--teal)" : "#ddd";
    const bodyLines = betreffStyle === "filled" ? [42, 46, 50, 54, 58] : betreffStyle === "double" ? [43, 48, 53, 58] : [41, 45, 49, 53, 57];
    return /* @__PURE__ */ React.createElement("svg", { width: W, height: H, viewBox: `0 0 ${W} ${H}`, style: { display: "block" } }, /* @__PURE__ */ React.createElement("rect", { width: W, height: H, rx: 3, fill: bg, stroke: borderColor, strokeWidth: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "5", width: "22", height: "2.5", rx: 0.8, fill: accent, opacity: "0.8" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "9", width: "17", height: "1.8", rx: 0.8, fill: "#ccc" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "12", width: "19", height: "1.8", rx: 0.8, fill: "#ccc" }), /* @__PURE__ */ React.createElement("rect", { x: W - 20, y: "18", width: "15", height: "1.8", rx: 0.8, fill: "#bbb" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "23", width: "21", height: "1.8", rx: 0.8, fill: "#ccc" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "26", width: "17", height: "1.8", rx: 0.8, fill: "#ccc" }), betreffStyle === "underline" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("rect", { x: "5", y: "32", width: W - 10, height: "2.5", rx: 0.8, fill: "#ddd" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "35", width: W - 10, height: "0.8", fill: accent })), betreffStyle === "filled" && /* @__PURE__ */ React.createElement("rect", { x: "5", y: "31", width: W - 10, height: "5.5", rx: 1.5, fill: accent }), betreffStyle === "leftbar" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("rect", { x: "5", y: "30", width: "2.5", height: "8", rx: 0.8, fill: accent }), /* @__PURE__ */ React.createElement("rect", { x: "10", y: "31.5", width: W - 16, height: "2.5", rx: 0.8, fill: "#ccc", opacity: "0.7" }), /* @__PURE__ */ React.createElement("rect", { x: "10", y: "35", width: W - 22, height: "2", rx: 0.8, fill: "#ccc", opacity: "0.4" })), betreffStyle === "double" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("rect", { x: "5", y: "31", width: W - 10, height: "0.8", fill: accent }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "33.5", width: W - 10, height: "3", rx: 0.8, fill: "#ddd" }), /* @__PURE__ */ React.createElement("rect", { x: "5", y: "37.5", width: W - 10, height: "0.8", fill: accent })), bodyLines.filter((y) => y < H - 3).map((y) => /* @__PURE__ */ React.createElement("rect", { key: y, x: "5", y, width: W - 10, height: "2.2", rx: 0.8, fill: "#ddd" })));
  }
  var PRESET_THUMB_CFG = {
    klassisch: { layout: "single", sidebarDark: false, accent: "#1a1714", bg: "#fdfcf9" },
    editorial: { layout: "single", sidebarDark: false, accent: "#a64a1c", bg: "#fbf6ee" },
    bauhaus: { layout: "banner", sidebarDark: false, accent: "#c8341c", bg: "#ffffff" },
    performer: { layout: "sidebar-left", sidebarDark: true, accent: "#4a6a5a", bg: "#ffffff" }
  };
  function PresetGrid({ entries, thumbCfgMap, ThumbComp, activeId, onApply }) {
    return /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, entries.map(([id, p]) => {
      const tc = thumbCfgMap[id] || {};
      const active = id === activeId;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: id,
          onClick: () => onApply(id),
          style: {
            appearance: "none",
            cursor: "pointer",
            padding: "8px 8px 7px",
            borderRadius: 10,
            border: `2px solid ${active ? "var(--teal)" : "var(--border)"}`,
            background: active ? "rgba(17,17,17,.07)" : "var(--white)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 7,
            transition: "border-color .15s, background .15s",
            fontFamily: "inherit"
          }
        },
        /* @__PURE__ */ React.createElement(ThumbComp, { ...tc, active }),
        /* @__PURE__ */ React.createElement("div", { style: {
          fontSize: 11,
          fontWeight: 600,
          lineHeight: 1.3,
          textAlign: "center",
          color: active ? "var(--teal)" : "var(--teal-dark)"
        } }, p.name)
      );
    }));
  }
  function PresetTab({ cfg, set, applyPreset, activePresetId, activeAnschreibenPresetId, doc }) {
    if (doc === "anschreiben") {
      return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC9C0\uC6D0\uC11C \uC2A4\uD0C0\uC77C \uD15C\uD50C\uB9BF"), /* @__PURE__ */ React.createElement(
        PresetGrid,
        {
          entries: Object.entries(ANSCHREIBEN_PRESETS),
          thumbCfgMap: ANSCHREIBEN_THUMB_CFG,
          ThumbComp: AnschreibenThumb,
          activeId: activeAnschreibenPresetId,
          onApply: applyPreset
        }
      ), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 20, fontSize: 11, color: "#888", lineHeight: 1.55 } }, "\uC11C\uCCB4\xB7\uC0C9\uC0C1\xB7\uC5EC\uBC31\uB9CC \uBCC0\uACBD\uB429\uB2C8\uB2E4. \uC544\uB798 \uD0ED\uC5D0\uC11C \uCD94\uAC00\uB85C \uC870\uD569\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."));
    }
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC774\uB825\uC11C \uC2A4\uD0C0\uC77C \uD15C\uD50C\uB9BF"), /* @__PURE__ */ React.createElement(
      PresetGrid,
      {
        entries: Object.entries(PRESETS),
        thumbCfgMap: PRESET_THUMB_CFG,
        ThumbComp: PresetThumb,
        activeId: activePresetId,
        onApply: applyPreset
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 20, fontSize: 11, color: "#888", lineHeight: 1.55 } }, "\uD15C\uD50C\uB9BF\uC744 \uC120\uD0DD\uD55C \uD6C4 \uC544\uB798 \uD0ED\uC5D0\uC11C \uC790\uC720\uB86D\uAC8C \uC870\uD569\uD558\uC138\uC694. \uBAA8\uB4E0 \uC635\uC158\uC740 \uB3C5\uB9BD\uC801\uC73C\uB85C \uC791\uB3D9\uD569\uB2C8\uB2E4 \u2014 04\uC758 \uB808\uC774\uC544\uC6C3, 03\uC758 \uC11C\uCCB4, 01\uC758 \uC0C9\uC0C1\uC744 \uC870\uD569\uD574\uB3C4 \uB429\uB2C8\uB2E4."));
  }
  function LayoutTab({ cfg, set }) {
    const opts = [
      { id: "single", label: "\uB2E8\uC5F4" },
      { id: "sidebar-left", label: "\uC88C\uCE21 \uC0AC\uC774\uB4DC\uBC14" },
      { id: "sidebar-right", label: "\uC6B0\uCE21 \uC0AC\uC774\uB4DC\uBC14" },
      { id: "banner", label: "\uC0C1\uB2E8 \uBC30\uB108" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uAE30\uBCF8 \uB808\uC774\uC544\uC6C3"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, opts.map((o) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: o.id,
        onClick: () => set({ layout: o.id }),
        style: {
          cursor: "pointer",
          padding: "12px 10px",
          borderRadius: 10,
          border: `1.5px solid ${cfg.layout === o.id ? "var(--teal)" : "var(--border)"}`,
          background: cfg.layout === o.id ? "rgba(200,255,46,.35)" : "var(--white)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          fontFamily: "inherit",
          fontSize: 11,
          color: "var(--teal-dark)"
        }
      },
      /* @__PURE__ */ React.createElement(LayoutIcon, { kind: o.id }),
      /* @__PURE__ */ React.createElement("span", null, o.label)
    ))), (cfg.layout === "sidebar-left" || cfg.layout === "sidebar-right") && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 18 } }, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC0AC\uC774\uB4DC\uBC14 \uC0C9\uC870"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(Chip, { on: cfg.sidebarTone === "light", onClick: () => set({ sidebarTone: "light" }) }, "\uBC1D\uAC8C"), /* @__PURE__ */ React.createElement(Chip, { on: cfg.sidebarTone === "dark", onClick: () => set({ sidebarTone: "dark" }) }, "\uC5B4\uB461\uAC8C"))));
  }
  function TypoTab({ cfg, set }) {
    const fonts = [
      { id: "garamond", label: "EB Garamond", hint: "\uACE0\uC804\uC801 \xB7 \uACA9\uC2DD" },
      { id: "inter", label: "Inter", hint: "\uD604\uB300\uC801 \xB7 \uBBF8\uB2C8\uBA40" },
      { id: "editorial", label: "Playfair + Source", hint: "\uC5D0\uB514\uD1A0\uB9AC\uC5BC \xB7 \uB300\uB2F4" },
      { id: "bold", label: "Inter Bold", hint: "\uAC15\uB82C\uD55C \xB7 \uC2A4\uC704\uC2A4\uC2DD" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC11C\uCCB4"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, fonts.map((f) => /* @__PURE__ */ React.createElement(Chip, { key: f.id, full: true, on: cfg.typo === f.id, onClick: () => set({ typo: f.id }) }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: window.TYPO[f.id].head, fontSize: 14, fontWeight: window.TYPO[f.id].headWeight, flex: 1 } }, f.label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, opacity: 0.65 } }, f.hint)))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 22 } }, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uBCF8\uBB38 \uD06C\uAE30 \u2014 ", cfg.bodySize.toFixed(1), " pt"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min: "9.5",
        max: "11.5",
        step: "0.5",
        value: cfg.bodySize,
        onChange: (e) => set({ bodySize: parseFloat(e.target.value) }),
        style: { width: "100%", accentColor: "var(--teal)" }
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10, color: "#888", marginTop: 4 } }, /* @__PURE__ */ React.createElement("span", null, "\uCD18\uCD18"), /* @__PURE__ */ React.createElement("span", null, "\uD45C\uC900"), /* @__PURE__ */ React.createElement("span", null, "\uC5EC\uC720"))));
  }
  function ColorTab({ cfg, set }) {
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uCD94\uCC9C \uD314\uB808\uD2B8"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, PALETTES2.map((p) => {
      const on = cfg.palette.id === p.id;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: p.id,
          onClick: () => set({ palette: p }),
          style: {
            cursor: "pointer",
            padding: 8,
            borderRadius: 10,
            border: `1.5px solid ${on ? "var(--teal)" : "var(--border)"}`,
            background: on ? "rgba(200,255,46,.35)" : "var(--white)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            fontFamily: "inherit",
            textAlign: "left"
          }
        },
        /* @__PURE__ */ React.createElement("div", { style: { display: "flex", height: 24, borderRadius: 4, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, background: p.bg, borderLeft: "1px solid rgba(0,0,0,.05)" } }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, background: p.soft } }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, background: p.accent } }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, background: p.ink } })),
        /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, color: "var(--teal-dark)" } }, p.name)
      );
    })), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 20 } }, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC9C1\uC811 \uC870\uC815"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, /* @__PURE__ */ React.createElement(ColorRow, { label: "\uAC15\uC870\uC0C9", value: cfg.palette.accent, onChange: (v) => set({ palette: { ...cfg.palette, accent: v, id: "custom" } }) }), /* @__PURE__ */ React.createElement(ColorRow, { label: "\uD14D\uC2A4\uD2B8", value: cfg.palette.ink, onChange: (v) => set({ palette: { ...cfg.palette, ink: v, id: "custom" } }) }), /* @__PURE__ */ React.createElement(ColorRow, { label: "\uBC30\uACBD", value: cfg.palette.bg, onChange: (v) => set({ palette: { ...cfg.palette, bg: v, id: "custom" } }) })), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, fontSize: 10.5, color: "#888", lineHeight: 1.5 } }, "\uCC38\uACE0: \uBC1D\uC740 \uBC30\uACBD + \uC9C4\uD55C \uD14D\uC2A4\uD2B8 \uC870\uD569\uC774 \uD751\uBC31 \uC778\uC1C4 \uC2DC \uAC00\uC7A5 \uC798 \uB098\uC635\uB2C8\uB2E4.")));
  }
  function ColorRow({ label, value, onChange }) {
    return /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--teal-dark)" } }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, label), /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "ui-monospace, monospace", fontSize: 10.5, color: "#888" } }, value.toUpperCase()), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "color",
        value,
        onChange: (e) => onChange(e.target.value),
        style: { width: 32, height: 28, padding: 0, border: "1.5px solid rgba(0,0,0,.12)", borderRadius: 6, background: "#fff", cursor: "pointer" }
      }
    ));
  }
  function PhotoTab({ cfg, set }) {
    const shapes = [
      { id: "rect", label: "\uC9C1\uC0AC\uAC01\uD615" },
      { id: "rounded", label: "\uB465\uADFC \uBAA8\uC11C\uB9AC" },
      { id: "circle", label: "\uC6D0\uD615" },
      { id: "none", label: "\uC0AC\uC9C4 \uC5C6\uC74C" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uD615\uD0DC"), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 } }, shapes.map((s) => {
      const on = cfg.photoShape === s.id;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: s.id,
          onClick: () => set({ photoShape: s.id }),
          style: {
            cursor: "pointer",
            padding: "10px 12px",
            borderRadius: 10,
            border: `1.5px solid ${on ? "var(--teal)" : "var(--border)"}`,
            background: on ? "rgba(200,255,46,.35)" : "var(--white)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "inherit",
            fontSize: 12,
            color: "var(--teal-dark)"
          }
        },
        /* @__PURE__ */ React.createElement(PhotoIcon, { shape: s.id }),
        /* @__PURE__ */ React.createElement("span", null, s.label)
      );
    })), cfg.photoShape !== "none" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { marginTop: 22 } }, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uD06C\uAE30 \u2014 ", cfg.photoSize, "px"), /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "range",
        min: "80",
        max: cfg.layout && String(cfg.layout).startsWith("sidebar") ? "160" : "180",
        step: "4",
        value: Math.min(cfg.photoSize, cfg.layout && String(cfg.layout).startsWith("sidebar") ? 160 : 180),
        onChange: (e) => set({ photoSize: parseInt(e.target.value) }),
        style: { width: "100%", accentColor: "var(--teal)" }
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 22 } }, /* @__PURE__ */ React.createElement(FieldLabel, null, "위치"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(Chip, { on: cfg.photoPos === "left", onClick: () => set({ photoPos: "left" }) }, "왼쪽"), /* @__PURE__ */ React.createElement(Chip, { on: cfg.photoPos === "right", onClick: () => set({ photoPos: "right" }) }, "오른쪽")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 6, fontSize: 10, color: "#888" } }, "(사이드바에서는 사진이 칸 안에 맞춰 줄어듭니다)")), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 20, fontSize: 10.5, color: "#888", lineHeight: 1.5 } }, "사진 영역은 항상 예약되어 있으며, '사진 없음' 선택 시 해당 영역이 숨겨집니다.")));
  }
  function HeaderTab({ cfg, set }) {
    const opts = [
      { id: "underline", label: "\uBC11\uC904", hint: "\uACE0\uC804\uC801" },
      { id: "caps", label: "\uB300\uBB38\uC790 \uAC04\uACA9", hint: "\uBBF8\uB2C8\uBA40" },
      { id: "numbered", label: "\uB85C\uB9C8\uC790 \uBC88\uD638", hint: "\uC5D0\uB514\uD1A0\uB9AC\uC5BC" },
      { id: "box", label: "\uBC88\uD638 \uBE14\uB85D", hint: "\uC2A4\uC704\uC2A4\uC2DD" },
      { id: "plain", label: "\uB2E8\uC21C", hint: "\uC911\uB9BD" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC139\uC158 \uD5E4\uB354"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, opts.map((o) => /* @__PURE__ */ React.createElement(Chip, { key: o.id, full: true, on: cfg.headerStyle === o.id, onClick: () => set({ headerStyle: o.id }) }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, o.label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, opacity: 0.65 } }, o.hint)))));
  }
  function DensityTab({ cfg, set }) {
    const opts = [
      { id: "compact", label: "\uCD18\uCD18", hint: "\uB0B4\uC6A9 \uB9CE\uAC8C \xB7 \uAC04\uACA9 \uC881\uAC8C" },
      { id: "standard", label: "\uD45C\uC900", hint: "\uADE0\uD615" },
      { id: "roomy", label: "\uC5EC\uC720", hint: "\uC5EC\uBC31 \uB9CE\uAC8C \xB7 \uB0B4\uC6A9 \uC801\uAC8C" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC5EC\uBC31 \uBC00\uB3C4"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, opts.map((o) => /* @__PURE__ */ React.createElement(Chip, { key: o.id, full: true, on: cfg.density === o.id, onClick: () => set({ density: o.id }) }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, o.label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, opacity: 0.65 } }, o.hint)))));
  }
  function NameTab({ cfg, set }) {
    const opts = [
      { id: "big", label: "\uD06C\uAC8C \xB7 \uD55C \uC904", hint: "\uD604\uB300\uC801" },
      { id: "split", label: "\uC774\uB984 / \uC131 \uBD84\uB9AC", hint: "\uC5D0\uB514\uD1A0\uB9AC\uC5BC" },
      { id: "caps", label: "\uB300\uBB38\uC790 \uAC04\uACA9", hint: "\uACE0\uC804\uC801" },
      { id: "colored", label: "\uB450 \uAC00\uC9C0 \uC0C9", hint: "\uC2A4\uC704\uC2A4\uC2DD" },
      { id: "caption", label: "\uCC55\uD130 \uC81C\uBAA9", hint: "\uCC28\uBD84\uD55C" }
    ];
    return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(FieldLabel, null, "\uC774\uB984 \uD45C\uC2DC \uBC29\uC2DD"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, opts.map((o) => /* @__PURE__ */ React.createElement(Chip, { key: o.id, full: true, on: cfg.nameStyle === o.id, onClick: () => set({ nameStyle: o.id }) }, /* @__PURE__ */ React.createElement("span", { style: { flex: 1 } }, o.label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, opacity: 0.65 } }, o.hint)))));
  }
  function requiredItems(data) {
    return [
      { key: "firstName", label: "\uC774\uB984", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.firstName || "").trim() },
      { key: "lastName", label: "\uC131", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.lastName || "").trim() },
      { key: "birth", label: "\uC0DD\uB144\uC6D4\uC77C", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.birthDay && data.birthMonth && data.birthYear && parseInt(data.birthDay, 10) <= daysInMonth(data.birthMonth, data.birthYear)) },
      { key: "birthPlace", label: "\uCD9C\uC0DD\uC9C0", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.birthPlace || "").trim() },
      { key: "nationality", label: "\uAD6D\uC801", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.nationality || "").trim() },
      { key: "street", label: "\uAC70\uB9AC", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.street || "").trim() },
      { key: "postalCode", label: "\uC6B0\uD3B8\uBC88\uD638", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.postalCode || "").trim() },
      { key: "city", label: "\uB3C4\uC2DC (Ort)", section: "\uC778\uC801\uC0AC\uD56D", done: !!(data.city || "").trim() },
      { key: "email", label: "\uC774\uBA54\uC77C", section: "\uC778\uC801\uC0AC\uD56D", done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((data.email || "").trim()) },
      { key: "phone", label: "\uC804\uD654\uBC88\uD638", section: "\uC778\uC801\uC0AC\uD56D", done: ((data.phone || "").replace(/\D/g, "").length >= 6) },
      { key: "school", label: "\uC9C0\uC6D0 \uD559\uAD50", section: "\uC9C0\uC6D0\uBAA9\uD45C", done: !!(data.school || "").trim() },
      { key: "schoolAddress", label: "\uD559\uAD50 \uC8FC\uC18C", section: "\uC9C0\uC6D0\uBAA9\uD45C", done: !!(data.schoolAddress || "").trim() },
      { key: "applicationSemester", label: "\uC9C0\uC6D0 \uD559\uAE30", section: "\uC9C0\uC6D0\uBAA9\uD45C", done: !!(data.applicationSemester || "").trim() },
      { key: "degree", label: "\uC9C0\uC6D0 \uD559\uC704", section: "\uC9C0\uC6D0\uBAA9\uD45C", done: !!(data.degree || "").trim() },
      { key: "instrument", label: "\uC9C0\uC6D0 \uC804\uACF5 / \uC545\uAE30", section: "\uC9C0\uC6D0\uBAA9\uD45C", done: !!(data.instrument || "").trim() }
    ];
  }
  window.requiredItems = requiredItems;
  function contentCounts(data) {
    const required = requiredItems(data);
    const commonDone = required.filter((item) => item.done).length;
    const cvCount = (data.ausbildung || []).length + (data.wettbewerbe || []).length + (data.buehne || []).length + (data.meisterkurse || []).length + (data.sprachen || []).length + (data.repertoire || []).length;
    const letterCount = (data.anschreibenAbsatz || []).filter((p) => (p || "").trim()).length;
    return {
      required,
      commonDone,
      commonTotal: required.length,
      cvCount,
      letterCount,
      missing: required.filter((item) => !item.done)
    };
  }
  function missingFor(data, targetDoc) {
    const missing = contentCounts(data).missing.slice();
    if (targetDoc === "anschreiben" || targetDoc === "packet") {
      const letterCount = (data.anschreibenAbsatz || []).filter((p) => (p || "").trim()).length;
      if (!letterCount) missing.push({ key: "letter", label: "\uC9C0\uC6D0\uC11C \uBCF8\uBB38", section: "\uC9C0\uC6D0\uC11C", done: false });
    }
    return missing;
  }
  function progressTone(percent) {
    // 고진행률에서 빨강은 불안만 키운다. 저장 불가·위험만 경고색.
    if (percent >= 100) return "var(--teal)";
    if (percent >= 60) return "var(--teal)";
    if (percent >= 30) return "#9a6b2f";
    return "#b84040";
  }
  function nextActionFor(data, targetDoc) {
    const missing = missingFor(data, targetDoc);
    if (!missing.length) return null;
    const m = missing[0];
    const phrases = {
      firstName: "이름(Vorname) 입력하기",
      lastName: "성(Nachname) 입력하기",
      birth: "생년월일 입력하기",
      birthPlace: "출생지 입력하기",
      nationality: "국적 입력하기",
      street: "거리 주소 입력하기",
      postalCode: "우편번호 입력하기",
      city: "도시(Ort) 입력하기",
      email: "이메일 확인하기",
      phone: "전화번호 입력하기",
      school: "지원 학교 고르기",
      schoolAddress: "학교 주소 확인하기",
      applicationSemester: "지원 학기 고르기",
      degree: "지원 학위 고르기",
      instrument: "전공/악기 고르기",
      letter: "지원서 본문 쓰기"
    };
    return { ...m, phrase: phrases[m.key] || (m.label + " 입력하기") };
  }
  function focusFirstGap(item) {
    // CTA가 가리키는 첫 빈칸으로 키보드/시선 이동
    window.setTimeout(() => {
      const root = document.querySelector(".cv-editor-panel");
      if (!root) return;
      if (item && item.key === "letter") {
        const ta = root.querySelector("textarea");
        if (ta) { ta.focus(); ta.scrollIntoView({ block: "center", behavior: "smooth" }); }
        return;
      }
      const prefer = item && item.key ? root.querySelector(`[data-field="${item.key}"], [name="${item.key}"], #${item.key}`) : null;
      const el = prefer || root.querySelector("input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled])");
      if (el && typeof el.focus === "function") {
        el.focus();
        el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }, 60);
  }
  function CompletionStrip({ data }) {
    const stats = contentCounts(data);
    const percent = Math.round(stats.commonDone / stats.commonTotal * 100);
    const tone = progressTone(percent);
    // 얇은 진행만 — 숫자·퍼센트 경쟁 줄이기
    return /* @__PURE__ */ React.createElement("div", { className: "cv-progress-strip", role: "progressbar", "aria-valuenow": percent, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": `필수 ${stats.commonDone}/${stats.commonTotal}`, style: { padding: "6px 16px", borderBottom: "1px solid var(--border)", background: "rgba(17,17,17,.02)", display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, fontWeight: 700, letterSpacing: 0, color: "var(--teal-mid)", whiteSpace: "nowrap" } }, `필수 ${stats.commonTotal}개 중 ${stats.commonDone}개`), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, height: 3, borderRadius: 999, background: "rgba(17,17,17,.08)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: {
      width: `${percent}%`,
      height: "100%",
      background: tone,
      borderRadius: 999,
      transition: "width .35s, background .35s"
    } })));
  }
  function MissingBanner({ data }) {
    return null;
  }
  function StepNav({ scope, setScope, setDoc, data }) {
    const stats = contentCounts(data);
    const letterOk = (data.anschreibenAbsatz || []).some((p) => (p || "").trim());
    const reviewReady = stats.commonDone === stats.commonTotal && letterOk;
    const steps = [
      { id: "common", label: "공통", hint: stats.commonDone ? `${stats.commonDone}개` : "비어 있음", doc: null, ok: stats.commonDone === stats.commonTotal },
      { id: "cv", label: "이력서", hint: stats.cvCount ? `${stats.cvCount}개` : "비어 있음", doc: "cv", ok: stats.cvCount > 0 },
      { id: "anschreiben", label: "지원서", hint: letterOk ? "작성됨" : "비어 있음", doc: "anschreiben", ok: letterOk },
      { id: "review", label: "확인", hint: reviewReady ? "남음 0" : "다시 보기", doc: null, ok: reviewReady }
    ];
    return /* @__PURE__ */ React.createElement("div", { className: "cv-step-nav", role: "tablist", "aria-label": "작성 단계" }, steps.map((step, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: step.id,
        type: "button",
        role: "tab",
        title: `${step.label} · ${step.hint}`,
        "aria-selected": scope === step.id,
        "aria-current": scope === step.id ? "step" : undefined,
        onClick: () => {
          setScope(step.id);
          if (step.doc) setDoc(step.doc);
        },
        style: {
          cursor: "pointer",
          padding: "5px 8px",
          borderRadius: 999,
          border: scope === step.id ? "1px solid var(--teal)" : "1px solid transparent",
          background: scope === step.id ? "rgba(17,17,17,.08)" : "transparent",
          color: scope === step.id ? "var(--teal-dark)" : "#777777",
          fontSize: 11,
          fontFamily: "inherit",
          fontWeight: 700,
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          whiteSpace: "nowrap",
          flex: "0 1 auto"
        }
      },
      /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true", style: { width: 15, height: 15, borderRadius: 999, flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 9, background: step.ok ? "var(--teal)" : "rgba(17,17,17,.1)", color: step.ok ? "#fff" : "#777777" } }, step.ok ? "✓" : String(i + 1)),
      /* @__PURE__ */ React.createElement("span", null, step.label),
      /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, fontWeight: 600, opacity: 0.8 } }, step.hint)
    )));
  }
  function ReviewPanel({ data, setScope, setDoc }) {
    const stats = contentCounts(data);
    const betreff = window.__makeBetreff ? window.__makeBetreff(data) : "";
    const letterOk = (data.anschreibenAbsatz || []).some((p) => (p || "").trim());
    const checks = [
      { ok: !stats.missing.length, title: "필수 인적·지원 정보", detail: stats.missing.length ? `다음: ${stats.missing[0].label}` : "완료", go: () => setScope("common") },
      { ok: stats.cvCount > 0, title: "이력서 섹션", detail: stats.cvCount ? `${stats.cvCount}개 항목` : "학력·연주 추가", go: () => { setScope("cv"); if (setDoc) setDoc("cv"); } },
      { ok: letterOk, title: "지원서 단락", detail: letterOk ? "본문 있음" : "본문 작성", go: () => { setScope("anschreiben"); if (setDoc) setDoc("anschreiben"); } },
      { ok: !!betreff, title: "Betreff (제목)", detail: betreff || "학위·악기·학기 입력 시 자동 생성", go: () => setScope("common") },
      { ok: !!(data.city || "").trim(), title: "Ort / 날짜", detail: (data.city || "").trim() ? `${data.city}, 시스템 날짜` : "도시(Ort) 입력", go: () => setScope("common") },
      { ok: !!(data.firstName || "").trim() && !!(data.lastName || "").trim(), title: "독일어 이름 표기", detail: [data.firstName, data.lastName].filter(Boolean).join(" ") || "Vorname / Nachname", go: () => setScope("common") }
    ];
    return /* @__PURE__ */ React.createElement(
      "div",
      { style: { paddingTop: 6 } },
      /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 800, color: "var(--teal-dark)" } }, "제출 전 체크리스트"),
      /* @__PURE__ */ React.createElement(
        "div",
        { style: { marginTop: 8, border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", background: "var(--white)" } },
        checks.map((row, i) => /* @__PURE__ */ React.createElement(
          "div",
          { key: row.title, style: { padding: "12px 14px", borderTop: i ? "1px solid var(--border)" : "none", display: "grid", gridTemplateColumns: "28px 1fr auto", gap: 10, alignItems: "center" } },
          /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 800, color: row.ok ? "var(--teal)" : "#9a6b2f" } }, row.ok ? "✓" : "·"),
          /* @__PURE__ */ React.createElement(
            "div",
            null,
            /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--teal-dark)" } }, row.title),
            /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "#777777", marginTop: 2, lineHeight: 1.4 } }, row.detail)
          ),
          /* @__PURE__ */ React.createElement("button", { type: "button", onClick: row.go, style: { cursor: "pointer", padding: "6px 10px", borderRadius: 999, border: "1px solid var(--border)", background: "var(--white)", color: "var(--teal)", fontSize: 11, fontFamily: "inherit", fontWeight: 700 } }, "수정")
        ))
      )
    );
  }

  function ApplicationSummary({ data }) {
    const pieces = [
      data.school,
      data.degree,
      data.instrument ? `Hauptfach ${data.instrument}` : "",
      data.applicationSemester
    ].filter(Boolean);
    let hint = "";
    try {
      const uni = data.school && window.__UNI_BY_DE && (window.__UNI_BY_DE[data.school] || Object.values(window.__UNI_BY_DE).find((u) => u.name_de === data.school || u.name === data.school));
      if (uni) {
        const dl = uni.deadline_winter || "미확인";
        const lang = uni.lang_level || "미확인";
        hint = `겨울 마감 ${dl} · 언어 ${lang}`;
      }
    } catch (_) {}
    if (!pieces.length) return null;
    return /* @__PURE__ */ React.createElement("div", { className: "cv-app-summary", style: { padding: "8px 16px", borderBottom: "1px solid var(--border)", background: "rgba(17,17,17,.03)", color: "#777777", fontSize: 12, lineHeight: 1.45, fontWeight: 600, letterSpacing: 0 } }, pieces.join(" · "), hint ? /* @__PURE__ */ React.createElement("span", { style: { display: "block", marginTop: 2, fontWeight: 500 } }, hint) : null);
  }
function ExportConfirmModal({ targetDoc, data, unlocked, onCancel, onConfirm, exporting }) {
    if (!targetDoc) return null;
    const title = targetDoc === "packet" ? "\uC9C0\uC6D0 \uD328\uD0A4\uC9C0 \uC800\uC7A5" : targetDoc === "cv" ? "\uC774\uB825\uC11C PDF \uC800\uC7A5" : "\uC9C0\uC6D0\uC11C PDF \uC800\uC7A5";
    const _pfx = [data.lastName, data.firstName].filter((s) => (s || "").trim()).map((s) => s.trim()).join("_");
    const _fname = targetDoc === "cv" ? _pfx ? `${_pfx}_Lebenslauf.pdf` : "Lebenslauf.pdf" : targetDoc === "packet" ? `${_pfx ? _pfx + "_" : ""}Lebenslauf.pdf + ${_pfx ? _pfx + "_" : ""}Anschreiben.pdf` : _pfx ? `${_pfx}_Anschreiben.pdf` : "Anschreiben.pdf";
    const rows = [
      ["\uD30C\uC77C\uBA85", _fname],
      ["\uD559\uAD50", data.school || "\uBE44\uC5B4 \uC788\uC74C"],
      ["\uC8FC\uC18C", data.schoolAddress || "\uBE44\uC5B4 \uC788\uC74C"],
      ["\uC9C0\uC6D0 \uD559\uAE30", data.applicationSemester || "\uBE44\uC5B4 \uC788\uC74C"],
      ["\uC9C0\uC6D0 \uC804\uACF5", data.instrument ? `Hauptfach ${data.instrument}` : "\uBE44\uC5B4 \uC788\uC74C"],
      ["\uC6CC\uD130\uB9C8\uD06C", unlocked ? "\uC81C\uAC70\uB428" : "\uD3EC\uD568\uB428"]
    ];
    return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, zIndex: 500, background: "rgba(17,17,17,.32)", display: "flex", alignItems: "center", justifyContent: "center", padding: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { width: "min(420px, 100%)", borderRadius: 14, background: "var(--white)", boxShadow: "0 24px 60px rgba(17,17,17,.22)", border: "1px solid var(--border)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { padding: "16px 18px", borderBottom: "1px solid var(--border)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 16, fontWeight: 800, color: "var(--teal-dark)" } }, title), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 4, fontSize: 11.5, color: "var(--teal-mid)", lineHeight: 1.45 } }, "\uC800\uC7A5 \uC804\uC5D0 \uC9C0\uC6D0 \uC815\uBCF4\uC640 \uC6CC\uD130\uB9C8\uD06C \uC0C1\uD0DC\uB97C \uD655\uC778\uD558\uC138\uC694.")), /* @__PURE__ */ React.createElement("div", { style: { padding: 18 } }, rows.map(([label, value]) => /* @__PURE__ */ React.createElement("div", { key: label, style: { display: "grid", gridTemplateColumns: "82px 1fr", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(17,17,17,.08)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--teal-mid)" } }, label), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--teal-dark)", lineHeight: 1.4 } }, value)))), /* @__PURE__ */ React.createElement("div", { style: { padding: "14px 18px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "flex-end", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { onClick: onCancel, disabled: exporting, style: { cursor: "pointer", padding: "9px 13px", borderRadius: 999, border: "1.5px solid var(--border)", background: "var(--white)", color: "var(--teal)", fontSize: 12, fontFamily: "inherit", fontWeight: 700 } }, "\uCDE8\uC18C"), /* @__PURE__ */ React.createElement("button", { onClick: onConfirm, disabled: exporting, style: { cursor: "pointer", padding: "9px 14px", borderRadius: 999, border: "none", background: "var(--teal)", color: "var(--off-white)", fontSize: 12, fontFamily: "inherit", fontWeight: 800 } }, exporting ? "\uC800\uC7A5 \uC911..." : "\uD655\uC778 \uD6C4 \uC800\uC7A5"))));
  }
// 화면 미리보기 전용. PDF로 캡처하는 쪽에는 붙이지 않는다.
function Watermark() {
  // 화면 미리보기 전용 — 얇고 낮은 대비로 캡처 방지. PDF(export)에는 없음.
  return React.createElement("div", {
    className: "cv-wm",
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      zIndex: 20,
      pointerEvents: "none",
      overflow: "hidden",
      userSelect: "none"
    }
  },
    React.createElement("div", { className: "cv-wm-badge" }, "PREVIEW"),
    React.createElement("div", { className: "cv-wm-diag" },
      React.createElement("span", { className: "cv-wm-word" }, "HZ443"),
      React.createElement("span", { className: "cv-wm-sub" }, "SCREEN PREVIEW · NOT FOR SUBMISSION")
    )
  );
}
  // 용지는 항상 A4 한 장. 내용이 길면 폭을 조금 넓혀 줄바꿈을 다시 잡고, 통째로 줄여 한 장에 맞춘다.
  function DocumentPage({ doc, cfg, data, watermark, onFitChange, onPaperClick }) {
    const bodyRef = useRef(null);
    const shellRef = useRef(null);
    const [fit, setFit] = useState(1);
    const [layoutW, setLayoutW] = useState(794);
    function measureFit() {
      const el = bodyRef.current;
      const shell = shellRef.current;
      if (!el || !shell) return;
      // 1) 기본 A4 폭으로 높이 측정
      shell.style.width = "794px";
      void el.offsetHeight;
      let next = Math.min(1, 1123 / Math.max(1, el.scrollHeight));
      // 2) 줄어들면 폭을 늘려 다시 줄바꿈 → 오른쪽 여백 없이 용지를 채운다
      if (next < 1) {
        shell.style.width = 794 / next + "px";
        void el.offsetHeight;
        next = Math.min(1, 1123 / Math.max(1, el.scrollHeight));
      }
      const nextW = next < 1 ? 794 / next : 794;
      shell.style.width = nextW + "px";
      setFit((prev) => Math.abs(prev - next) < 0.001 ? prev : next);
      setLayoutW((prev) => Math.abs(prev - nextW) < 0.5 ? prev : nextW);
      if (onFitChange) onFitChange(next);
    }
    useLayoutEffect(() => {
      measureFit();
    }, [doc, cfg, data]);
    useEffect(() => {
      const el = bodyRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(() => measureFit());
      ro.observe(el);
      return () => ro.disconnect();
    }, [doc, cfg, data]);
    const isEmpty = !(data.firstName || "").trim() && !(data.lastName || "").trim();
    return /* @__PURE__ */ React.createElement("div", {
      className: "cv-paper",
      onClick: onPaperClick || undefined,
      style: { width: 794, height: 1123, minHeight: 1123, maxHeight: 1123, position: "relative", background: "#ffffff", overflow: "hidden", boxSizing: "border-box", cursor: onPaperClick ? "pointer" : "default" }
    }, /* @__PURE__ */ React.createElement("div", { ref: shellRef, style: { transform: `scale(${fit})`, transformOrigin: "top left", width: layoutW } }, /* @__PURE__ */ React.createElement("div", { ref: bodyRef }, doc === "cv" ? /* @__PURE__ */ React.createElement(CV2, { cfg, data }) : /* @__PURE__ */ React.createElement(window.Anschreiben, { cfg, data }))), watermark ? /* @__PURE__ */ React.createElement(Watermark, null) : null, isEmpty && watermark ? /* @__PURE__ */ React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 48,
        background: "linear-gradient(180deg, rgba(255,255,255,.55), rgba(255,255,255,.82))",
        pointerEvents: "none",
        zIndex: 5
      }
    }, /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", maxWidth: 340 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 800, color: "var(--teal-dark)", marginBottom: 8 } }, "서류 미리보기"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12.5, lineHeight: 1.55, color: "#777777" } }, "왼쪽에서 이름만 적어도 바로 반영됩니다."))) : null);
  }
  function emptyCvData() {
    return {
      ...window.CV_DATA,
      firstName: "",
      lastName: "",
      birthDay: "",
      birthMonth: "",
      birthYear: "",
      birthDate: "",
      born: "",
      birthPlace: "",
      nationality: "",
      street: "",
      postalCode: "",
      city: "",
      address: "",
      ort: "",
      email: "",
      phone: "",
      school: "",
      schoolAddress: "",
      degree: "",
      programDegree: "",
      instrument: "",
      applicationSemester: "",
      programName: "",
      ausbildung: [],
      wettbewerbe: [],
      buehne: [],
      meisterkurse: [],
      sprachen: [],
      repertoire: [],
      anschreibenAbsatz: ["", "", ""],
      photo: null
    };
  }
  function Editor() {
    const [doc, setDoc] = useState("cv");
    const [mode, setMode] = useState("content");
    const [contentScope, setContentScope] = useState("common");
    const [mobilePane, setMobilePane] = useState("edit");
    const [tab, setTab] = useState("preset");
    const [cfg, setCfg] = useState(PRESETS.klassisch.cfg);
    const [activePresetId, setActivePresetId] = useState("klassisch");
    const [activeAnschreibenPresetId, setActiveAnschreibenPresetId] = useState(null);
    const [data, setData] = useState(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("cv_data"));
        if (saved && typeof saved === "object") {
          const leftoverBorn = saved.born === "03/05/03, Seoul (Republik Korea)";
          const blankName = !(saved.firstName || "").trim() && !(saved.lastName || "").trim();
          if (blankName && leftoverBorn && !(saved.birthDay || "").trim()) {
            return { ...saved, born: "", birthDate: "" };
          }
          return saved;
        }
      } catch {
      }
      return emptyCvData();
    });
    const [accessPlan, setAccessPlan] = useState(() => localStorage.getItem("cv_access_plan") || (localStorage.getItem("cv_activated") ? "packet" : ""));
    const [exportDoc, setExportDoc] = useState("cv");
    const [exporting, setExporting] = useState(false);
    const [pendingDownload, setPendingDownload] = useState(null);
    const [showMissingOnly, setShowMissingOnly] = useState(false);
    const [autosaveText, setAutosaveText] = useState("\uC800\uC7A5 \uB300\uAE30");
    const [zoomMode, setZoomMode] = useState(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("cv_data") || "null");
        if (saved && (((saved.firstName || "").trim()) || ((saved.lastName || "").trim()))) return "100";
      } catch (e) {}
      return "fit";
    });
    const [zoomMenuOpen, setZoomMenuOpen] = useState(false);
    const [moreMenuOpen, setMoreMenuOpen] = useState(false);
    const [styleAdvanced, setStyleAdvanced] = useState(false);
    const [pageFit, setPageFit] = useState(1);
    const [styleTip, setStyleTip] = useState("");
    const [bw, setBW] = useState(false);
    const stageRef = useRef(null);
    const zoomPicked = useRef(false);
    const exportRef = useRef(null);
    const paperRef = useRef(null);
    const [scale, setScale] = useState(0.7);
    const [paperHeight, setPaperHeight] = useState(1123);
    const unlocked = !!accessPlan;
    function set(patch) {
      setCfg((c) => ({ ...c, ...patch }));
      setActivePresetId(null);
      setActiveAnschreibenPresetId(null);
    }
    function applyPreset(id) {
      if (doc === "anschreiben") {
        const p = ANSCHREIBEN_PRESETS[id];
        if (!p) return;
        setCfg((c) => ({ ...c, ...p.cfg }));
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
      document.title = targetDoc === "cv" ? "Lebenslauf" : "Anschreiben";
      window.print();
      window.setTimeout(() => {
        document.title = originalTitle;
      }, 1e3);
    }
    function loadScriptOnce(src, globalName) {
      if (window[globalName]) return Promise.resolve();
      const existing = document.querySelector(`script[data-lazy-src="${src}"]`);
      if (existing) {
        return new Promise((resolve, reject) => {
          existing.addEventListener("load", resolve, { once: true });
          existing.addEventListener("error", reject, { once: true });
        });
      }
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.dataset.lazySrc = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    async function loadPdfLibraries() {
      await loadScriptOnce("https://unpkg.com/html2canvas@1.4.1/dist/html2canvas.min.js", "html2canvas");
      await loadScriptOnce("https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js", "jspdf");
    }
    async function downloadPdf(targetDoc = doc) {
      try {
        await loadPdfLibraries();
      } catch {
        printDocument(targetDoc);
        return;
      }
      const flush = window.ReactDOM && window.ReactDOM.flushSync;
      if (flush) {
        flush(() => {
          setExporting(true);
          setExportDoc(targetDoc);
        });
      } else {
        setExporting(true);
        setExportDoc(targetDoc);
      }
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const node = exportRef.current;
      if (!node) {
        setExporting(false);
        return;
      }
      const pageW = 794;
      const pageH = 1123;
      try {
        // 미리보기와 같이 이미 한 장으로 맞춰 둔 용지만 찍는다
        const canvas = await window.html2canvas(node, {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          width: pageW,
          height: pageH,
          windowWidth: pageW,
          windowHeight: pageH
        });
        // 화면 용지는 96dpi 픽셀(794×1123). 파일은 항상 A4 한 장.
        const pdf = new window.jspdf.jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
        const a4W = pdf.internal.pageSize.getWidth();
        const a4H = pdf.internal.pageSize.getHeight();
        const ratio = Math.min(a4W / canvas.width, a4H / canvas.height);
        const drawW = canvas.width * ratio;
        const drawH = canvas.height * ratio;
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, drawW, drawH);
        const namePfx = [data.lastName, data.firstName].filter((s) => (s || "").trim()).map((s) => s.trim()).join("_");
        pdf.save(targetDoc === "cv" ? namePfx ? `${namePfx}_Lebenslauf.pdf` : "Lebenslauf.pdf" : namePfx ? `${namePfx}_Anschreiben.pdf` : "Anschreiben.pdf");
      } catch (err) {
        printDocument(targetDoc);
      } finally {
        setExporting(false);
      }
    }
    function requestDownload(targetDoc = doc) {
      const missing = missingFor(data, targetDoc);
      if (missing.length) {
        const letterOnly = missing.every((item) => item.key === "letter");
        if (letterOnly) {
          setDoc("anschreiben");
          setContentScope("anschreiben");
        } else {
          setContentScope("common");
        }
        setShowMissingOnly(true);
        setMobilePane("edit");
        return;
      }
      const currentAccess = window.cvEditorAccess || accessPlan;
      const hasAccess = currentAccess === "packet" || currentAccess === targetDoc;
      if (!hasAccess) {
        if (window.showActivationGate) window.showActivationGate(targetDoc);
        return;
      }
      setPendingDownload(targetDoc);
    }
    function accessCanSave(plan, targetDoc) {
      return plan === "packet" || plan === targetDoc;
    }
    async function confirmDownload() {
      const target = pendingDownload || doc;
      if (target === "packet") {
        await downloadPdf("cv");
        await downloadPdf("anschreiben");
      } else {
        await downloadPdf(target);
      }
      setPendingDownload(null);
    }
    function resetSampleData() {
      if (!window.confirm("\uC608\uC2DC \uB370\uC774\uD130\uB85C \uBC14\uAFC0\uAE4C\uC694? \uC9C0\uAE08 \uC785\uB825\uC740 \uB36E\uC5B4\uC501\uB2C8\uB2E4.")) return;
      setData(window.CV_DATA);
      setDoc("cv");
      setMode("content");
      setContentScope("common");
      setMobilePane("edit");
    }
    function clearAllData() {
      if (!window.confirm("\uC785\uB825\uD55C \uB0B4\uC6A9\uC744 \uBAA8\uB450 \uC9C0\uC6B8\uAE4C\uC694? \uC774 \uC791\uC5C5\uC740 \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.")) return;
      setData(emptyCvData());
      setContentScope("common");
      setDoc("cv");
      setMobilePane("edit");
    }
    useEffect(() => {
      function onActivated(e) {
        const targetDoc = e.detail?.targetDoc || doc;
        const nextAccess = e.detail?.accessPlan || window.cvEditorAccess || "packet";
        setAccessPlan(nextAccess);
        if (accessCanSave(nextAccess, targetDoc)) setPendingDownload(targetDoc);
      }
      window.addEventListener("cv-activation-success", onActivated);
      return () => window.removeEventListener("cv-activation-success", onActivated);
    }, [doc]);
    useEffect(() => {
      setAutosaveText("\uC800\uC7A5 \uC911");
      const t = window.setTimeout(() => {
        try {
          localStorage.setItem("cv_data", JSON.stringify(data));
          setAutosaveText("\uC790\uB3D9 \uC800\uC7A5\uB428");
          window.dispatchEvent(new CustomEvent("cv-data-saved"));
        } catch (err) {
          setAutosaveText("\uC800\uC7A5 \uC2E4\uD328 \u2014 \uC0AC\uC9C4\uC774 \uB108\uBB34 \uD06C\uBA74 \uC904\uC5EC \uC8FC\uC138\uC694");
        }
      }, 180);
      return () => window.clearTimeout(t);
    }, [data]);
    useEffect(() => {
      window.openGate = function() { requestDownload(doc); };
      function onKey(e) {
        if ((e.metaKey || e.ctrlKey) && e.key === "s") {
          e.preventDefault();
          try {
            localStorage.setItem("cv_data", JSON.stringify(data));
            setAutosaveText("\uC790\uB3D9 \uC800\uC7A5\uB428");
            window.dispatchEvent(new CustomEvent("cv-data-saved"));
          } catch (err) {
            setAutosaveText("\uC800\uC7A5 \uC2E4\uD328 \u2014 \uC0AC\uC9C4\uC774 \uB108\uBB34 \uD06C\uBA74 \uC904\uC5EC \uC8FC\uC138\uC694");
          }
        }
      }
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        if (window.openGate) delete window.openGate;
      };
    }, [doc, data, accessPlan]);
    useEffect(() => {
      function fit() {
        if (!stageRef.current) return;
        const stage = stageRef.current;
        const style = window.getComputedStyle(stage);
        const padX = (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0);
        // clientWidth는 패딩 포함 → 패딩을 빼야 실제 종이 자리가 나온다
        const contentW = stage.clientWidth - padX;
        if (contentW <= 0) return;
        // 안전 여유 4px — 그림자·서브픽셀로 가장자리가 잘리지 않게
        const sx = (contentW - 4) / 794;
        const isNarrow = contentW < 700;
        // 좁은 화면은 높이로 과도하게 줄이지 않고 폭 기준으로 맞춤
        if (zoomMode === "fit") {
          if (isNarrow) {
            setScale(Math.max(Math.min(sx, 1), 0.28));
          } else {
            const r = stage.getBoundingClientRect();
            const padY = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
            const toolbarEl = stage.querySelector(".cv-preview-toolbar");
            const toolbarH = toolbarEl ? toolbarEl.offsetHeight + 12 : 0;
            const availH = Math.max(160, r.height - padY - toolbarH - 8);
            const sy = availH / paperHeight;
            setScale(Math.max(Math.min(sx, sy, 1), 0.28));
          }
        }
      }
      const timer = window.setTimeout(fit, 0);
      window.addEventListener("resize", fit);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("resize", fit);
      };
    }, [mobilePane, doc, zoomMode, paperHeight]);
    useEffect(() => {
      // 미리보기·PDF 모두 A4 한 장 높이로 고정한다
      setPaperHeight(1123);
    }, [doc]);
    useEffect(() => {
      if (zoomMode === "fit") return;
      setScale(zoomMode === "100" ? 1 : 0.75);
    }, [zoomMode]);
    useEffect(() => {
      // 글자가 생기면 교정할 수 있는 100%. 맞춤은 사용자가 눌렀을 때만
      const named = !!((data.firstName || "").trim() || (data.lastName || "").trim());
      if (named && !zoomPicked.current) setZoomMode("100");
    }, [data.firstName, data.lastName]);
    function pickZoom(mode) {
      zoomPicked.current = true;
      setZoomMode(mode);
    }
    const renderedCfg = useMemo(() => {
      if (!bw) return cfg;
      return { ...cfg, palette: { ...cfg.palette, accent: "#1a1714", ink: "#1a1714", bg: "#ffffff", sub: "#6b6b6b", soft: "#f0f0f0" } };
    }, [cfg, bw]);
    const visibleTabs = doc === "anschreiben" ? ANSCHREIBEN_TABS : TABS;
    const activeTab = visibleTabs.some((t) => t.id === tab) ? tab : visibleTabs[0].id;
    const TabBody = {
      preset: PresetTab,
      layout: LayoutTab,
      typo: TypoTab,
      color: ColorTab,
      photo: PhotoTab,
      header: HeaderTab,
      density: DensityTab,
      name: NameTab
    }[activeTab];
    const stats = contentCounts(data);
    const missingNow = missingFor(data, doc);
    const canSave = missingNow.length === 0;
    const canSavePacket = missingFor(data, "packet").length === 0;
    const currentDocLabel = doc === "cv" ? "이력서" : "지원서";
    const pendingDocUnlocked = accessCanSave(accessPlan, pendingDownload || doc);
    const styleUnlocked = stats.commonDone / Math.max(1, stats.commonTotal) >= 0.6;
    const isPreviewEmpty = !(data.firstName || "").trim() && !(data.lastName || "").trim();
    const nextAct = nextActionFor(data, doc);
    const stepTitle = contentScope === "common" ? "공통 정보" : contentScope === "cv" ? "이력서 항목" : contentScope === "anschreiben" ? "지원서 본문" : "최종 확인";
    const mobileTitle = mobilePane === "preview" ? (doc === "cv" ? "이력서" : "지원서") : stepTitle;
    function openStyleMode() {
      if (!styleUnlocked) {
        setStyleTip("필수 정보를 60% 이상 채우면 스타일을 고를 수 있어요");
        setTimeout(() => setStyleTip(""), 2600);
        return;
      }
      setStyleTip("");
      setStyleAdvanced(false);
      setTab("preset");
      setMode("style");
    }
    function jumpFromPreview() {
      setMobilePane("edit");
      setMode("content");
      if (isPreviewEmpty) setContentScope("common");
      else if (doc === "cv") setContentScope("cv");
      else setContentScope("anschreiben");
    }
    function handlePrimaryCta() {
      if (exporting) return;
      if (!canSave) {
        const act = nextActionFor(data, doc);
        setMode("content");
        setShowMissingOnly(false);
        if (act && act.key === "letter") {
          setDoc("anschreiben");
          setContentScope("anschreiben");
        } else {
          setContentScope("common");
        }
        focusFirstGap(act);
        return;
      }
      /* 필수 완료 → PDF 저장 (크게 읽고 고치기 제거) */
      requestDownload(doc);
    }
    const ctaLabel = exporting ? "저장 중..." : canSave ? "PDF 저장" : (nextAct ? nextAct.phrase : "다음 항목 입력하기");
    const missingPanel = /* @__PURE__ */ React.createElement("div", { style: { paddingTop: 6 } }, missingNow.length ? missingNow.map((item) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: item.key,
        type: "button",
        onClick: () => {
          if (item.key === "letter") {
            setDoc("anschreiben");
            setContentScope("anschreiben");
          } else {
            setContentScope("common");
          }
          setShowMissingOnly(false);
          focusFirstGap(item);
        },
        style: { width: "100%", marginBottom: 8, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(154,107,47,.28)", background: "rgba(154,107,47,.06)", color: "#7a5524", fontFamily: "inherit", fontSize: 12, textAlign: "left", cursor: "pointer" }
      },
      item.section,
      " · ",
      item.label
    )) : /* @__PURE__ */ React.createElement("div", { style: { padding: 14, borderRadius: 10, background: "rgba(17,17,17,.05)", color: "var(--teal)", fontSize: 12, fontWeight: 700 } }, "빠진 필수 항목이 없습니다."));
    const shellClass = `cv-editor-shell ${mobilePane === "preview" ? "preview-active" : ""} ${contentScope === "anschreiben" ? "scope-anschreiben" : ""}`;
    return /* @__PURE__ */ React.createElement("div", { className: shellClass }, /* @__PURE__ */ React.createElement("aside", { className: "cv-editor-panel" }, /* @__PURE__ */ React.createElement("div", { className: "cv-panel-head", style: { padding: "14px 16px 10px", borderBottom: "1px solid var(--border)" } }, /* @__PURE__ */ React.createElement("div", { className: "cv-panel-brand" }, "입시 서류 초안"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: "var(--teal-dark)" } }, mode === "style" ? "스타일" : stepTitle), styleUnlocked ? /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => mode === "style" ? setMode("content") : openStyleMode(), style: { marginLeft: "auto", border: "none", background: "transparent", color: "var(--teal)", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", padding: 0, letterSpacing: 0 } }, mode === "style" ? "작성으로" : "스타일") : null, autosaveText.includes("실패") ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10.5, fontWeight: 700, color: "#b84040", whiteSpace: "nowrap" } }, autosaveText) : null), /* @__PURE__ */ React.createElement("div", { className: "cv-mobile-current-title" }, mobileTitle), /* @__PURE__ */ React.createElement("div", { id: "cv-style-lock-tip", role: "status", style: { marginTop: styleTip ? 6 : 0, fontSize: 11, color: "#7a5524", lineHeight: 1.4 } }, styleTip || null), /* @__PURE__ */ React.createElement("div", { className: "cv-mobile-pane-tabs" }, [
      { id: "edit", label: "입력하기", icon: /* @__PURE__ */ React.createElement("svg", { width: 13, height: 13, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", style: { marginRight: 5, verticalAlign: "middle" }, "aria-hidden": true }, /* @__PURE__ */ React.createElement("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }), /* @__PURE__ */ React.createElement("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })) },
      { id: "preview", label: "미리보기", icon: /* @__PURE__ */ React.createElement("svg", { width: 13, height: 13, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", style: { marginRight: 5, verticalAlign: "middle" }, "aria-hidden": true }, /* @__PURE__ */ React.createElement("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }), /* @__PURE__ */ React.createElement("circle", { cx: 12, cy: 12, r: 3 })) }
    ].map((p) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: p.id,
        type: "button",
        className: "cv-mobile-toggle-btn",
        "aria-pressed": mobilePane === p.id,
        onClick: () => setMobilePane(p.id),
        style: {
          flex: 1,
          background: mobilePane === p.id ? "var(--teal)" : "transparent",
          color: mobilePane === p.id ? "var(--off-white)" : "#777777"
        }
      },
      p.icon,
      p.label
    )))), /* @__PURE__ */ React.createElement(CompletionStrip, { data }), mode === "content" && /* @__PURE__ */ React.createElement(StepNav, { scope: contentScope, setScope: setContentScope, setDoc, data }), mode === "content" && contentScope !== "anschreiben" && contentScope !== "review" && /* @__PURE__ */ React.createElement(ApplicationSummary, { data }), mode === "style" && /* @__PURE__ */ React.createElement("div", { className: "cv-style-tabs" },
    /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => { setStyleAdvanced(false); setTab("preset"); }, style: { cursor: "pointer", padding: "6px 11px", borderRadius: 999, border: "none", background: !styleAdvanced ? "var(--teal)" : "transparent", color: !styleAdvanced ? "var(--off-white)" : "#777777", fontSize: 12, fontFamily: "inherit", fontWeight: 500 } }, "템플릿"),
    /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => { setStyleAdvanced(true); setTab(doc === "anschreiben" ? (ANSCHREIBEN_TABS[1] || ANSCHREIBEN_TABS[0]).id : "typo"); }, style: { cursor: "pointer", padding: "6px 11px", borderRadius: 999, border: "none", background: styleAdvanced ? "var(--teal)" : "transparent", color: styleAdvanced ? "var(--off-white)" : "#777777", fontSize: 12, fontFamily: "inherit", fontWeight: 500 } }, "세부 조정"),
    styleAdvanced ? (doc === "anschreiben"
      ? ANSCHREIBEN_TABS.filter((t) => t.id !== "preset").map((t) => /* @__PURE__ */ React.createElement("button", { key: t.id, type: "button", onClick: () => setTab(t.id), style: { cursor: "pointer", padding: "6px 11px", borderRadius: 999, border: "none", background: activeTab === t.id ? "rgba(17,17,17,.12)" : "transparent", color: activeTab === t.id ? "var(--teal-dark)" : "#777777", fontSize: 12, fontFamily: "inherit", fontWeight: 500 } }, t.label))
      : ["typo", "color", "header", "name", "layout", "photo", "density"].map((id) => {
            const t = TABS.find((tab) => tab.id === id);
            if (!t) return null;
            return /* @__PURE__ */ React.createElement("button", { key: id, type: "button", onClick: () => setTab(id), style: { cursor: "pointer", padding: "6px 11px", borderRadius: 999, border: "none", background: activeTab === id ? "rgba(17,17,17,.12)" : "transparent", color: activeTab === id ? "var(--teal-dark)" : "#777777", fontSize: 12, fontFamily: "inherit", fontWeight: 500 } }, t.label);
          })) : null
  ), /* @__PURE__ */ React.createElement("div", { className: "cv-editor-scroll", style: { flex: 1, padding: mode === "content" ? (contentScope === "anschreiben" ? "10px 16px 20px" : "8px 16px 20px") : "16px 16px", overflowY: "auto" } }, mode === "content" ? /* @__PURE__ */ React.createElement(React.Fragment, null, showMissingOnly ? missingPanel : /* @__PURE__ */ React.createElement(React.Fragment, null, data.firstName === "Jimin" && data.lastName === "Kim" && /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 10, padding: "9px 12px", borderRadius: 10, background: "rgba(200,255,46,.35)", border: "1px solid rgba(200,255,46,.75)", color: "var(--teal)", fontSize: 11.5, lineHeight: 1.55 } }, "예시 데이터가 표시 중이에요.", /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => clearAllData(), style: { marginLeft: 8, border: "none", background: "transparent", color: "var(--teal)", fontWeight: 800, fontSize: 12, cursor: "pointer", fontFamily: "inherit", textDecoration: "underline", padding: 0, letterSpacing: 0 } }, "전체 비우기")), isPreviewEmpty && /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => resetSampleData(), style: { margin: "0 0 10px", border: "1.5px solid var(--border)", background: "var(--white)", color: "var(--teal)", fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit", textDecoration: "none", padding: "10px 14px", letterSpacing: 0, minHeight: 44, borderRadius: 0, display: "inline-flex", alignItems: "center" } }, "예시 보기"),
          contentScope === "common" && /* @__PURE__ */ React.createElement(window.ContentPanel, { data, setData, scope: "common" }), contentScope === "cv" && /* @__PURE__ */ React.createElement(window.ContentPanel, { data, setData, scope: "cv" }), contentScope === "anschreiben" && /* @__PURE__ */ React.createElement(window.AnschreibenPanel, { data, setData }), contentScope === "review" && /* @__PURE__ */ React.createElement("div", { style: { paddingTop: 4 } }, missingFor(data, "packet").map((item) => /* @__PURE__ */ React.createElement("button", { key: item.key, type: "button", onClick: () => { if (item.key === "letter") { setDoc("anschreiben"); setContentScope("anschreiben"); } else { setContentScope("common"); } focusFirstGap(item); }, style: { width: "100%", marginBottom: 8, padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(154,107,47,.28)", background: "rgba(154,107,47,.06)", color: "#7a5524", fontFamily: "inherit", fontSize: 12, textAlign: "left", cursor: "pointer" } }, item.section, " · ", item.label)), !missingFor(data, "packet").length && /* @__PURE__ */ React.createElement("div", { style: { padding: 14, borderRadius: 10, background: "rgba(17,17,17,.05)", color: "var(--teal)", fontSize: 12, fontWeight: 700, marginBottom: 10 } }, "빠진 필수 항목이 없습니다.")))) : /* @__PURE__ */ React.createElement(styleAdvanced ? TabBody : PresetTab, { cfg, set, applyPreset, activePresetId, activeAnschreibenPresetId, doc })), /* @__PURE__ */ React.createElement("div", { className: "cv-save-bar", style: { borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--teal-dark)" } }, unlocked ? /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 16px", borderBottom: "1px solid var(--border)", background: "rgba(17,17,17,.05)", display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11.5, fontWeight: 700, color: "var(--teal)", flex: 1 } }, accessPlan === "packet" ? "패키지 활성화 · 워터마크 없음" : `${accessPlan === "cv" ? "이력서" : "지원서"} 활성화`), /* @__PURE__ */ React.createElement("label", { style: { display: "flex", alignItems: "center", gap: 6, cursor: "pointer", fontSize: 11.5, color: "#777777", flexShrink: 0 } }, /* @__PURE__ */ React.createElement("input", { type: "checkbox", checked: bw, onChange: (e) => setBW(e.target.checked), style: { accentColor: "var(--teal)" } }), "흑백")) : null, /* @__PURE__ */ React.createElement("div", { style: { padding: "10px 16px 12px", display: "flex", flexDirection: "column", gap: 6 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        onClick: handlePrimaryCta,
        disabled: exporting,
        style: { width: "100%", cursor: exporting ? "not-allowed" : "pointer", padding: "11px 14px", borderRadius: 999, border: "none", background: canSave ? "var(--teal)" : "var(--teal-dark)", color: "var(--off-white)", fontSize: 13, fontWeight: 800, fontFamily: "inherit", letterSpacing: 0 }
      },
      ctaLabel
    ), !unlocked ? /* @__PURE__ */ React.createElement("p", { style: { margin: "4px 0 0", textAlign: "center", color: "var(--teal-mid)", fontSize: 12, fontWeight: 600, fontFamily: "inherit", lineHeight: 1.45 } }, "초안 작성은 무료입니다. PDF 저장은 준비 중입니다.") : null))), /* @__PURE__ */ React.createElement("div", { className: "cv-mobile-preview-note" }, "미리보기는 화면 너비에 맞춰 줄어듭니다. PDF는 데스크톱에서 가장 안정적입니다."), /* @__PURE__ */ React.createElement("section", { ref: stageRef, className: "cv-preview-stage", "aria-label": "서류 미리보기" }, /* @__PURE__ */ React.createElement("div", { className: "cv-preview-toolbar", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, width: Math.round(794 * scale), maxWidth: "100%", boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10.5, fontWeight: 700, color: "#777777", marginRight: 2 } }, "화면용"), [{ id: "cv", label: "이력서" }, { id: "anschreiben", label: "지원서" }].map((item) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: item.id,
        type: "button",
        "aria-pressed": doc === item.id,
        onClick: () => {
          setDoc(item.id);
          setMode("content");
          setContentScope(item.id);
        },
        style: { cursor: "pointer", padding: "7px 12px", borderRadius: 999, border: "1px solid rgba(17,17,17,.18)", background: doc === item.id ? "var(--teal)" : "rgba(255,255,255,.92)", color: doc === item.id ? "var(--off-white)" : "var(--teal)", fontSize: 12, fontFamily: "inherit", fontWeight: 800 }
      },
      item.label
    ))), /* @__PURE__ */ React.createElement("div", { className: "cv-zoom-cluster", style: { display: "flex", gap: 4, alignItems: "center", padding: 3, borderRadius: 999, background: "rgba(255,255,255,.88)", border: "1px solid rgba(17,17,17,.12)" } }, /* @__PURE__ */ React.createElement("span", {
      className: "cv-fit-chip",
      title: "A4 한 장 맞춤 비율",
      style: { padding: "5px 8px", borderRadius: 999, color: "var(--teal-dark)", fontSize: 10.5, fontWeight: 800 }
    }, pageFit >= 0.999 ? "1장" : `1장 ${Math.round(pageFit * 100)}%`), /* @__PURE__ */ React.createElement("button", {
      type: "button",
      className: "cv-zoom-fit-btn",
      "aria-pressed": zoomMode === "fit",
      onClick: () => pickZoom("fit"),
      style: { cursor: "pointer", padding: "5px 8px", borderRadius: 999, border: "none", background: zoomMode === "fit" ? "rgba(17,17,17,.1)" : "transparent", color: "var(--teal)", fontSize: 11, fontFamily: "inherit", fontWeight: 700 }
    }, "맞춤"), /* @__PURE__ */ React.createElement("div", { className: "cv-zoom-desktop", style: { display: "contents" } }, ["75", "100"].map((z) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: z,
        type: "button",
        "aria-pressed": zoomMode === z,
        onClick: () => pickZoom(z),
        style: { cursor: "pointer", padding: "5px 8px", borderRadius: 999, border: "none", background: zoomMode === z ? "rgba(17,17,17,.1)" : "transparent", color: "var(--teal)", fontSize: 11, fontFamily: "inherit", fontWeight: 700 }
      },
      `${z}%`
    ))), /* @__PURE__ */ React.createElement("div", { className: "cv-zoom-mobile-wrap", style: { position: "relative", display: "none" } }, /* @__PURE__ */ React.createElement("button", {
      type: "button",
      "aria-haspopup": "menu",
      "aria-expanded": zoomMenuOpen,
      onClick: () => setZoomMenuOpen((v) => !v),
      style: { cursor: "pointer", padding: "5px 8px", borderRadius: 999, border: "none", background: "transparent", color: "var(--teal)", fontSize: 11, fontFamily: "inherit", fontWeight: 700 }
    }, "줌"), zoomMenuOpen ? /* @__PURE__ */ React.createElement("div", { role: "menu", style: { position: "absolute", top: "110%", right: 0, minWidth: 112, background: "#fff", border: "1px solid rgba(17,17,17,.16)", borderRadius: 10, boxShadow: "0 10px 24px rgba(17,17,17,.12)", padding: 6, zIndex: 40 } }, ["fit", "75", "100"].map((z) => /* @__PURE__ */ React.createElement("button", {
      key: z,
      type: "button",
      role: "menuitem",
      onClick: () => { pickZoom(z); setZoomMenuOpen(false); },
      style: { display: "block", width: "100%", textAlign: "left", cursor: "pointer", padding: "8px 10px", borderRadius: 8, border: "none", background: zoomMode === z ? "rgba(17,17,17,.08)" : "transparent", color: "var(--teal-dark)", fontSize: 12, fontFamily: "inherit", fontWeight: 700 }
    }, z === "fit" ? "맞춤" : `${z}%`))) : null))), /* @__PURE__ */ React.createElement("div", { ref: paperRef, style: {
      width: 794 * scale,
      height: paperHeight * scale,
      boxShadow: "0 1px 0 rgba(17,17,17,.04), 0 30px 60px rgba(17,17,17,.14)",
      background: "var(--white)",
      position: "relative",
      overflow: "hidden"
    } }, /* @__PURE__ */ React.createElement("div", { style: { transform: `scale(${scale})`, transformOrigin: "top left", width: 794, height: paperHeight } }, /* @__PURE__ */ React.createElement(DocumentPage, { doc, cfg: renderedCfg, data, watermark: true, onFitChange: setPageFit, onPaperClick: jumpFromPreview })))), isPreviewEmpty ? /* @__PURE__ */ React.createElement("p", { className: "cv-preview-caption", style: { width: Math.min(Math.round(794 * scale), 794), maxWidth: "100%", margin: "10px auto 0", fontSize: 12, lineHeight: 1.5, letterSpacing: 0, color: "#555555", textAlign: "center" } }, "이름만 적어도 오른쪽에 독일어로 찍힙니다.") : null, /* @__PURE__ */ React.createElement("div", { ref: exportRef, className: "cv-export-page" }, /* @__PURE__ */ React.createElement(DocumentPage, { doc: exportDoc, cfg: renderedCfg, data, watermark: false })), /* @__PURE__ */ React.createElement(ExportConfirmModal, { targetDoc: pendingDownload, data, unlocked: pendingDocUnlocked, exporting, onCancel: () => setPendingDownload(null), onConfirm: confirmDownload }));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(Editor, null));
})();
