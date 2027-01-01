import type { PolicyInput } from "./schema";

/**
 * 제2차 공공기관 지방이전 계획: 대상·협의 과정·한국은행·종전 부지.
 *
 * 대통령 X 글 답글에 "해당 기관과 협의하지 않고 일방적으로 통보했다", "한국은행 이전은 중앙은행의
 * 독립성을 해칠 수 있다", "비게 될 땅과 자리, 자금을 둘러싼 이권 때문에 추진한다"는 말이 달렸다
 * (잼통 Voice). 협의가 있었는지는 정부와 한은·노조의 말이 갈리므로 양쪽을 나란히 적는다.
 *
 * ★ 9월에 나온 이전 원칙은 policy:progress-check-2026-12#claim-public-agency-relocation에 있다.
 * ★ 2027-01-01 12월 31일 고시(140곳)·여야 한국은행법 개정안·6개 기관 노조 집회를 더했다. 업적은 achievements/agency-relocation.
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #338, #340. 모든 claim은 출처 본문과 대조했다.
 */
export const AGENCY_RELOCATION_2026: PolicyInput = {
  slug: "agency-relocation-2026",
  title: "제2차 공공기관 지방이전: 대상·협의·한국은행·떠난 땅의 쓰임",
  scope:
    "2026년 12월 23일 발표된 제2차 공공기관 지방이전 계획의 대상과 절차, 사전 협의를 둘러싼 정부와 한국은행·노조의 엇갈린 주장, 한국은행 독립성 논쟁, 종전 부지 활용과 이전 비용, 12월 31일 이전공공기관 고시와 한국은행법 개정안",
  ministries: ["국토교통부", "국무조정실"],
  categories: ["region", "institution"],
  asOf: "2027-01-01",
  rumors: [
    {
      id: "rumor-no-consult",
      text: "공공기관 이전을 해당 기관과 충분히 협의하거나 토론하지 않고 일방적으로 통보했다",
      claimIds: ["claim-bok-no-consult", "claim-union", "claim-gov-consult", "claim-gov-process", "claim-procedure", "claim-rally"],
    },
    {
      id: "rumor-independence",
      text: "한국은행 이전은 일반 공공기관 이전과 다른 문제로, 중앙은행의 독립성을 해칠 수 있다",
      claimIds: ["claim-bok-plan", "claim-bok-law", "claim-bok-governor", "claim-independence-reply"],
    },
    {
      id: "rumor-land",
      text: "공공기관 이전은 균형발전이 아니라 비게 될 땅과 자리, 자금을 둘러싼 이권 때문에 추진한다",
      claimIds: ["claim-purpose", "claim-land-principle", "claim-land-undecided", "claim-cost"],
    },
  ],
  claims: [
    {
      id: "claim-plan",
      text:
        "정부는 2026년 12월 23일 수도권 공공기관 340곳을 검토해 174곳을 옮기는 제2차 공공기관 지방이전 계획을 발표했다. 108곳은 잔류 기준에 " +
        "따라 수도권에 남고, 58곳은 법령상 이전 대상이 아니어서 빠졌다. 이전은 2027년 하반기에 시작할 예정이다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-insight-20261223"],
      verified: true,
    },
    {
      id: "claim-purpose",
      text:
        "정부는 이전의 목적을 균형발전으로 설명하며, 종사자 약 3만 5천 명과 가족·연관 산업까지 약 7만 5천 명의 인구 분산, 10년간 지방 일자리 " +
        "약 5만 개를 기대한다고 했다. 아직 이뤄진 결과가 아니라 정부의 추산이다.",
      assertionType: "CLAIM",
      assertedBy: "정부(제2차 공공기관 지방이전 계획)",
      sourceIds: ["src-ar-insight-20261223"],
      verified: true,
    },
    {
      id: "claim-procedure",
      text:
        "이번 발표로 모든 것이 정해진 것은 아니다. 국토교통부 장관은 기관별 세부 계획을 세운 뒤 지방시대위원회 심의·의결을 거쳐 실제 이전 인원을 " +
        "확정한다고 했다. 이전 지원과 정주여건 개선방안은 지방자치단체·노동계와 협의해 2027년 1분기에 따로 발표할 계획이다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-ajunews-20261223", "src-ar-insight-20261223"],
      verified: true,
    },
    {
      id: "claim-bok-plan",
      text:
        "한국은행은 세종 이전 대상에 들어갔지만 시기와 범위는 정해지지 않았다. 정부는 중앙은행의 상징성과 독자성을 감안해 행정수도 완성 추이를 " +
        "보아가며 추진하고, 이전 시기와 범위, 한국은행법 개정을 한국은행과 협의하겠다고 밝혔다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-polinews-20261223"],
      verified: true,
    },
    {
      id: "claim-bok-law",
      text: "현행 한국은행법 제7조는 주된 사무소를 서울에 두도록 하고 있어, 본점을 옮기려면 국회에서 법을 고쳐야 한다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-polinews-20261223"],
      verified: true,
    },
    {
      id: "claim-gazette",
      text:
        "국토교통부는 2026년 12월 31일 법령을 고치지 않아도 되는 140곳과 이전 지역을 관보에 고시했다. 한국은행·예금보험공사·농협중앙회 등 나머지 " +
        "34곳은 관련 법률이나 시행령을 고친 뒤 차례로 고시할 계획이다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-ksw-20261231", "src-ar-herald-20261231"],
      verified: true,
    },
    {
      id: "claim-bok-bills",
      text:
        "한국은행법 개정안은 반대 방향으로 둘이 나왔다. 더불어민주당 강준현 의원 등은 12월 23일 주된 사무소를 세종으로 바꾸는 안을, 국민의힘 의원 " +
        "14명은 24일 한국은행을 이전 대상에서 빼는 안을 냈다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-cctoday-20261228"],
      verified: true,
    },
    {
      id: "claim-rally",
      text:
        "한국은행·예금보험공사·SGI서울보증·한국투자공사·한국교직원공제회·코트라 노조는 12월 31일 광화문에서 집회를 열고 계획 철회와 노조가 참여하는 " +
        "협의기구 구성을 요구했다. 주최 측은 1만여 명이 모였다고 추산했다.",
      assertionType: "CLAIM",
      assertedBy: "한국은행 등 6개 기관 노조",
      sourceIds: ["src-ar-nocut-20261231"],
      verified: true,
    },
    {
      id: "claim-bok-no-consult",
      text: "이동렬 한국은행 조사국장은 12월 17일 \"한은 측과 한 번도 상의나 협의가 없었다는 점이 가장 큰 문제\"라고 말했다.",
      assertionType: "CLAIM",
      assertedBy: "이동렬 한국은행 조사국장",
      sourceIds: ["src-ar-joongang-20261218"],
      verified: true,
    },
    {
      id: "claim-union",
      text:
        "양대노총 공공부문노조 공동대책위원회는 12월 23일 \"대상 기관과 이전 지역이 일방적으로 발표된 것을 강력히 규탄한다\"며 선정 근거 공개, " +
        "기관별 이전 영향평가, 노동조건에 대한 단체교섭을 요구했다.",
      assertionType: "CLAIM",
      assertedBy: "양대노총 공공부문노조 공동대책위원회",
      sourceIds: ["src-ar-hansbiz-20261223"],
      verified: true,
    },
    {
      id: "claim-gov-consult",
      text:
        "홍지선 국토교통부 장관은 2025년부터 전 공공기관을 전수조사했고 그때 한국은행도 의견자료를 냈다며 \"인지를 못 했다는 말은 사실이 아니다\"라고 " +
        "반박했다. 의견자료를 받은 것과 이전 여부를 놓고 협의한 것은 다른 일이며, 자료의 내용은 보도에 나오지 않는다.",
      assertionType: "CLAIM",
      assertedBy: "홍지선 국토교통부 장관",
      sourceIds: ["src-ar-newsis-20261223", "src-ar-ajunews-20261223"],
      verified: true,
    },
    {
      id: "claim-gov-process",
      text:
        "국토교통부 장관은 2025년 10월 대상 기관 전수조사를 시작했고, 지방시대위원회 논의와 국토교통부 주관 노정 협의를 각각 14번 거쳤다고 설명했다.",
      assertionType: "CLAIM",
      assertedBy: "홍지선 국토교통부 장관",
      sourceIds: ["src-ar-brief-20261223"],
      verified: true,
    },
    {
      id: "claim-bok-governor",
      text:
        "신현송 한국은행 총재는 12월 16일 임직원에게 보낸 글에서 \"한은은 행정기관이 아니다\"라며 본점 이전이 중앙은행 제도에 대한 신뢰와 " +
        "대외신인도를 떨어뜨릴 수 있다고 우려했다. 이창용 전 총재와 전직 금융통화위원들도 반대했다.",
      assertionType: "CLAIM",
      assertedBy: "신현송 한국은행 총재 등",
      sourceIds: ["src-ar-polinews-20261223"],
      verified: true,
    },
    {
      id: "claim-independence-reply",
      text:
        "더불어민주당은 중앙은행의 독립성은 법률과 금융통화위원회의 독립적 의사결정 구조에서 나오므로 본점 이전만으로 훼손되지 않는다고 반박했다. " +
        "국토교통부 장관은 정책 연관성이 있는 한국은행은 세종에, 금융시장과 직접 이어진 국책은행은 서울에 두기로 했다고 설명했다.",
      assertionType: "CLAIM",
      assertedBy: "더불어민주당·국토교통부 장관",
      sourceIds: ["src-ar-polinews-20261223", "src-ar-newsis-20261223"],
      verified: true,
    },
    {
      id: "claim-president",
      text:
        "대통령은 12월 26일 X에서 국민의힘이 한국은행 춘천 이전을 공약한 적이 있다며 세종 이전에 반대하는 이유를 공식적으로 밝혀 달라고 했고, " +
        "납득할 설명이 있으면 \"이전을 재검토할 수도 있다\"고 적었다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-herald-20261226"],
      verified: true,
    },
    {
      id: "claim-land-principle",
      text:
        "국토교통부 장관은 기관이 떠난 땅은 팔아서 이전 비용을 대는 것이 원칙이고, 규모가 큰 부지는 수도권 주택공급 택지로 쓰는 방안을 먼저 " +
        "검토한다고 밝혔다. 174곳 가운데는 건물을 빌려 쓰는 기관도 있다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-newsis-20261223"],
      verified: true,
    },
    {
      id: "claim-land-undecided",
      text:
        "어느 땅을 누구에게 팔고 어디에 집을 지을지는 아직 정해지지 않았다. 정부는 2027년 2분기까지 「종전부동산 처리 및 재원조달 방안」을 " +
        "마련할 계획이고, 예상 공급 물량은 내놓지 않았다.",
      assertionType: "FACT",
      sourceIds: ["src-ar-ajunews-20261223", "src-ar-newsis-20261223"],
      verified: true,
    },
    {
      id: "claim-land-critique",
      text:
        "국토교통부는 필요하면 민간 매각도 검토한다고 했다. 이를 두고 국공유 재산의 민간 매각에 부정적이던 정부 기조와 어긋난다는 지적, 공공임대로 " +
        "쓰면 이전 비용 회수가 늦어진다는 지적이 함께 나왔다.",
      assertionType: "OPINION",
      sourceIds: ["src-ar-newspim-20261227"],
      verified: true,
    },
    {
      id: "claim-cost",
      text:
        "정부는 이번 이전에 드는 비용을 공개하지 않았다. 국토교통부 장관은 1차 이전에 약 24조 원이 들었고 이번에는 그보다 적을 것으로 본다고 했다. " +
        "한국은행은 본점 이전에만 9,600억~1조 원 이상이 들 것으로 추산했다.",
      assertionType: "CLAIM",
      assertedBy: "국토교통부 장관·한국은행",
      sourceIds: ["src-ar-newsis-20261223", "src-ar-ajunews-20261223", "src-ar-joongang-20261218"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-bok-no-consult", "claim-union", "claim-rally", "claim-bok-governor", "claim-land-critique"],
  timeline: [
    { id: "t-governor", date: "2026-12-16", datePrecision: "day", title: "한국은행 총재, 이전 반대 글", summary: "신뢰와 대외신인도 훼손 우려.", claimIds: ["claim-bok-governor"] },
    { id: "t-plan", date: "2026-12-23", datePrecision: "day", title: "제2차 이전 계획 발표", summary: "174곳, 2027년 하반기 시작.", claimIds: ["claim-plan", "claim-bok-plan", "claim-union"] },
    { id: "t-question", date: "2026-12-26", datePrecision: "day", title: "대통령, 국민의힘에 공개 질의", summary: "춘천은 되고 세종은 안 되는 이유.", claimIds: ["claim-president"] },
    { id: "t-gazette", date: "2026-12-31", datePrecision: "day", title: "140곳 이전 대상 고시", summary: "한국은행 등 34곳은 법령 개정 뒤.", claimIds: ["claim-gazette"] },
    { id: "t-rally", date: "2026-12-31", datePrecision: "day", title: "6개 기관 노조 광화문 집회", summary: "계획 철회 요구.", claimIds: ["claim-rally"] },
  ],
  gaps: [
    "한국은행이 정부에 낸 의견자료의 내용과 제출일은 공개되지 않아, 협의가 충분했는지는 판단하지 않았다.",
    "한국은행의 이전 시기와 범위, 기관별 종전 부지의 매각·활용 계획, 총비용은 아직 정해지거나 발표되지 않았다.",
    "특정인이나 업체가 이전 부지로 이익을 얻는다는 구체적 근거를 제시한 보도는 찾지 못했다. 부지별 처리 방안이 나와야 확인할 수 있다.",
  ],
  sources: [
    { id: "src-ar-brief-20261223", title: "제2차 공공기관 지방이전 계획 발표(합동브리핑 전문·질의응답)", publisher: "대한민국 정책브리핑 · 관계부처 합동", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156795115", publishedAt: "2026-12-23", type: "official", license: "public" },
    { id: "src-ar-ksw-20261231", title: "[참고] 제2차 공공기관 지방 이전, 이전공공기관 지정 고시(국토교통부 보도자료 전재)", publisher: "한국사회복지저널", url: "https://www.ksw-news.com/news/articleView.html?idxno=3083352", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-ar-herald-20261231", title: "마사회·코트라 등 140개 공공기관 이전대상 고시", publisher: "헤럴드경제", url: "https://biz.heraldcorp.com/article/10984877", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-ar-cctoday-20261228", title: "한국은행 세종 이전법에 '맞불' 여야 입법전쟁 본격화", publisher: "충청투데이", url: "https://www.cctoday.co.kr/news/articleView.html?idxno=2242883", publishedAt: "2026-12-28", type: "press", license: "link-only" },
    { id: "src-ar-nocut-20261231", title: "눈보라에도 노조 '1만명' 광화문 집결…지방이전 즉각 철회 촉구", publisher: "노컷뉴스", url: "https://nocutnews.co.kr/news/6629621", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-ar-insight-20261223", title: "'공공기관 174곳' 이전 확정에 3만5천명 지방 이동 전망... 지원금 최대 2510만원", publisher: "인사이트", url: "https://www.insight.co.kr/news/587270", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-ar-ajunews-20261223", title: "홍지선 국토부 장관, \"2차 공공기관 이전 비용 24조원 밑돌 전망\"", publisher: "아주경제", url: "https://www.ajunews.com/view/20261223144154558", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-ar-newsis-20261223", title: "국토장관 \"이전 기관 부지, 택지 활용…수도권 주택난 해결\"[일문일답]", publisher: "뉴시스(네이트 전재)", url: "https://news.nate.com/view/20261223n16656", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-ar-polinews-20261223", title: "[이슈] 한은 세종 이전 소식에 '발칵'…노조 \"정부와 전면전\" 민주당 \"스스로 실천하라\"", publisher: "폴리뉴스", url: "https://www.polinews.co.kr/news/articleView.html?idxno=751532", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-ar-joongang-20261218", title: "한은 총재도 노조도 '세종 이전설' 반발…\"파업·소송 불사\"", publisher: "중앙일보(네이트 전재)", url: "https://m.news.nate.com/view/20261218n00208", publishedAt: "2026-12-18", type: "press", license: "link-only" },
    { id: "src-ar-hansbiz-20261223", title: "양대노총, 174개 공공기관 지방이전 반발…\"선정 근거 공개해야\"", publisher: "한스경제", url: "http://www.hansbiz.co.kr/news/articleView.html?idxno=897571", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-ar-herald-20261226", title: "李 \"한은, 춘천 이전 공약했던 국힘…세종 반대 이유 제시하라\"", publisher: "헤럴드경제(네이트 전재)", url: "https://news.nate.com/view/20261226n05558", publishedAt: "2026-12-26", type: "press", license: "link-only" },
    { id: "src-ar-newspim-20261227", title: "공공기관 종전 부동산 민간에 팔아 이전비용 마련…핵심 부지는 공공으로", publisher: "뉴스핌(네이트 전재)", url: "https://news.nate.com/view/20261227n00995", publishedAt: "2026-12-27", type: "press", license: "link-only" },
  ],
};
