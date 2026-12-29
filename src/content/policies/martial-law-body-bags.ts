import type { PolicyInput } from "./schema";

/**
 * 비상계엄 '시체가방'(영현백) 의혹의 사실관계.
 *
 * 12월 28일 대통령이 공유한 글에 "시체가방 챙겨매고 국회의원 죽이려고 했던 윤석열"이라는 대목이
 * 있었고, 답글에 "시체가방 이야기는 가짜뉴스다"라는 말이 달렸다(잼통 Voice). 구매 기록은 있지만
 * 계엄용이라는 근거는 확인되지 않았고, 육군은 부인했다. 있는 사실과 의혹을 갈라 적는다.
 *
 * ★ 대통령이 공유한 글의 표현도 검증 대상이다. 유리하게 적지 않는다.
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #337. 모든 claim은 출처 본문과 대조했다.
 */
export const MARTIAL_LAW_BODY_BAGS: PolicyInput = {
  slug: "martial-law-body-bags",
  title: "비상계엄 '시체가방' 의혹: 확인된 것과 확인되지 않은 것",
  scope:
    "2024년 12월 육군의 영현백(시신을 임시 보관하는 가방) 납품과 종이관 문의를 둘러싼 의혹, 육군과 2군단의 해명, 2026년 12월 28일 대통령이 공유한 글의 표현",
  ministries: ["국방부", "육군"],
  categories: ["institution"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-fake",
      text: "대통령이 공유한 글에 담긴 '시체가방' 이야기는 사실이 아닌 가짜뉴스다",
      claimIds: ["claim-shared", "claim-stock", "claim-army", "claim-coffin", "claim-notebook"],
    },
  ],
  claims: [
    {
      id: "claim-shared",
      text:
        "대통령은 2026년 12월 28일 0시 3분 X에서 \"시체가방 챙겨매고 국회의원 죽이려고 했던 윤석열은 자유주의자이고 이재명은 독재자입니까?\"라는 " +
        "더불어민주당 당원의 글을 공유했다. 대통령이 직접 쓴 본문에는 '시체가방'이라는 말이 없다.",
      assertionType: "FACT",
      sourceIds: ["src-bb-x-20261228", "src-bb-nate-20261228"],
      verified: true,
    },
    {
      id: "claim-stock",
      text:
        "육군의 영현백은 2024년 1월 1,883개에서 12월 4,940개로 늘었다. MBC는 2025년 3월 이를 보도하며 비상계엄을 전후해 다수의 사망자를 대비한 것이 " +
        "아니냐는 의혹을 전했다. 수량이 늘어난 것은 군 자료로 확인된 사실이고, 계엄에 대비했다는 것은 의혹이다.",
      assertionType: "FACT",
      sourceIds: ["src-bb-mbc-20250319", "src-bb-wikitree-20250321"],
      verified: true,
    },
    {
      id: "claim-army",
      text:
        "육군은 2022년 합참 지침에 따라 2024년 6월 계약한 물량이 계엄 뒤인 12월 11일에 납품된 것이라며, 계엄과 연계됐다는 보도는 \"사실과 다르다\"고 했다.",
      assertionType: "CLAIM",
      assertedBy: "육군",
      sourceIds: ["src-bb-wikitree-20250321"],
      verified: true,
    },
    {
      id: "claim-coffin",
      text:
        "2군단 소속 군무원이 2024년 8월 22일 민간 업체에 종이관 1천 개의 가격 등을 물은 일도 보도됐다. 실제로 사지는 않았다. 2군단은 훈련 중 전시 " +
        "사망자 처리를 아이디어 차원에서 논의하다 실효성이 없어 중단했다고 해명했다.",
      assertionType: "CLAIM",
      assertedBy: "MBC 보도, 2군단 해명",
      sourceIds: ["src-bb-mbc-20250319"],
      verified: true,
    },
    {
      id: "claim-notebook",
      text:
        "정치인을 해치려 했다는 의혹은 영현백과 별개의 자료에서 나왔다. MBC는 노상원 전 정보사령관 수첩에 이재명 당시 민주당 대표 등이 'A급' 수거 대상으로 " +
        "적혀 있고, 처리 방안으로 \"수집소 이송 중 사고, 가스, 폭파, 침몰, 격침\"이 적혀 있었다고 보도했다.",
      assertionType: "CLAIM",
      assertedBy: "MBC 보도",
      sourceIds: ["src-bb-mbc-20250319"],
      verified: true,
    },
    {
      id: "claim-critic",
      text:
        "MBC 제3노조는 영현백이 계엄이 끝난 뒤에 납품됐고 종이관 문의도 수첩 작성 시점보다 앞선다며 MBC 보도를 허위라고 비판하고 사과와 징계를 요구했다.",
      assertionType: "CLAIM",
      assertedBy: "MBC노동조합(제3노조)",
      sourceIds: ["src-bb-wikitree-20250321"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-army", "claim-critic"],
  timeline: [
    { id: "t-coffin", date: "2024-08-22", datePrecision: "day", title: "2군단 군무원, 종이관 문의", summary: "구매는 하지 않았다.", claimIds: ["claim-coffin"] },
    { id: "t-delivery", date: "2024-12-11", datePrecision: "day", title: "영현백 납품(육군 설명)", summary: "비상계엄 선포 8일 뒤.", claimIds: ["claim-army"] },
    { id: "t-report", date: "2025-03-18", datePrecision: "day", title: "MBC 의혹 보도", summary: "이후 육군이 계엄 연관성을 부인.", claimIds: ["claim-stock", "claim-army"] },
    { id: "t-share", date: "2026-12-28", datePrecision: "day", title: "대통령, 당원 글 공유", summary: "'시체가방' 표현이 담긴 글.", claimIds: ["claim-shared"] },
  ],
  gaps: [
    "내란 특검이나 2차 종합특검이 영현백·종이관 의혹을 수사해 결론을 냈다는 자료는 찾지 못했다. 그래서 계엄에 대비한 물품이었다고도, 의혹이 거짓으로 판명됐다고도 적지 않는다.",
    "윤석열 전 대통령이 '시체가방'을 직접 준비하거나 지시했다는 근거는 찾지 못했다.",
    "노상원 수첩 내용에 대한 법원의 판단은 이 페이지에서 대조하지 않았다.",
  ],
  sources: [
    { id: "src-bb-x-20261228", title: "국민의힘은 독재를 말하기 전에 반성부터 하시기 바랍니다", publisher: "이재명 대통령 X", url: "https://x.com/Jaemyung_Lee/status/2137202611543851214", publishedAt: "2026-12-28", type: "interview", license: "link-only" },
    { id: "src-bb-nate-20261228", title: "국힘 \"독재\" 비판에…李 \"불법계엄 반성부터 하라\"", publisher: "네이트 뉴스", url: "https://news.nate.com/view/20261228n28776", publishedAt: "2026-12-28", type: "press", license: "link-only" },
    { id: "src-bb-mbc-20250319", title: "군 '시신 수송 가방' 3천 개 더 준비했다", publisher: "MBC", url: "https://imnews.imbc.com/replay/2025/nwtoday/article/6697301_36807.html", publishedAt: "2025-03-19", type: "press", license: "link-only" },
    { id: "src-bb-wikitree-20250321", title: "\"계엄 대비해 시신가방 3000개 준비\" MBC 보도, 초대형 오보였다", publisher: "위키트리", url: "https://www.wikitree.co.kr/articles/1035384", publishedAt: "2025-03-21", type: "press", license: "link-only" },
  ],
};
