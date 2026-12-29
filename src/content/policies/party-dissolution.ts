import type { PolicyInput } from "./schema";

/**
 * 위헌정당 해산심판의 요건과 정부 입장.
 *
 * 대통령 X 글 답글에 "비상계엄을 옹호한 국민의힘에 대해 위헌정당 해산심판을 청구해야 한다"는 말이
 * 달렸다(잼통 Voice). 누가 어떤 요건으로 청구할 수 있는지와 법무부의 입장을 적는다. 해산해야 하는지는
 * 의견이므로 판정하지 않는다.
 *
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #336. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const PARTY_DISSOLUTION: PolicyInput = {
  slug: "party-dissolution",
  title: "위헌정당 해산심판: 요건과 정부 입장",
  scope:
    "헌법상 정당해산심판의 청구 주체와 요건, 2014년 통합진보당 결정의 기준, 국민의힘 해산 청구에 대한 이재명 정부 법무부의 입장(2026년 9~12월)",
  ministries: ["법무부", "헌법재판소"],
  categories: ["institution"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-file",
      text: "비상계엄을 옹호한 국민의힘에 대해 위헌정당 해산심판을 청구해야 한다",
      claimIds: ["claim-who", "claim-standard", "claim-moj", "claim-minister", "claim-outlook"],
    },
  ],
  claims: [
    {
      id: "claim-who",
      text:
        "헌법 제8조 제4항에 따라 정당의 목적이나 활동이 민주적 기본질서에 위배될 때 정부가 헌법재판소에 해산을 제소할 수 있다. 정부는 국무회의 " +
        "심의를 거쳐 청구하고, 헌법재판관 6명 이상이 찬성해야 해산된다.",
      assertionType: "FACT",
      sourceIds: ["src-pd-seoul-20250217"],
      verified: true,
    },
    {
      id: "claim-standard",
      text:
        "헌법재판소는 통합진보당 결정에서 민주적 기본질서에 실질적 해악을 끼칠 '구체적 위험성'이 있어야 하고, 형사처벌이나 선거 같은 다른 수단으로 " +
        "막을 수 없을 때 '최후의 수단'으로만 해산할 수 있다는 기준을 세웠다. 2014년의 이 결정이 정부 수립 이후 유일한 해산 결정이다.",
      assertionType: "FACT",
      sourceIds: ["src-pd-nocut-20261204", "src-pd-seoul-20250217"],
      verified: true,
    },
    {
      id: "claim-moj",
      text:
        "법무부는 2026년 9월 국회에 낸 자료에서 국민의힘에 대한 정당해산심판 청구를 \"현재까지 별도로 검토한 사실이 없다\"고 밝혔다. 요건을 " +
        "검토하겠다고 했던 김승원 법무부 장관 후보자는 9월 19일 사퇴해 취임하지 않았다.",
      assertionType: "FACT",
      sourceIds: ["src-pd-munhwa-20260926"],
      verified: true,
    },
    {
      id: "claim-minister",
      text: "이용철 법무부 장관은 후보자 때인 11월 인사청문회 서면답변에서 헌법재판소 결정 취지에 비춰 정당해산심판은 \"매우 신중히 접근할 필요가 있다\"고 답했다.",
      assertionType: "FACT",
      sourceIds: ["src-pd-mbc-20261123"],
      verified: true,
    },
    {
      id: "claim-courts",
      text:
        "대법원은 2026년 11월 19일 한덕수 전 총리 사건에서 12·3 비상계엄이 그 자체로 위헌·위법하다고 밝혔다. 한편 계엄 해제 표결을 방해한 혐의로 " +
        "기소된 추경호 당시 국민의힘 원내대표는 1심에서 무죄를 선고받았다.",
      assertionType: "FACT",
      sourceIds: ["src-pd-nocut-20261204"],
      verified: true,
    },
    {
      id: "claim-outlook",
      text:
        "헌법연구관 출신 황도수 변호사는 이런 기준에 비춰 \"위헌정당 해산은 어려울 것\"이라고 내다봤다. 헌법재판소는 형사재판 결과와 상관없이 " +
        "판단하므로, 전망이지 결론은 아니다.",
      assertionType: "OPINION",
      sourceIds: ["src-pd-nocut-20261204"],
      verified: true,
    },
    {
      id: "claim-abuse",
      text: "정당해산제도는 집권당이 소수당을 압박하거나 없애는 수단으로 남용될 수 있다는 비판도 있다.",
      assertionType: "OPINION",
      sourceIds: ["src-pd-seoul-20250217"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-outlook", "claim-abuse"],
  timeline: [
    { id: "t-upp", date: "2014-12", datePrecision: "month", title: "통합진보당 해산 결정", summary: "재판관 8대 1, 유일한 사례.", claimIds: ["claim-standard"] },
    { id: "t-moj", date: "2026-09-26", datePrecision: "day", title: "법무부 \"검토한 사실 없다\" 보도", summary: "국회 제출 자료.", claimIds: ["claim-moj"] },
    { id: "t-minister", date: "2026-11-23", datePrecision: "day", title: "법무부 장관 후보자 \"매우 신중히\"", summary: "인사청문회 서면답변.", claimIds: ["claim-minister"] },
  ],
  gaps: [
    "정부가 국민의힘 해산심판을 청구했거나 청구를 결정했다는 자료는 2026년 12월 29일 현재 찾지 못했다.",
    "이 문제에 대한 이재명 대통령의 직접 발언은 찾지 못했다.",
  ],
  sources: [
    { id: "src-pd-seoul-20250217", title: "정치적 압박 수단 변질… 헌법 8조 4항 '정당해산제'를 해산하라", publisher: "서울신문", url: "https://m.seoul.co.kr/news/2025/02/17/20250217010001", publishedAt: "2025-02-17", type: "press", license: "link-only" },
    { id: "src-pd-munhwa-20260926", title: "[단독] 김승원 \"국힘 정당해산 요건 검토\" 밝혔지만…법무부 \"현재까지 별도 검토한 사실 없어\"", publisher: "문화일보", url: "https://www.munhwa.com/article/11619517", publishedAt: "2026-09-26", type: "press", license: "link-only" },
    { id: "src-pd-mbc-20261123", title: "이용철 '국민의힘 정당해산심판' \"매우 신중히 접근해야\"", publisher: "MBC", url: "https://imnews.imbc.com/news/2026/society/article/6867786_36918.html", publishedAt: "2026-11-23", type: "press", license: "link-only" },
    { id: "src-pd-nocut-20261204", title: "헌재 이어 대법도 '12·3내란=위헌'…국힘 '정당해산' 가능할까", publisher: "네이트 뉴스", url: "https://m.news.nate.com/view/20261204n01801", publishedAt: "2026-12-04", type: "press", license: "link-only" },
  ],
};
