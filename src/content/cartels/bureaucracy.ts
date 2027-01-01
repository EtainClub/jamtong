import { claimSchema, sourceSchema } from "@/content/schema";

import { cartelSchema, type CartelEntry, type CartelInput } from "./schema";

/**
 * 관료 — 공공기관 퇴직자가 일감으로 이어지는 구조와, 기관의 이해가 정책을 막는다는 지적.
 *
 * 처음에는 철도 기관 하나였다. 국토부가 철도 전관 카르텔 근절 TF를 두고 기관별
 * 계약 기준을 고쳤다. 판사·검사 출신의 전관예우는 「전관예우」 표적에 따로 있다.
 *
 * ★ 묶어서 추진 중으로 센다.
 *   국가철도공단과 코레일은 이미 기준을 고쳤지만 에스알과 철도기술연구원은
 *   시범·구축 단계다. 한 점검회의에서 나온 묶음을 쪼개면 출처 하나가 여러
 *   칸을 채운다.
 *
 * ★ 공공기관 지방이전은 2027-01-01 더했다. 대통령은 이 일에 「카르텔」이라는 말을 쓰지 않았다.
 *   쓴 말은 「과도한 조직 이기주의」다. 그 말을 본인의 규정(CLAIM)으로 싣고, 반대하는 노조의
 *   말을 나란히 둔다. 한쪽만 두면 이전에 반대하는 것 자체를 이 위키가 카르텔로 부르는 셈이 된다.
 *
 * ★ 지방이전은 조치 둘로 센다.
 *   140곳은 고시됐고(추진 중) 한국은행은 법을 고치기 전이라 고시되지 않았다(계획). 법적
 *   단계가 달라 나눴다. 옮긴 기관이 없으므로 완료로 세지 않는다.
 */

const sources = [
  sourceSchema.parse({
    id: "src-ct-relocation-fn",
    title: "李대통령 \"공공기관 이전, 과도한 조직 이기주의에 흔들려선 안 돼\"",
    publisher: "파이낸셜뉴스",
    url: "https://www.fnnews.com/news/202612291014115750",
    publishedAt: "2026-12-29",
    type: "press",
    license: "link-only",
  }),
  sourceSchema.parse({
    id: "src-ct-relocation-nocut",
    title: "눈보라에도 노조 '1만명' 광화문 집결…지방이전 즉각 철회 촉구",
    publisher: "노컷뉴스",
    url: "https://nocutnews.co.kr/news/6629621",
    publishedAt: "2026-12-31",
    type: "press",
    license: "link-only",
  }),
];

const claims = [
  claimSchema.parse({
    id: "ct-relocation-president",
    text:
      "이재명 대통령은 2026년 12월 29일 국무회의에서 정치권이 선거 때마다 균형발전을 약속하고도 선거가 끝나면 “이해관계자들의 저항과 반발을 의식해서 공약 이행을 미뤄 왔던 것이 사실”이라고 말했다. 공공기관 지방 이전에 대한 합리적인 의견과 우려는 경청해 반영하되 “과도한 조직 이기주의와 국민적 상식과 동떨어진 억지 주장에는 한 치의 흔들림도 있어서는 안 되겠다”고 했다.",
    assertionType: "CLAIM",
    assertedBy: "이재명 대통령",
    sourceIds: ["src-ct-relocation-fn"],
    verified: true,
  }),
  claimSchema.parse({
    id: "ct-relocation-union",
    text:
      "한국은행·예금보험공사 등 6개 기관 노조는 2026년 12월 31일 공동 집회에서 “기준도 원칙도 협의도 없는 정부의 일방적 강제이전 계획을 즉각 철회하고 원점 재검토하라”고 요구했다. 선정 근거와 이전 비용, 심의 자료를 공개하고 노조가 참여하는 협의기구를 만들라고도 했다.",
    assertionType: "CLAIM",
    assertedBy: "한국은행 등 6개 기관 노조",
    sourceIds: ["src-ct-relocation-nocut"],
    verified: true,
  }),
];

