import type { PolicyInput } from "./schema";

/**
 * 고속도로 휴게소 운영구조 개편.
 *
 * 잼통 Voice 방문자가 고속도로 휴게소 개혁이 어디까지 왔는지 자료를 요청했다. 2026년 7월
 * 개편방안과 10월 직계약 시범사업 공고, 그에 대한 비판을 적는다.
 *
 * ★ 2026-12-05 처음 등록 — 잼통 Voice 이슈 #328. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const HIGHWAY_REST_AREAS: PolicyInput = {
  slug: "highway-rest-areas",
  title: "고속도로 휴게소 운영구조 개편과 직계약 시범사업",
  scope:
    "2026년 7월 9일 국토교통부의 휴게소 운영구조 개편방안(다단계 계약 폐지, 수수료 인하, 도로공사 퇴직자 단체 배제), 10월 30일 직계약 시범사업 공고, 입찰 자격 논란",
  ministries: ["국토교통부", "한국도로공사"],
  categories: ["economy", "welfare"],
  asOf: "2026-12-05",
  rumors: [],
  claims: [
    {
      id: "claim-structure",
      text:
        "국토교통부는 2026년 7월 9일 휴게소 운영구조 개편방안을 발표했다. 그동안 입점업체가 중간 운영업체에 내는 수수료는 매출의 평균 33%, " +
        "최대 51%였다. 다단계 구조를 없애 공공관리회사가 입점업체와 직접 계약하게 하고, 입점업체 평균 임대료를 매출의 8~9% 수준으로 낮춘다는 계획이다.",
      assertionType: "FACT",
      sourceIds: ["src-rest-newsis-20260709"],
      verified: true,
    },
    {
      id: "claim-public-company",
      text:
        "공공관리회사는 2027년 초 정부 출자 회사나 도로공사 자회사 형태로 세울 예정이고, 8개 휴게소에 먼저 적용한 뒤 넓힌다는 계획이다. " +
        "민자 고속도로 휴게소에는 이 방안을 적용하기 어렵다고 했다.",
      assertionType: "FACT",
      sourceIds: ["src-rest-newsis-20260709"],
      verified: true,
    },
    {
      id: "claim-doseong",
      text:
        "도로공사 퇴직자 단체 「도성회」와 그 자회사는 휴게소 사업 참여가 금지된다. 이번 입찰부터 퇴직자 단체가 세운 법인에는 25점을 감점한다.",
      assertionType: "FACT",
      sourceIds: ["src-rest-newsis-20260709", "src-rest-etoday-20261030"],
      verified: true,
    },
    {
      id: "claim-pilot",
      text:
        "국토부와 도로공사는 10월 30일부터 여주·군위·장유·월출산 휴게소와 대천·합천호 휴게소 상·하행 등 8곳에서 직계약 시범사업에 참여할 " +
        "입점업체 10곳을 모집했다. 선정은 12월 초에 마치고 2027년 설 연휴부터 새 서비스를 낸다는 계획이다.",
      assertionType: "FACT",
      sourceIds: ["src-rest-etoday-20261030"],
      verified: true,
    },
    {
      id: "claim-threshold",
      text:
        "경향신문은 도로공사가 편의점·커피점·푸드코트 입찰 자격으로 \"최근 2년 연속으로 30억원 이상\" 매출을 제시했다고 보도했다. 중소기업기본법 " +
        "시행령의 음식점업 소기업 기준(연 매출 15억 원 이하)의 두 배이며, 대상 휴게소 입점업체 23곳 가운데 17곳이 이 기준 이하라는 지적이다. " +
        "도로공사는 당시 확정된 사항이 아니라고 했다.",
      assertionType: "FACT",
      sourceIds: ["src-khan-20260928"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-threshold"],
  timeline: [
    {
      id: "t-plan",
      date: "2026-07-09",
      datePrecision: "day",
      title: "휴게소 운영구조 개편방안",
      summary: "수수료 33% → 8~9%, 도성회 배제.",
      claimIds: ["claim-structure", "claim-doseong"],
    },
    {
      id: "t-pilot",
      date: "2026-10-30",
      datePrecision: "day",
      title: "직계약 시범사업 공고",
      summary: "8개 휴게소, 입점업체 10곳.",
      claimIds: ["claim-pilot"],
    },
  ],
  gaps: [
    "12월 초로 예정된 시범사업 사업자 선정 결과는 2026년 12월 5일 현재 확인하지 못했다.",
    "최종 공고에서 입찰 매출 기준이 바뀌었는지는 확인하지 못했다.",
    "직계약 뒤 휴게소 음식값이 실제로 얼마나 내렸는지는 시범사업 시작 전이라 자료가 없다.",
  ],
  sources: [
    {
      id: "src-rest-newsis-20260709",
      title: "비싼 휴게소 음식값 잡는다…다단계 운영 구조 대수술",
      publisher: "뉴시스",
      url: "https://mobile.newsis.com/view/NISX20260709_0003702881",
      publishedAt: "2026-07-09",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-rest-etoday-20261030",
      title: "고속도로 휴게소 수수료 확 낮춘다…퇴직자 단체 신규 참여 금지",
      publisher: "이투데이",
      url: "https://www.etoday.co.kr/news/view/2641955",
      publishedAt: "2026-10-30",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-khan-20260928",
      title: "[단독]고속도로 휴게소 입찰 '30억' 문턱, 소상공인 넘을 수 있나",
      publisher: "경향신문",
      url: "https://khan.co.kr/article/202609280600021",
      publishedAt: "2026-09-28",
      type: "press",
      license: "link-only",
    },
  ],
};
