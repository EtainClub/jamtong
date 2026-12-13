import type { PolicyInput } from "./schema";

/**
 * 2027년 예산안: 총지출, 미래대응기금, 청년 주거·자산형성, R&D.
 *
 * 「극단적 진영주의는 경계해야」 등 답글에 "2027년 예산안을 세대별 항목(일자리·주거·자산형성)과
 * 수치로 정리해 달라", "기술·과학 분야 투자를 늘려 달라", "대학 기숙사를 늘려 청년 월세 부담을
 * 낮춰 달라"는 요청이 달렸다(잼통 Voice). 9월 1일 정부 예산안의 큰 숫자를 적는다.
 *
 * ★ 예산안은 국회 심의로 바뀐다. 정부안 기준이며, 12월 2일 국회 통과로 바뀐 미래대응기금만 따로 적었다.
 * ★ 출산·아동 지원액은 policy:child-benefits-total에 있다.
 * ★ 2026-10-31 처음 등록 — 잼통 Voice 이슈 #132, #145, #163.
 * ★ 2026-11-03 시정연설(11.2)의 재정 수치를 더했다. 정부 설명이므로 CLAIM이다.
 *   연설 원문은 언행 `words:budget-speech-2027`에 있다.
 * ★ 2026-12-05 보충 — 잼통 Voice 이슈 #332(미래대응기금 확정과 초과세수).
 * ★ 2026-12-13 확정 예산 총지출(825조 원)·증감·국가채무비율을 보도 세 건으로 대조해 더했다. 홈의 예산 카드가 이 claim을 쓴다.
 */