const raw: CartelInput = {
  id: "bureaucracy",
  slug: "bureaucracy",
  name: "관료",
  summary:
    "공공기관 퇴직자가 그 기관의 일감으로 이어지는 구조와, 기관의 반발로 미뤄졌다는 지방이전을 다룹니다. 철도 기관들이 퇴직자 관련 계약 제한을 늘렸고, 정부는 수도권 공공기관 174곳의 이전 계획을 내고 140곳을 고시했습니다.",
  problems: [
    {
      id: "br-relocation-president",
      text:
        "대통령은 역대 정치권이 이해관계자의 반발 때문에 지방이전 약속을 미뤄 왔다며, 합리적인 우려는 반영하되 조직 이기주의에는 흔들리지 말라고 했습니다. 이것은 본인의 규정입니다. 대통령이 이 일을 두고 ‘카르텔’이라고 말한 자료는 찾지 못했습니다.",
      claimId: "ct-relocation-president",
      headline: "과도한 조직 이기주의",
      tags: ["저항과 반발", "공약 이행"],
    },
    {
      id: "br-relocation-union",
      text:
        "이전 대상 기관의 노조는 반대로, 문제는 정부의 결정 방식이라고 말합니다. 선정 기준과 비용을 공개하지 않았고 당사자와 합의하지 않았다는 주장입니다.",
      claimId: "ct-relocation-union",
      headline: "기준도 원칙도 협의도 없는",
      tags: ["선정 근거", "이전 비용", "심의 자료"],
    },
  ],
  achievementSlugs: ["agency-relocation"],
  milestoneIds: ["ct-rail-revolving"],
  measures: [
    {
      id: "br-relocation-gazette",
      title: "수도권 공공기관 지방이전 — 174곳 중 140곳 고시",
      status: "ongoing",
      date: "2026-12-31",
      datePrecision: "day",
      ref: "agency-relocation#ar-gazette",
      note: "법령을 고치지 않아도 되는 140곳과 이전 지역이 관보에 고시됐습니다. 기관별 이전계획을 세우는 단계이며 옮긴 기관은 아직 없습니다.",
    },
    {
      id: "br-relocation-bok",
      title: "한국은행 세종 이전",
      status: "planned",
      date: "2026-12-23",
      datePrecision: "day",
      ref: "agency-relocation#ar-bok-plan",
      note: "정부 계획에 들어갔지만 시기와 범위는 한국은행과 협의해 정하기로 했고, 한국은행법도 고쳐야 합니다.",
    },
  ],
  openQuestions: [
    "공공기관 174곳을 고른 기관별 심의 자료와 전체 이전 비용은 2027년 1월 1일까지 공개된 것을 찾지 못했습니다.",
    "한국은행법 개정안은 세종 이전안과 이전 방지안이 함께 발의된 상태입니다. 국회가 어느 쪽을 처리할지는 정해지지 않았습니다.",
    "철도 밖의 공공기관(LH 등)에서 이 정부가 새로 낸 전관 차단 조치는 찾지 못했습니다. LH 전관 대책은 2023년 이전 정부의 일입니다.",
    "퇴직공직자 취업제한 제도(공직자윤리법)를 이 정부가 강화한 개정은 확인하지 못했습니다.",
    "철도 기관의 조치로 퇴직자 업체의 수주가 실제로 줄었는지는 아직 재지 않았습니다.",
    "철도기술연구원이 11월까지 만들기로 한 AI 이해충돌 모니터링 시스템이 실제로 구축됐는지 2026년 12월 13일까지 확인하지 못했습니다.",
    "도로공사 퇴직자 단체 도성회를 휴게소 사업에서 빼는 조치는 「휴게소」 표적에 있습니다.",
  ],
  sourceNote:
    "공공기관 지방이전은 2027년 1월 1일, 철도 전관은 2026년 12월 13일 기준으로 보도에서 확인했습니다. " +
    "지방이전에 반대하는 기관이나 노조를 카르텔로 규정하는 뜻이 아닙니다. 대통령의 말과 노조의 말을 나란히 싣습니다.",
};

export const bureaucracy: CartelEntry = {
  cartel: cartelSchema.parse(raw),
  claims,
  sources,
};
