import type { PolicyInput } from "./schema";

/**
 * 대선 공약·국정과제 이행 점검 (2026년 12월).
 *
 * 10월 점검(pledge-check-2026, tasks-check-2026) 뒤 두 달 사이에 확인된 진행을 모았다.
 * 이미 업적·정책 페이지에 있는 사실은 그 claim을 바로 잇고, 여기에는 사이트에 없던
 * 사실만 둔다. 규칙은 같다 — 법은 발의·통과·공포·시행을 갈라 적고, 정부의 계획은
 * "밝혔다"로 적는다.
 *
 * ★ 2026-12-13 처음 등록, 같은 날 각 출처 기사 본문과 대조했다.
 */
export const PROGRESS_CHECK_2026_12: PolicyInput = {
  slug: "progress-check-2026-12",
  title: "대선 공약·국정과제 이행 점검 (2026년 12월)",
  scope:
    "2026년 10~12월에 확인된 대선 공약·123대 국정과제 관련 법안 발의·국회 의결·제도 출범·정부 발표의 사실관계",
  ministries: [],
  categories: ["institution", "welfare", "economy"],
  asOf: "2026-12-13",
  claims: [
    {
      id: "claim-eitc",
      text:
        "국회는 2026년 12월 2일 본회의에서 정부가 낸 2026년 세제개편 관련 법안 11건(소득세법·법인세법·조세특례제한법 등)을 " +
        "의결했다. 노컷뉴스는 의결된 주요 개정 내용으로 근로장려금 소득요건을 단독가구 2,600만 원, 홑벌이 3,700만 원, " +
        "맞벌이 5,200만 원으로, 최대 지급액을 180만·310만·360만 원으로 올린 것을 소개했고, 확대된 제도는 2028년 5월 " +
        "정기신청분부터 적용된다고 전했다.",
      assertionType: "FACT",
      sourceIds: ["src-nocut-tax-20261203"],
      verified: true,
    },
    {
      id: "claim-retirement-bill",
      text:
        "더불어민주당 정년연장특별위원회 위원장 소병훈 의원이 2026년 12월 3일 고령자고용법 개정안을 대표발의했다. " +
        "법정 정년을 2029년 61세로 올린 뒤 2년마다 1세씩 높여 2037년 65세에 이르게 하고, 원안대로 통과되면 " +
        "2028년 1월 1일부터 정년퇴직자가 원하면 원칙적으로 재고용하도록 한다. 법안은 국회를 통과하지 않았고 노사 모두 반발하고 있다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-retirement-20261206"],
      verified: true,
    },
    {
      id: "claim-jeonnam-gwangju-act",
      text:
        "전남광주통합특별시 설치를 위한 특별법이 2026년 3월 1일 국회 본회의에서 재석 175명 중 찬성 159명으로 가결됐다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-jeonnam-gwangju-act"],
      verified: true,
    },
    {
      id: "claim-jeonnam-gwangju-launch",
      text:
        "전남광주통합특별시는 2026년 7월 1일 0시 특별시의회 첫 임시회를 열고 공식 출범했다. 6·3 지방선거에서 뽑힌 " +
        "민형배 초대 시장이 이날부터 임기를 시작했다.",
      assertionType: "FACT",
      sourceIds: ["src-tf-jeonnam-gwangju-launch"],
      verified: true,
    },
    {
      id: "claim-public-agency-relocation",
      text:
        "국토교통부는 2026년 9월 3일 '2차 공공기관 지방이전 원칙·추진방향'을 발표했다. 수도권 잔류 최소화와 기존 혁신도시 " +
        "중심 배치 등을 원칙으로 하고, 원거리 우대수당(2년간 최대 월 20만 원)과 조기이전 수당(최대 월 50만 원)을 새로 두며, " +
        "선도기관은 이르면 2027년부터 민간 건물을 임차해 이전을 시작할 예정이라고 밝혔다. 이전 대상 기관 목록은 발표에 없었다.",
      assertionType: "FACT",
      sourceIds: ["src-asiae-public-agency"],
      verified: true,
    },
    {
      id: "claim-flagship-univ",
      text:
        "교육부는 2026년 9월 1일 '서울대 10개 만들기'의 첫 집중 지원 대상(거점국립대 패키지 지원대학)으로 부산대·전남대·충남대를 " +
        "선정했다. 각 대학에 연간 1,000억 원씩 5년간 5,000억 원을 투입한다.",
      assertionType: "FACT",
      sourceIds: ["src-hankyung-flagship-univ"],
      verified: true,
    },
    {
      id: "claim-flagship-2027",
      text:
        "2026년 12월 국회를 통과한 2027년도 교육부 예산에는 거점국립대 추가 지원 대학 1곳을 위한 700억 원이 반영됐다. " +
        "교육부는 특정 대학을 내정하지 않았고 평가를 거쳐 선정한다는 입장이다. 교육부 장관은 10월 7일 국정감사에서 " +
        "2곳 이상 추가 지원을 추진하겠다고 했었다.",
      assertionType: "FACT",
      sourceIds: ["src-segye-flagship-2027"],
      verified: true,
    },
  ],
  timeline: [
    { id: "t-jg-act", date: "2026-03-01", datePrecision: "day", title: "전남광주 통합특별법 국회 통과", summary: "재석 175명 중 찬성 159명.", claimIds: ["claim-jeonnam-gwangju-act"] },
    { id: "t-jg-launch", date: "2026-07-01", datePrecision: "day", title: "전남광주통합특별시 출범", summary: "초대 시장 민형배.", claimIds: ["claim-jeonnam-gwangju-launch"] },
    { id: "t-univ", date: "2026-09-01", datePrecision: "day", title: "거점국립대 3곳 선정", summary: "부산대·전남대·충남대, 5년간 5,000억 원씩.", claimIds: ["claim-flagship-univ"] },
    { id: "t-agency", date: "2026-09-03", datePrecision: "day", title: "2차 공공기관 이전 원칙 발표", summary: "선도기관은 2027년부터 이전 예정.", claimIds: ["claim-public-agency-relocation"] },
    { id: "t-tax", date: "2026-12-02", datePrecision: "day", title: "세제개편 법안 국회 의결", summary: "근로장려금 소득요건·지급액 상향, 2028년 5월 신청분부터.", claimIds: ["claim-eitc"] },
    { id: "t-retire", date: "2026-12-03", datePrecision: "day", title: "정년 65세 법안 발의", summary: "2029년 61세 → 2037년 65세.", claimIds: ["claim-retirement-bill"] },
  ],
  gaps: [
    "근로장려금 확대는 언론 보도로 확인했다. 공포된 조세특례제한법 조문과는 대조하지 못했다. 자녀장려금 확대 여부도 확인하지 못했다.",
    "2차 공공기관 이전 대상과 지역은 이 점검 뒤인 2026년 12월 23일에 발표됐다. 내용은 정책 팩트 「제2차 공공기관 지방이전」에 있다.",
    "2027년 거점국립대 추가 지원 대학이 어디인지는 확정 발표를 찾지 못했다.",
    "디지털자산기본법은 2026년 12월 3일 국회 정무위원회 공청회 단계라는 보도만 찾았고, 감사원법 개정(감사위원회 의결 확대)은 국회 통과를 확인하지 못했다. 두 항목은 '확인 전'으로 둔다.",
    "해상풍력 1차 예비지구가 지정됐는지는 확인하지 못했다. 국무조정실은 2026년 9월 2일 첫 해상풍력발전위원회를 열었다고 밝혔다.",
  ],
  sources: [
    { id: "src-nocut-tax-20261203", title: "중소기업, 중견기업 성장 후에도 3년간 세제 혜택…성장 사다리 넓힌다", publisher: "노컷뉴스", url: "https://www.nocutnews.co.kr/news/6616743", publishedAt: "2026-12-03", type: "press", license: "link-only" },
    { id: "src-newsis-retirement-20261206", title: "2029년부터 단계적 연장…노사 합의 불발에 與 입법 착수[정년 65세 시대①]", publisher: "뉴시스", url: "https://newsis.com/view/NISX20261205_0003897088", publishedAt: "2026-12-06", type: "press", license: "link-only" },
    { id: "src-newsis-jeonnam-gwangju-act", title: "40년 만에 '한 지붕'…광주·전남 통합시대 7월 개막", publisher: "뉴시스", url: "https://www.newsis.com/view/NISX20260301_0003531085", publishedAt: "2026-03-01", type: "press", license: "link-only" },
    { id: "src-tf-jeonnam-gwangju-launch", title: "자정에 문 연 전남광주통합특별시…민형배 시장 첫날은 '균형'과 '성장'", publisher: "더팩트", url: "https://news.tf.co.kr/read/ogmeta/2338316.htm", publishedAt: "2026-07-01", type: "press", license: "link-only" },
    { id: "src-asiae-public-agency", title: "수도권 잔류 최소화·내년 선도기관 이전…정부, 공공기관 이전 원칙 확정", publisher: "아시아경제", url: "https://view.asiae.co.kr/article/2026090311305221962", publishedAt: "2026-09-03", type: "press", license: "link-only" },
    { id: "src-hankyung-flagship-univ", title: "'서울대 만들기' 부산·전남·충남대부터…5000억씩 지원", publisher: "한국경제", url: "https://www.hankyung.com/article/2026090175251", publishedAt: "2026-09-01", type: "press", license: "link-only" },
    { id: "src-segye-flagship-2027", title: "'서울대 10개 만들기' 추가 지원 1곳만 증액… 전북대·지역사회 반발 확산", publisher: "세계일보", url: "https://www.segye.com/newsView/20261206509104", publishedAt: "2026-12-06", type: "press", license: "link-only" },
  ],
};