export const BUDGET_2027: PolicyInput = {
  slug: "budget-2027",
  title: "2027년 예산안: 총지출·미래대응기금·청년·R&D",
  scope:
    "2026년 9월 1일 정부가 낸 2027년 예산안의 총지출·세입, 미래대응기금, 청년 공공임대·청년미래적금·우리아이자립펀드, 정부 R&D 예산, 12월 2일 국회 통과 때 바뀐 미래대응기금 규모와 운용 규칙",
  ministries: ["기획예산처", "과학기술정보통신부"],
  categories: ["economy", "welfare"],
  asOf: "2026-12-13",
  rumors: [
    {
      id: "rumor-generations",
      text: "2027년 예산안을 세대별 항목(일자리·주거·자산형성)과 수치로 정리해 알려 달라",
      claimIds: ["claim-total", "claim-fund", "claim-youth"],
    },
    {
      id: "rumor-science",
      text: "기술·과학 분야 투자를 늘려 달라",
      claimIds: ["claim-rnd"],
    },
    {
      id: "rumor-dorm",
      text: "대학 기숙사를 재건축해 1인실을 크게 늘려 청년 월세 부담을 낮춰 달라",
      claimIds: ["claim-dorm", "claim-youth"],
    },
  ],
  claims: [
    {
      id: "claim-total",
      text:
        "정부는 2027년 총지출을 약 820조 9천억 원으로 편성했다. 2026년 본예산(727조 9천억 원)보다 약 93조 원(12.8%) 많다. " +
        "총수입은 880조 8천억 원(국세 584조 4천억 원)으로 잡았다.",
      assertionType: "FACT",
      sourceIds: ["src-mtn-20260901"],
      verified: true,
    },
    {
      id: "claim-fund",
      text:
        "반도체 호황에 따른 세수로 162조 3천억 원 규모의 미래대응기금을 만들어 청년·성장동력·지역·교육 4개 분야에 45조 4천억 원을 " +
        "쓰고, 약 104조 4천억 원은 세입 변동과 위기에 대비해 남겨 둔다. 이 때문에 2027년 국채 신규 발행은 12조 5천억 원 줄어든다.",
      assertionType: "FACT",
      sourceIds: ["src-mtn-20260901"],
      verified: true,
    },
    {
      id: "claim-youth",
      text:
        "청년 분야에는 청년 공공임대 10만 6천 호, 역세권 중대형 공공임대 2만 호 신규 공급, 청년미래적금 소득요건 폐지(정부 매칭 " +
        "일반 6%·우대 15%·비수도권 중소기업 저소득 청년 최대 25%), 일경험·직업훈련 72만 명이 담겼다. 출생부터 18세까지 연 최대 " +
        "120만 원을 넣는 우리아이자립펀드도 새로 편성됐다.",
      assertionType: "FACT",
      sourceIds: ["src-mtn-20260901"],
      verified: true,
    },
    {
      id: "claim-rnd",
      text:
        "정부 R&D 예산은 39조 5천억 원으로 2026년보다 약 4조 원(11.2%) 늘어 역대 최대다. 신규 사업 3조 3천억 원, 반도체·피지컬 AI·AI " +
        "데이터센터 3대 메가 프로젝트 5조 8천억 원, 첨단바이오 2조 2천억 원, 양자 3,700억 원 등이다.",
      assertionType: "FACT",
      sourceIds: ["src-sbsbiz-20000332006"],
      verified: true,
    },
    {
      id: "claim-dorm",
      text:
        "대학 기숙사는 한국사학진흥재단의 사학진흥기금으로 짓는 '행복기숙사'가 있다. 학교 부지에 짓는 사립형과, 국·공유지에 특수목적법인이 지어 " +
        "여러 대학 학생이 함께 쓰는 연합형이 있으며, 사회적 배려 대상자를 우선 선발한다.",
      assertionType: "FACT",
      sourceIds: ["src-kasfo-happy-dorm"],
      verified: true,
    },
    {
      id: "claim-speech-restructure",
      text:
        "이재명 대통령은 2026년 11월 2일 국회 시정연설에서 모든 재정사업을 제로베이스에서 재검토해 2,100여 개 기존 사업 폐지를 " +
        "포함한 6,476개 사업, 총 107조 2천억 원을 구조조정했고, 혼인·출산 세액공제 등 17개 조세지출 1조 9천억 원을 재정지원으로 " +
        "돌렸으며, 지방우대 사업을 61개로 늘렸다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "이재명 대통령",
      sourceIds: ["src-president-speech-20261102"],
      verified: true,
    },
    {
      id: "claim-speech-fiscal",
      text:
        "같은 연설에서 대통령은 GDP 대비 관리재정수지가 2026년 -3.9%에서 2027년 -0.1%로 20년 만에 가장 양호해지고, GDP 대비 " +
        "국가채무 비율은 51.6%에서 48.3%로 낮아진다고 밝혔다. 국채는 발행하지만 대부분 기존 국채 상환에 써 순증가분이 거의 없다고 " +
        "설명했다. 정부안 기준 전망이며, 기획예산처 원자료와는 대조하지 않았다.",
      assertionType: "CLAIM",
      assertedBy: "이재명 대통령",
      sourceIds: ["src-president-speech-20261102"],
      verified: true,
    },
    {
      id: "claim-speech-deadline",
      text:
        "대통령은 예산안과 부수법안이 법정기한인 12월 2일까지 확정되도록 국회의 협력을 요청하고, 심의 과정에서 여야 의견을 듣고 " +
        "더 나은 대안을 반영하겠다고 했다. 예산안은 국회 심의로 바뀔 수 있다.",
      assertionType: "FACT",
      sourceIds: ["src-president-speech-20261102"],
      verified: true,
    },
    {
      id: "claim-passed-fund",
      text:
        "국회는 2026년 12월 2일 본회의에서 2027년 예산안과 기금운용계획안을 통과시켰다. 미래대응기금의 순운용 규모는 2026년 초과세수를 더 반영해 " +
        "정부 잠정안 162조 3천억 원에서 201조 5천억 원으로 늘었고, 지출사업은 정부안 45조 3,625억 원에서 38조 9,666억 원으로 14.1% 줄었다.",
      assertionType: "FACT",
      sourceIds: ["src-herald-20261202"],
      verified: true,
    },
    {
      id: "claim-passed-total",
      text:
        "국회가 2026년 12월 2일 확정한 2027년 예산의 총지출은 825조 원(825조 260억 원)이다. 정부안(820조 9천억 원)에서 6조 2천억 원을 깎고 " +
        "10조 3천억 원을 늘려 4조 1천억 원 순증했고, 2026년 본예산(727조 9천억 원)보다 13.3% 많다. GDP 대비 국가채무 비율은 정부안 48.3%에서 48.0%로 낮아졌다. " +
        "예산안은 재석 251명 중 찬성 181명, 반대 34명, 기권 36명으로 의결됐다.",
      assertionType: "FACT",
      sourceIds: ["src-korea-20261203", "src-jkn-20261203", "src-issueon-20261209"],
      verified: true,
    },
    {
      id: "claim-passed-rules",
      text:
        "국회 심사에서 정부가 국회 의결 없이 기금 주요 항목 지출을 바꿀 수 있는 한도는 정부안 30%에서 20%로 줄었고, 기금 여유자금으로 국채를 " +
        "갚을 수 있는 법적 근거가 생겼다. 2027년 신규 국채 발행은 정부안에서 12조 5천억 원을 줄인 데 이어 국회가 5조 원을 더 줄여 모두 17조 5천억 원 감축한다.",
      assertionType: "FACT",
      sourceIds: ["src-herald-20261202"],
      verified: true,
    },
    {
      id: "claim-fund-critique",
      text: "정부안의 지출 변경 재량 30%를 두고 국회의 예산 심의권을 침해한다는 지적이 나왔고, 기금 운용 방식은 여야 쟁점이었다.",
      assertionType: "OPINION",
      sourceIds: ["src-herald-20261202"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-fund-critique"],
  timeline: [
    {
      id: "t-budget",
      date: "2026-09-01",
      datePrecision: "day",
      title: "2027년 예산안 국무회의 의결",
      summary: "총지출 820조 9천억 원.",
      claimIds: ["claim-total", "claim-fund", "claim-youth", "claim-rnd"],
    },
    {
      id: "t-speech",
      date: "2026-11-02",
      datePrecision: "day",
      title: "대통령 국회 시정연설",
      summary: "구조조정 107조 2천억 원, 국가채무 비율 48.3% 전망을 밝히고 12월 2일까지 처리를 요청했다.",
      claimIds: ["claim-speech-restructure", "claim-speech-fiscal", "claim-speech-deadline"],
    },
    {
      id: "t-passed",
      date: "2026-12-02",
      datePrecision: "day",
      title: "2027년 예산안 국회 통과",
      summary: "총지출 825조 원(정부안 대비 4조 1천억 원 순증). 미래대응기금 201조 5천억 원, 지출사업 39조 원.",
      claimIds: ["claim-passed-total", "claim-passed-fund", "claim-passed-rules"],
    },
  ],
  gaps: [
    "연령·세대별 예산 배분을 집계한 정부 자료는 찾지 못했다.",
    "2027년 예산안의 행복기숙사 지원 규모와 1인실 비중은 교육부 예산안 원문에서 확인하지 못했다.",
    "확정 예산의 분야별 증감은 국회 의결 원문으로 대조하지 못했다(총지출·순증액·국가채무비율은 정책브리핑과 보도로 대조).",
    "미래대응기금 설치법의 표결 결과와 공포·시행일은 원문으로 확인하지 못했다.",
  ],
  sources: [
    {
      id: "src-korea-20261203",
      title: "2027년 예산 825조 원 확정…양극화 해소·민생안정 대폭 보강",
      publisher: "대한민국 정책브리핑",
      url: "https://www.korea.kr/news/policyNewsView.do?newsId=148977090",
      publishedAt: "2026-12-03",
      type: "official",
      license: "public",
    },
    {
      id: "src-jkn-20261203",
      title: "2027년 예산 825조원 확정…국회서 4.1조원 순증",
      publisher: "재경일보",
      url: "https://news.jkn.co.kr/post/1141126",
      publishedAt: "2026-12-03",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-issueon-20261209",
      title: "국회, 2027년 예산 825조 원 확정…재석 251명 중 찬성 181명, 5년 만에 정부안보다 4조1000억 원 늘렸다",
      publisher: "이슈온",
      url: "https://www.issueon.co.kr/news/articleView.html?idxno=14571",
      publishedAt: "2026-12-09",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-herald-20261202",
      title: "미래대응기금 201조원 규모 확정…사업비는 6.4조 줄어 39조원[2027년 예산]",
      publisher: "헤럴드경제",
      url: "https://biz.heraldcorp.com/article/10957322",
      publishedAt: "2026-12-02",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-president-speech-20261102",
      title: "11/2(월) 2027년 예산안 시정연설",
      publisher: "청와대",
      url: "https://www.president.go.kr/speeches/TBnRP9k3",
      publishedAt: "2026-11-02",
      type: "official",
      license: "public",
    },
    {
      id: "src-mtn-20260901",
      title: "정부, 내년 821조 슈퍼예산 편성…반도체 세수로 162조 '미래대응기금'",
      publisher: "MTN",
      url: "https://news.mtn.co.kr/news-detail/2026090110252964642",
      publishedAt: "2026-09-01",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-sbsbiz-20000332006",
      title: "내년 정부 R&D 예산 39조5천억원 '역대 최대' [2027 예산안]",
      publisher: "SBS Biz",
      url: "https://biz.sbs.co.kr/amp/article/20000332006",
      publishedAt: "2026-09-01",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-kasfo-happy-dorm",
      title: "행복기숙사 지원사업",
      publisher: "한국사학진흥재단",
      url: "https://www.kasfo.or.kr/kasfo/945/subview.do",
      type: "official",
      license: "public",
    },
  ],
};
