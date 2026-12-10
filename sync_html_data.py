#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
universities.json을 HTML 파일의 SCHOOLS 배열로 동기화하는 스크립트.

용도:
  python3 sync_html_data.py                  # search.html + cv.html + dashboard.html 동기화
  python3 sync_html_data.py other.html       # 지정 HTML의 SCHOOLS 교체 + cv/dashboard 동기화

역할:
  1. universities.json 읽기
  2. JSON 필드를 HTML 형식으로 변환
  3. 지정된 HTML 파일의 SCHOOLS 배열 교체
  4. cv.html 학교 선택 목록과 dashboard.html 기본 학교 데이터 교체
"""

import base64
import json
import re
import sys
from pathlib import Path


DASHBOARD_SCHOOL_KEYS = {
    1: "hfm-berlin",
    2: "hfmt-hamburg",
    3: "udk-berlin",
    4: "hfk-bremen",
    5: "hfm-detmold",
    6: "hfm-dresden",
    7: "rsh-duesseldorf",
    8: "folkwang-essen",
    9: "hmdk-frankfurt",
    10: "hfm-freiburg",
    11: "hmtmh-hannover",
    12: "hfm-karlsruhe",
    13: "hfmt-koeln",
    14: "hmt-leipzig",
    15: "mhl-luebeck",
    16: "shm-mannheim",
    17: "hmtm-muenchen",
    18: "hfm-nuernberg",
    19: "hmt-rostock",
    20: "hfm-saar",
    21: "shm-stuttgart",
    22: "hfm-trossingen",
    23: "hfm-weimar",
    24: "hfm-wuerzburg",
}


def null_to_unconfirmed(value):
    """HTML 표시용: null 값을 '미확인'으로 변환."""
    return '미확인' if value is None else value


def map_data_status(data_status):
    """
    JSON의 data_status를 HTML의 status 값으로 변환.

    JSON 값         → HTML 값
    '확인됨'       → 'verified'
    '부분확인'     → 'partial'
    None/'미확인'  → 'unverified'
    """
    if data_status == '확인됨':
        return 'verified'
    elif data_status == '부분확인':
        return 'partial'
    else:
        return 'unverified'


def transform_school(school_json):
    """
    JSON 학교 데이터를 HTML SCHOOLS 배열 형식으로 변환.

    null 값은 '미확인'으로 변환하여 HTML에서 제대로 표시되도록 함.
    """
    return {
        'id': school_json.get('id'),
        'name': school_json.get('name'),
        'name_de': school_json.get('name_de'),
        'city': school_json.get('city'),
        'status': map_data_status(school_json.get('data_status')),
        'url': school_json.get('bewerbung_url'),
        'degrees': school_json.get('degrees', []),
        'instruments': school_json.get('instruments') or ['미확인 — 공식 홈페이지 참조'],
        'homepage': school_json.get('homepage'),
        'instrument_url_pattern': school_json.get('instrument_url_pattern'),
        'deadline_w': null_to_unconfirmed(school_json.get('deadline_winter')),
        'deadline_s': null_to_unconfirmed(school_json.get('deadline_summer')),
        'deadline_w_start': null_to_unconfirmed(school_json.get('deadline_winter_start')),
        'deadline_s_start': null_to_unconfirmed(school_json.get('deadline_summer_start')),
        'audition_dates': null_to_unconfirmed(school_json.get('audition_dates')),
        'semester': null_to_unconfirmed(school_json.get('semester')),
        'lang_level': null_to_unconfirmed(school_json.get('lang_level')),
        'lang_text': null_to_unconfirmed(school_json.get('lang_text')),
        'lang_timing': null_to_unconfirmed(school_json.get('lang_timing')),
        'lang_timing_text': null_to_unconfirmed(school_json.get('lang_timing_text')),
        'round1_type': null_to_unconfirmed(school_json.get('round1_type')),
        'round1_text': null_to_unconfirmed(school_json.get('round1_text')),
        'portal': null_to_unconfirmed(school_json.get('portal')),
        'portal_type': null_to_unconfirmed(school_json.get('portal_type')),
        'method_text': null_to_unconfirmed(school_json.get('method_text')),
        'fee': null_to_unconfirmed(school_json.get('fee')),
        'fee_refundable': school_json.get('fee_refundable'),
        'fee_note': null_to_unconfirmed(school_json.get('fee_note')),
        'round1_detail': null_to_unconfirmed(school_json.get('round1_detail')),
        'round2_required': school_json.get('round2_required'),
        'round2_note': null_to_unconfirmed(school_json.get('round2_note')),
        'repertoire': null_to_unconfirmed(school_json.get('repertoire')),
        'pdf_links': school_json.get('pdf_links') or [],
        'docs_common': school_json.get('docs_common') or [],
        'docs_master': school_json.get('docs_master') or [],
        'deadline_note': school_json.get('deadline_note'),
        'note': school_json.get('note'),
    }


def serialize_js_value(value):
    """
    Python 값을 JavaScript 리터럴로 변환.
    - 문자열은 작은따옴표로 감싸기
    - null → null
    - 배열/딕셔너리는 JavaScript 형식으로
    """
    if value is None:
        return 'null'
    elif isinstance(value, bool):
        return 'true' if value else 'false'
    elif isinstance(value, str):
        # 문자열 내 따옴표와 개행 이스케이프
        escaped = value.replace("\\", "\\\\").replace("'", "\\'").replace("\n", "\\n")
        # 인라인 script 태그 안에 '</script' 가 문자열 속에 나오면 HTML 파서가 스크립트를 조기 종료함 → 파일에는 <\/ 형태로 씀(JS에선 같은 문자열 값)
        escaped = re.sub(
            r"(?i)(</)(script)",
            lambda m: m.group(1) + "\\/" + m.group(2),
            escaped,
        )
        return f"'{escaped}'"
    elif isinstance(value, (int, float)):
        return str(value)
    elif isinstance(value, list):
        items = [serialize_js_value(item) for item in value]
        return '[' + ','.join(items) + ']'
    elif isinstance(value, dict):
        items = []
        for k, v in value.items():
            items.append(f"{k}:{serialize_js_value(v)}")
        return '{' + ','.join(items) + '}'
    else:
        return f"'{str(value)}'"


def generate_schools_array_js(schools):
    """
    학교 목록을 JavaScript SCHOOLS 배열 형식으로 생성.

    반환 형식:
    const SCHOOLS = [
      { id:1, name:'...', ... },
      { id:2, name:'...', ... },
      ...
    ];
    """
    js_code = "const SCHOOLS = [\n"

    for i, school in enumerate(schools):
        js_code += "  {\n"
        for key, value in school.items():
            js_code += f"    {key}:{serialize_js_value(value)},\n"
        js_code += "  },\n"

    js_code += "];"
    return js_code


def generate_cv_school_picklist_js(universities):
    """
    cv.html 지원 학교 <select>용 경량 배열 (id, 한글명, 독일어 공식명).
    universities.json의 universities 항목 원본을 그대로 받는다.
    """
    lines = [
        "// <<<sync_cv_school_options_start>>>",
        "const CV_SCHOOL_SELECT_OPTIONS = [",
    ]
    for u in sorted(universities, key=lambda x: (x.get("id") is None, x.get("id") or 0)):
        lines.append("  {")
        lines.append(f"    id:{serialize_js_value(u.get('id'))},")
        lines.append(f"    name:{serialize_js_value(u.get('name'))},")
        lines.append(f"    name_de:{serialize_js_value(u.get('name_de'))},")
        lines.append("  },")
    lines.append("];")
    lines.append("// <<<sync_cv_school_options_end>>>")
    return "\n".join(lines)


def parse_korean_month_day(text, year, pick="first"):
    """
    '4월 1일' 같은 한국어 날짜 문자열을 HTML date input 값으로 바꾼다.
    범위가 있으면 pick='first'는 첫 날짜, pick='last'는 마지막 날짜를 사용한다.
    """
    if not text or text in ["없음", "겨울만", "미확인"]:
        return None

    main_text = str(text).split("(", 1)[0]
    matches = re.findall(r"(\d{1,2})\s*월\s*(\d{1,2})\s*일", main_text)
    if not matches:
        return None

    has_range = bool(re.search(r"\s[~～-]\s", main_text))
    use_last = pick == "last" and has_range
    month, day = matches[-1] if use_last else matches[0]
    return f"{year}-{int(month):02d}-{int(day):02d}"


def transform_dashboard_school(school_json):
    """
    universities.json 학교 데이터를 dashboard.html의 SCHOOL_DEFAULTS 항목으로 변환.
    대시보드는 겨울학기 지원 일정을 기본값으로 사용한다.
    """
    winter_deadline = school_json.get("deadline_winter")
    winter_start = school_json.get("deadline_winter_start")
    if not winter_start:
        winter_start = winter_deadline

    return {
        "name": school_json.get("name"),
        "city": school_json.get("city"),
        "start": parse_korean_month_day(winter_start, 2026, pick="first"),
        "deadline": parse_korean_month_day(winter_deadline, 2026, pick="last"),
        "audition": None,
        "lang_timing": school_json.get("lang_timing"),
        "lang_level": school_json.get("lang_level"),
        "round1_type": school_json.get("round1_type"),
        "portal_type": school_json.get("portal_type"),
        "fee": school_json.get("fee"),
        "fee_note": school_json.get("fee_note"),
        "docs_common": school_json.get("docs_common"),
        "docs_master": school_json.get("docs_master"),
    }


def generate_dashboard_defaults_js(universities):
    """dashboard.html의 SCHOOL_DEFAULTS 블록을 생성한다."""
    lines = [
        "// <<<sync_dashboard_school_defaults_start>>>",
        "const SCHOOL_DEFAULTS = {",
    ]

    for school in sorted(universities, key=lambda x: (x.get("id") is None, x.get("id") or 0)):
        school_id = school.get("id")
        key = DASHBOARD_SCHOOL_KEYS.get(school_id)
        if not key:
            continue
        value = transform_dashboard_school(school)
        lines.append(f"  {serialize_js_value(key)}: {serialize_js_value(value)},")

    lines.append("};")
    lines.append("// <<<sync_dashboard_school_defaults_end>>>")
    return "\n".join(lines)


def sync_dashboard_school_defaults(dashboard_path, universities):
    """dashboard.html 안의 SCHOOL_DEFAULTS 마커 블록을 universities.json 기준으로 교체."""
    dashboard_path = Path(dashboard_path)
    if not dashboard_path.is_file():
        print(f"⚠️ {dashboard_path} 없음 — 대시보드 동기화 생략")
        return False

    text = dashboard_path.read_text(encoding="utf-8")
    pattern = r"// <<<sync_dashboard_school_defaults_start>>>[\s\S]*?// <<<sync_dashboard_school_defaults_end>>>"
    if not re.search(pattern, text):
        print("❌ 오류: dashboard.html에서 sync_dashboard_school_defaults 마커를 찾을 수 없습니다.")
        return False

    js_code = generate_dashboard_defaults_js(universities)
    dashboard_path.write_text(re.sub(pattern, js_code, text, count=1), encoding="utf-8")
    print(f"✓ dashboard.html 학교 기본 데이터 업데이트: {dashboard_path}")
    return True


def sync_cv_school_picklist(cv_path, universities):
    """cv.html 안의 sync 마커 사이를 generate_cv_school_picklist_js 결과로 교체.

    앱 코드가 cv-app-b64(base64 text/plain)에 들어 있는 경우 디코드 → 치환 → 재인코드.
    """
    cv_path = Path(cv_path)
    if not cv_path.is_file():
        print(f"⚠️ {cv_path} 없음 — 픽리스트 동기화 생략")
        return False

    js_code = generate_cv_school_picklist_js(universities)
    pattern = r"// <<<sync_cv_school_options_start>>>[\s\S]*?// <<<sync_cv_school_options_end>>>"
    text = cv_path.read_text(encoding="utf-8")

    m = re.search(
        r'<script\s+id="cv-app-b64"\s+type="text/plain"\s*>([\s\S]*?)</script>',
        text,
        re.IGNORECASE,
    )
    if m:
        raw_b64 = re.sub(r"\s+", "", m.group(1))
        try:
            decoded = base64.b64decode(raw_b64).decode("utf-8")
        except Exception as e:
            print(f"❌ cv-app-b64 디코드 실패: {e}")
            return False
        if not re.search(pattern, decoded):
            print("❌ 오류: 디코드된 앱 JS에서 sync_cv_school_options 마커가 없음")
            return False
        new_decoded = re.sub(pattern, js_code, decoded, count=1)
        new_b64 = base64.b64encode(new_decoded.encode("utf-8")).decode("ascii")
        lines = [new_b64[i : i + 76] for i in range(0, len(new_b64), 76)]
        inner = "\n".join(lines)
        new_script = '<script id="cv-app-b64" type="text/plain">\n' + inner + "\n</script>"
        cv_path.write_text(text[: m.start()] + new_script + text[m.end() :], encoding="utf-8")
        print(f"✓ cv.html 학교 픽리스트 업데이트(base64 패킹): {cv_path}")
        return True

    if not re.search(pattern, text):
        print("❌ 오류: cv.html에서 sync_cv_school_options 마커를 찾을 수 없습니다.")
        return False

    cv_path.write_text(re.sub(pattern, js_code, text, count=1), encoding="utf-8")
    print(f"✓ cv.html 학교 픽리스트 업데이트: {cv_path}")
    return True


def main():
    """메인 동기화 함수."""
    # 파일 경로 (인자 없으면 기본값 사용)
    json_path = Path('universities.json')
    html_path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('search.html')

    # 1. universities.json 읽기
    print("📖 JSON 파일 읽기...")
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)

    universities = data.get('universities', [])
    print(f"✓ {len(universities)}개 학교 로드됨")

    # 2. 각 학교를 HTML 형식으로 변환
    print("🔄 데이터 형식 변환 중...")
    schools_transformed = [transform_school(s) for s in universities]
    print(f"✓ {len(schools_transformed)}개 학교 변환 완료")

    # 3. JavaScript 코드 생성
    print("📝 JavaScript 코드 생성 중...")
    js_code = generate_schools_array_js(schools_transformed)

    # cv.html — 지원 학교 픽리스트 (search 교체 성공 여부와 무관하게 JSON과 맞춤)
    print("🔍 cv.html 학교 픽리스트 동기화 중...")
    sync_cv_school_picklist(Path("cv.html"), universities)

    # dashboard.html — 지원 일정 기본 학교 데이터
    print("📅 dashboard.html 학교 기본 데이터 동기화 중...")
    sync_dashboard_school_defaults(Path("dashboard.html"), universities)

    # 4. HTML 파일에서 기존 SCHOOLS 배열 찾아 교체
    print("🔍 HTML 파일 업데이트 중...")
    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()

    # SCHOOLS 배열의 시작과 끝 찾기
    # 패턴: const SCHOOLS = [ ... ];
    pattern = r'const SCHOOLS = \[[\s\S]*?\];'

    if not re.search(pattern, html_content):
        print("❌ 오류: HTML에서 SCHOOLS 배열을 찾을 수 없습니다.")
        return False

    # 교체
    new_html_content = re.sub(pattern, js_code, html_content)

    # 5. HTML 파일에 쓰기
    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(new_html_content)

    print(f"✓ HTML 파일 업데이트 완료: {html_path}")

    print("\n✅ 동기화 성공!")
    print(f"   - 학교 수: {len(schools_transformed)}")
    print(f"   - verified (확인됨): {sum(1 for s in schools_transformed if s['status'] == 'verified')}")
    print(f"   - partial (부분확인): {sum(1 for s in schools_transformed if s['status'] == 'partial')}")
    print(f"   - unverified (미확인): {sum(1 for s in schools_transformed if s['status'] == 'unverified')}")

    return True


if __name__ == '__main__':
    main()
