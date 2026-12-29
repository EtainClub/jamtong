import type { PolicyInput } from "./schema";

/**
 * 해외파병 연장 동의안 (2026년 12월 29일 국회 의결).
 *
 * 대통령 X 글 답글에 "국군 파병 연장안을 통과시킨 것은 국민을 위한 일이 아니다"라는 말이 달렸다
 * (잼통 Voice). 무엇이 연장됐고 무엇이 달라졌는지, 정부가 댄 이유와 반대한 쪽의 이유를 함께 적는다.
 *
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #341. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const OVERSEAS_DEPLOYMENT_2027: PolicyInput = {
  slug: "overseas-deployment-2027",
  title: "해외파병 연장 동의안: 청해부대 작전구역 확대와 찬반",
  scope:
    "2026년 12월 29일 국회를 통과한 청해·아크·동명·한빛부대 파견연장 동의안의 내용, 청해부대 작전구역을 넓힌 이유에 대한 국방부 설명, 진보 야당의 반대 이유",
  ministries: ["국방부", "국회"],
  categories: ["diplomacy"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-not-for-people",
      text: "국군 파병 연장안을 통과시킨 것은 국민을 위한 일이 아니다",
      claimIds: ["claim-extended", "claim-cheonghae", "claim-reason", "claim-no-war", "claim-opposition"],
    },
  ],
  claims: [
    {
      id: "claim-extended",
      text:
        "국회는 2026년 12월 29일 본회의에서 청해부대(소말리아 아덴만), 아크부대(아랍에미리트), 동명부대(레바논), 한빛부대(남수단)의 " +
        "파견 기간을 2027년 12월 31일까지 1년 늘리는 동의안 4건을 의결했다. 새 부대를 보내는 안이 아니라 이미 나가 있는 부대의 연장이다.",
      assertionType: "FACT",
      sourceIds: ["src-od-inews24-20261229", "src-od-khan-20261229"],
      verified: true,
    },
    {
      id: "claim-vote",
      text: "청해부대 동의안은 재석 234명 가운데 찬성 215명, 반대 14명, 기권 5명으로 가결됐다.",
      assertionType: "FACT",
      sourceIds: ["src-od-khan-20261229", "src-od-inews24-20261229"],
      verified: true,
    },
    {
      id: "claim-cheonghae",
      text:
        "청해부대는 기간만 늘어난 것이 아니다. 작전구역이 아덴만 일대에서 오만 두큼항 남단까지 두 배 가까이 넓어지고, 해상초계기 1대와 " +
        "무인 소해 장비 등 기뢰 제거 전력이 더해진다. 인원은 320명에서 395명으로 75명 늘어난다.",
      assertionType: "FACT",
      sourceIds: ["src-od-khan-20261229"],
      verified: true,
    },
    {
      id: "claim-reason",
      text:
        "국방부는 해적 활동이 늘어 기존 작전구역만으로는 우리 선박을 보호하는 데 한계가 있고, 다국적 전력이 호르무즈 해협에 몰리면서 " +
        "오만 남방 해역에 작전 공백이 생겼다고 이유를 설명했다. 부대 임무에는 「국제해상교통로 항행의 자유 수호」가 새로 들어갔다.",
      assertionType: "CLAIM",
      assertedBy: "국방부",
      sourceIds: ["src-od-insight-20261110"],
      verified: true,
    },
    {
      id: "claim-no-war",
      text:
        "국방부는 청해부대가 \"전쟁에 절대 관여하거나 개입하지 않는다는 원칙\" 아래 독자적 지휘체계를 유지한다고 했다. 국회는 동의안 부대의견에 " +
        "미·이란 전쟁에 개입하지 않는다는 원칙을 적었다.",
      assertionType: "CLAIM",
      assertedBy: "국방부·국회(부대의견)",
      sourceIds: ["src-od-insight-20261110", "src-od-khan-20261229"],
      verified: true,
    },
    {
      id: "claim-opposition",
      text:
        "조국혁신당·진보당·기본소득당·사회민주당 등 진보 야당 의원들은 '우회 파병'이라며 반대표를 던졌다. 김준형 조국혁신당 원내대표는 " +
        "반대토론에서 \"청해부대를 오만 남방까지 보내는 것은 위험하다\"고 했고, 전쟁 불개입 부대의견은 법적 효력이 없어 안전장치가 될 수 없다고 주장했다.",
      assertionType: "CLAIM",
      assertedBy: "김준형 조국혁신당 원내대표 등 진보 야당 의원",
      sourceIds: ["src-od-khan-20261229", "src-od-sisaworld-20261229"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-opposition"],
  timeline: [
    { id: "t-cabinet", date: "2026-11-10", datePrecision: "day", title: "청해부대 동의안 국무회의 의결", summary: "작전구역 확대와 전력 보강.", claimIds: ["claim-reason", "claim-no-war"] },
    { id: "t-pass", date: "2026-12-29", datePrecision: "day", title: "파견연장 동의안 4건 국회 통과", summary: "2027년 12월 31일까지 1년 연장.", claimIds: ["claim-extended", "claim-vote"] },
  ],
  gaps: [
    "아크·동명·한빛부대 연장안의 부대별 인원과 예산은 이 페이지가 본 보도에 나오지 않아 적지 않았다.",
    "국회 의안 원문이 아니라 언론 보도와 대조했다.",
  ],
  sources: [
    { id: "src-od-khan-20261229", title: "파병연장안·청년고용법 등 일몰법안 3건 본회의 통과…남은 5건 연내 처리 난항", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612292059025", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-od-inews24-20261229", title: "청해·아크·동명·한빛부대 파견 1년 연장⋯국회 본회의 통과", publisher: "아이뉴스24", url: "https://m.inews24.com/v/9993123", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-od-insight-20261110", title: "'청해부대 작전 구역 확대' 파견 연장안, 국무회의 의결", publisher: "인사이트", url: "https://www.insight.co.kr/news/581425", publishedAt: "2026-11-10", type: "press", license: "link-only" },
    { id: "src-od-sisaworld-20261229", title: "국회, 청해·아크 등 파병 1년 연장 의결…작전구역 오만 외해 확대", publisher: "시사월드", url: "https://www.sisaworld.kr/news/articleView.html?idxno=27586", publishedAt: "2026-12-29", type: "press", license: "link-only" },
  ],
};
