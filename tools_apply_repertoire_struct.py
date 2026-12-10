#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""라이프치히(ap_st)·데트몰트(Bachelor EPO Anhang) 레퍼토리를 악기별 객체로 채워 universities.json 에 반영.
   스키마는 search.formatRepertoireEntry / buildInstrumentRepContent 와 호환된다."""

from __future__ import annotations

import json
from pathlib import Path


def Leipzig_streich_common_video_ba_early() -> str:
    """ap_st PDF — Bachelor 1.-4.Sem. Vorauswahl (Alle Streicher/Harfe)."""
    return (
        "영상 길이 20분. 독일어 구두 소개 최대 2분 + 서로 다른 3개 시대에서 자유선곡. "
        "퍼포먼스는 무편집 단일테이프이거나, 곡별 촬영 후 하나의 총영상으로 합쳐 제출 가능. "
        "피아노 반주 선택."
    )


def Leipzig_streich_common_video_ba_late() -> str:
    """Bachelor ab 5. Sem.: 동일 시간·내용 규칙."""
    return Leipzig_streich_common_video_ba_early()


def Leipzig_streich_common_video_master() -> str:
    return Leipzig_streich_common_video_ba_early()


def Leipzig_streich_common_video_meister() -> str:
    """Meisterschüler: 30 Minuten."""
    return (
        "영상 길이 30분. 독일어 구두 소개 최대 2분 + 3 시대 자유선곡. 무편집 또는 곡별 촬영 후 합친 영상 허용. 반주 선택."
    )


REPERTOIRE_LEIPZIG = {
    "출처": "https://www.hmt-leipzig.de/fileadmin/Download-Dokumente/Aufnahmebedingungen/ap_st_2026.pdf (Streichinstrumente/Harfe; Leipzig 14.01.2026)",
    "비고": "동 PDF는 현악·하프 중심. 공통: Bachelor 1.–4. Sem 영상예선(20분·독일어 구두 소개 최대 2분·3 시대) 동일. **플루트·관악 등(ap_bs 등)·성악·피아노 등** 해당 전공 PDF 필수.",
    "바이올린": {
        "영상예선_Vorauswahl_Bachelor_Früh": Leipzig_streich_common_video_ba_early(),
        "현장실기_Bachelor_1bis4Sem": [
            "서로 다른 에포크 **다섯** 작품(악 장 단위 가능)",
            "Bach 파르티타 또는 솔소나타 또는 동급 바로크 적어도 1 악장",
            "Beriot Bruch Kabalewski Lalo Rode Saint-Saëns Spohr Vieuxtemps 또는 동급·고난 협주: 1 악장 **또는** 2+3 악장",
            "클래시즘 소나타·협주 1 악장",
            "20/21세기 1 악장",
            "Rode 또는 Paganini Caprice 하나",
        ],
        "영상예선_Vorauswahl_Bachelor_Ab5Sem": Leipzig_streich_common_video_ba_late(),
        "현장실기_Bachelor_Ab5Sem": "상기 **다섯 작품 블록**과 동등 구조 유지(ap_st PDF 같은 절 차용)",
        "영상예선_Master_Kuenstlicht": Leipzig_streich_common_video_master(),
        "현장실기_Master_Kuenstlicht": [
            "에포크 다른 네 완연 작품 구성 블록",
            "J.S.Bach 솔로에서 적어도 둘이상 악장",
            "무게있는 로망/근대 협주 악장 또는 대형 비르튜오조",
            "Mozart KV216·218·**219** 중 바이올린 협주 **전체 악장** 표기 필요",
            "**1950 이후 모던 소작품 또는 악장**",
        ],
        "영상예선_Konzertexamen_Meisterklasse": Leipzig_streich_common_video_meister(),
        "현장실기_Meisterklassenexam": [
            "다양한 에포크 다섯 작품: 완연 Bach Solo; 전곡 19–20 세기 협주; Mozart 바이올린 협주; 모던(+1950) 악장·소작품; 하나 자유 선택 — PDF 순서 명시 참조",
        ],
    },
    "비올라": {
        "영상예선_Bachelor_Früh": Leipzig_streich_common_video_ba_early(),
        "현장실기_Bachelor_1bis4Sem": [
            "Hoffmeister·Campagnoli·Vieuxtemps·Hermann·Rode 등 또는 동등 에튀드",
            "Bach 첼로 모음·바이올린 파르티타/소나타·Telemann Fantasien 등 **대조** 바로크 악장 **둘**",
            "Hoffmeister Stamitz Benda Zelter 또는 동급 **고전 협주** 1 또는 2+3 악장",
            "Romantisch **또는** zeitgenössisch 선택 한 곡",
        ],
        "영상예선_Bachelor_Ab5Sem": Leipzig_streich_common_video_ba_late(),
        "영상예선_Master_Kuenstlicht": Leipzig_streich_common_video_master(),
        "현장실기_Master_Kuenstlicht": [
            "협주 **1악 + 자유 선택 한 악**",
            "Bach Suite/Sonate/Parita prelude + 다른 악 두 개 자유 선택",
            "에튀드·카프리스 또는 비르투오 소형",
            "소나타/솔 소나타/사이클에서 1+다른 한 악",
            "**최저 세 에포크** + 반드시 **slow movement** 포함 (원문 명시)",
        ],
        "Instrumentalpädagoge_Hinweis": "교육(Instrumentalpädagogik)·일부 마스터 트랙: PDF 해당 절(영상+Violine 줄과 같은 4작품+Hauptfach+방법 교시) 차용 필요.",
        "Meisterklassenexam": [
            "**완연 네 작품** 최저 **세 에포크**: 협주 1건, Bach Solo, 소나타, **1950+ 모던 하나** 최소 하나 암송",
        ],
    },
    "첼로": {
        "영상예선_Bachelor_Früh": Leipzig_streich_common_video_ba_early(),
        "현장실기_Bachelor_1bis4Sem": [
            "오케 협주 **한 악장**",
            "Bach 무솔로 모음 Prelude + 다른 두 악 자유 선택",
            "에튀드·카프리스 또는 작은 형식 비르투 소품",
            "자유 작품 하나 — **반드시 세 에포크+슬로우 포함**",
        ],
        "영상예선_Bachelor_Ab5Sem": Leipzig_streich_common_video_ba_late(),
        "현장실기_Bachelor_Ab5Sem": [
            "반대 성격 에튀드·카프리스 두 곡",
            "Bach 솔로 또는 비교 문헌 악장",
            "무게있는 로망/근대 협주 악장 또는 비르투오소 형식",
            "작은 장르 또는 현대 (원문 명시)",
        ],
        "영상예선_Master_Kuenstlicht": Leipzig_streich_common_video_master(),
        "현장실기_Master_Kuenstlicht": [
            "협주 1악+다른 악 각각 자유 선택",
            "Bach Solo Suite **BWV1010–1012** 중 Prelude + 다른 두 악",
            "에튀드·카프리스 또는 작은 장르 비르투 소품",
            "소나타/솔 소나타/사이클에서 1+다른 한 악",
            "세 에포크+slow movement 포함 (원문)",
        ],
        "Instrumentalpädagoge_Block": "**교육** 트랙 Violoncello: PDF 줄 (협주+Bach+BWV1010선+…) 동 절 차용.",
        "Meisterklassenexam": "**Violoncello**: PDF 줄 — 네 완연 작품, Haydn 등 협주 코퍼스 지정 포함 (원문 순서 차용)",
    },
    "콘트라바스": {
        "영상예선_Bachelor_Früh": Leipzig_streich_common_video_ba_early(),
        "현장실기_Bachelor_1bis4Sem": [
            "3옥타브 테크 프로그램",
            "에튀드·카프리스",
            "바로크 소나타 두 악 이상",
            "고전/낭만 협주 **빠른 악** 최소 하나",
            "세 에포크+slow movement 포함 필수",
        ],
        "영상예선_Bachelor_Ab5Sem": Leipzig_streich_common_video_ba_late(),
        "영상예선_Master": Leipzig_streich_common_video_master(),
        "석사KontrabassHarfe_Modul": "**석사/일부 과정**: Kontrabass+Harfe 공통 블록 — 세 작품 다른 시대+Bach 또는 비교 고전 라인+대형 협주 또는 비르투 소품+모던 (동 PDF p.6)",
        "Meisterklassenexam_Block": "**Meister**: 네 에포크, Bach 라인 협주 지정 포함 (예 Vanhal/Ditters 등 PDF 표기 순서 차용)",
    },
    "하프": {
        "영상예선_Bachelor_Früh": Leipzig_streich_common_video_ba_early(),
        "현장실기_Bachelor_1bis4Sem": [
            "에튀드 예: Bochsa Dizzi Nadermann Goddefroid",
            "다른 에포 두 작품 (핸셀 Concerto급 · Glinka Nocturne·Mozart Thema변주 등 난도 지시)",
            "오케스트라 발췌 (예 차이코프스키 발레 카덴차)",
        ],
        "석사_Master_KontrabassHarfe_Modul": "**석사** Kontra+Harfe 공통 프로그램 모듈 (동 PDF 줄)",
        "Meister_Ensemble": Leipzig_streich_common_video_meister(),
    },
}


def detm_ba_orch(branch: dict) -> dict:
    """Bachelor Orchestermusiker 블록 (영상+현장)."""
    out = dict(branch)
    out["추가_의무후보"] = "같은 PDF §1.2: 간이 피아노 두 곡 + AML/Tonsatz(서면)·청음 필기 테스트"
    return out


REPERTOIRE_DETMOLD = {
    "출처": "https://www.hfm-detmold.de/fileadmin/lia_hfm_2014/pool/Studiendokumente/Studiengangsdokumente_allgemein/Eignungspruefungsordnungen/Eignungspruefungsordnung_BA_Anhang_2026_02_06.pdf — §1.1 Orchester Hauptfächer Bachelor",
    "비고": "아래는 **Bachelor of Music Orchestermusiker** 기준이다. 학교 목록에는 성악·작곡 등이 포함되지만 이 PDF §2 이하 다른 학제를 사용한다면 해당 장을 직접 연다.",
    "바순": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분, 여러 스타일에포크 작품.",
            "현장_Präsenzprüfung": [
                "최소 20분 프로그램 (악장 단위 허용) 여러 에포크",
                "실기 시 prima vista 가능",
            ],
        }
    ),
    "하프": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "영상 길이 10–15분. 여러 시대.",
            "현장_Präsenzprüfung": [
                "최소 20분 프로그램 (단일 악장 허용) 여러 시대",
                "1960년 이후 작곡 된 작품 1개 포함",
            ],
        }
    ),
    "호른": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분, 프로그램 자유.",
            "현장_Präsenzprüfung": [
                "20분 프로그램, 호른 레파토르 서로 다른 시대, 중간 난도.",
                "(악장 단위 허용)",
            ],
        }
    ),
    "클라리넷": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분, 여러 시대.",
            "현장_Präsenzprüfung": [
                "최소 20분 프로그램, 여러 시대",
                "prima vista 가능",
            ],
        }
    ),
    "콘트라바스": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분 여러 에포크.",
            "현장_Präsenzprüfung": [
                "20분 프로그램(악장 허용) 여러 시대·prima vista 가능",
                "표 PDF와 동 내용",
            ],
        }
    ),
    "오보에": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분 여러 시대.",
            "현장_Präsenzprüfung": [
                "최소 20분 프로그램, 여러 시대",
                "prima vista 가능",
            ],
        }
    ),
    "트럼펫": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "입시 프로그램 중 최소 20분 분량!",
            "현장_Präsenzprüfung": [
                "중간 난도 30분 프로그램, 여러 에포크, **20·21세기 작품 하나 필수**",
                "**완연 작품만** B♭ 또는 Perinet.",
            ],
        }
    ),
    "트롬본": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분, 프로그램 자유.",
            "현장_Präsenzprüfung": [
                "20분 중간 난도, 트럼본 레파토르 서로 다른 에포크 (악장 허용)",
                "테크닉 과제·Blattlesen(시 즉시 연주) 가능",
            ],
        }
    ),
    "튜바": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "입시 프로그램 분량 최소 20분!",
            "현장_Präsenzprüfung": [
                "필수: Boris Grigoriev Etüde Nr.50 (무빈)",
                "선택: Gregson Concerto Hindemith Sonate Schumann 3 Fantasy Plog Eccles Bach II 등 목록 글제 **최소 2악장**",
            ],
        }
    ),
    "플루트": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분 여러 시대 작품!",
            "현장_Präsenzprüfung": [
                "최소 20분 프로그램 (악장 허용) 여러 에포크",
                "실기 prima vista 가능",
            ],
        }
    ),
    "타악기": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "**30분** — 소·팀파니 스네아·실로폰 마림바 타암벡 첸 등 에튀드 묶음 (PDF 명세)",
            "현장_Präsenzprüfung": [
                "30–40분 **완전 작품 형태** 프로그램: 소에튀드·파우켄·마림바·탬버린 각각 + Prima Vista",
                "예시 PDF 페이지 §1.1 i",
            ],
        }
    ),
    "비올라": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "15–20분, 입시 프로그램 분량!",
            "현장_Präsenzprüfung": [
                "정확히 30분 프로그램, 최소 두 시대+Bach 산출 한 악장/작품",
            ],
        }
    ),
    "바이올린": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "15–20분 여러 에포크.",
            "현장_Präsenzprüfung": [
                "최소 30분, 두 시대 이상, 솔로 악장 **또는** 에튀드 하나 포함 (**완연 악장만**)",
                "기교 심문·교수 면접 가능",
            ],
        }
    ),
    "첼로": detm_ba_orch(
        {
            "영상예선_Vorauswahl": "최소 20분, 프로그램의 일부.",
            "현장_Präsenzprüfung": [
                "적어도 30분 프로그램, **세 개 완전 작품 서로 다른 시대** 포함",
                "20세기 작품 하나, 오케스트라 반주 있는 협주, 솔로 첼로 작품 포함 (PDF 문자 그대로)",
            ],
        }
    ),
}


def main() -> None:
    root = Path(__file__).resolve().parent
    path = root / "universities.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    for s in data["universities"]:
        if s["id"] == 14:
            s["repertoire"] = REPERTOIRE_LEIPZIG
        elif s["id"] == 5:
            s["repertoire"] = REPERTOIRE_DETMOLD
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("updated id 5 (Detmold) + id 14 (Leipzig) repertoire -> structured objects")


if __name__ == "__main__":
    main()
