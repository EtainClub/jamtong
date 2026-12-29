import type { PolicyInput } from "./schema";

/**
 * 2026년 12월 대학생·청소년 집회와 정부 입장, 배후 주장.
 *
 * 대통령 X 글 답글에 "거리로 나온 대학생과 청소년에게 답하지 않는다", "학생 시위는 극우 단체와
 * 온라인 커뮤니티가 부추긴 것이다"라는 말이 달렸다(잼통 Voice). 대통령이 답하지 않은 것은 사실이라
 * 그대로 적고, 배후 주장은 누가 무엇을 근거로 말했고 주최 측이 어떻게 반박했는지까지만 적는다.
 *
 * ★ 집회에 나온 학생은 대부분 미성년자이거나 일반인이다. 개인 이름은 적지 않는다.
 * ★ 탄핵 논의의 앞부분은 policy:chief-justice-conflict에 있다.
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #335, #339. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const STUDENT_RALLIES_2026: PolicyInput = {
  slug: "student-rallies-2026",
  title: "대학생·청소년 집회: 요구와 정부 입장, 배후 주장",
  scope:
    "2026년 12월 조희대 대법원장 탄핵소추에 반대하는 대학생·청소년 집회의 규모와 요구, 대통령과 청와대의 입장, 집회 배후를 둘러싼 주장과 반박",
  ministries: ["청와대"],
  categories: ["institution"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-ignored",
      text: "거리로 나온 대학생과 청소년의 목소리에 답하지 않고 방해물로 취급한다",
      claimIds: ["claim-silence", "claim-office", "claim-obstacle-post"],
    },
    {
      id: "rumor-blame-ppp",
      text: "거리로 나온 대학생과 청소년의 시위에는 답하지 않고 국민의힘만 탓한다",
      claimIds: ["claim-silence", "claim-office", "claim-ppp-post"],
    },
    {
      id: "rumor-far-right",
      text: "최근 학생들의 시위와 성명은 극우 단체와 온라인 커뮤니티가 부추긴 것이다",
      claimIds: ["claim-link-report", "claim-organizers", "claim-univ-process", "claim-kim"],
    },
  ],
  claims: [
    {
      id: "claim-univ-rally",
      text:
        "조희대 대법원장 탄핵소추안이 12월 10일 국회를 통과한 뒤 대학가의 규탄이 이어졌고, 12월 23일 밤 국회 앞 전국 대학생 총궐기대회에 주최 측 추산 " +
        "대학생과 시민 8,500여 명이 모였다. 참가자들은 사법부 독립과 헌정질서를 내세워 탄핵소추에 반대했다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-seoul-20261223", "src-sr-busan-20261224"],
      verified: true,
    },
    {
      id: "claim-teen-rally",
      text:
        "12월 27일에는 중고생 등 청소년이 국회 앞에서 '교복행진'을 열었다. 주최 측 추산 2,100여 명이다. 이들은 사법부 독립과 함께, 집회 참여를 이유로 " +
        "학교에서 불이익을 받지 않게 해 달라고 교육부와 교육감들에게 요구했다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-khan-20261227-rally"],
      verified: true,
    },
    {
      id: "claim-silence",
      text:
        "대통령은 12월 29일까지 이 집회와 탄핵소추에 대해 입장을 밝히지 않았다. 11월 29일 기자간담회에서 탄핵 질문에 \"노 코멘트\"라고 답한 것이 " +
        "마지막 언급으로 보도됐다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-khan-20261224", "src-sr-busan-20261224", "src-sr-nate-20261229"],
      verified: true,
    },
    {
      id: "claim-office",
      text:
        "청와대 쪽 설명은 있었다. 성기홍 홍보수석은 \"정치적인 의사 표현이 있는 것이 민주주의 사회\"라며 헌법재판소가 공정하게 판단할 것이라고 했고, " +
        "청와대 관계자는 \"굉장히 엄중하게 바라보고 있다\"면서도 별도 입장을 내는 것은 맞지 않는 것 같다고 했다.",
      assertionType: "CLAIM",
      assertedBy: "성기홍 청와대 홍보수석·청와대 관계자",
      sourceIds: ["src-sr-khan-20261224"],
      verified: true,
    },
    {
      id: "claim-obstacle-post",
      text:
        "대통령은 12월 29일 X에 \"국민과의 약속을 지키는데 방해와 장애물이 너무 많습니다\"라고 적었다. 함께 공유한 것은 공공기관 지방 이전에 관한 " +
        "자신의 글이었고, 본문에 학생이나 집회를 가리키는 말은 없다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-x-20261229", "src-sr-nate-20261229"],
      verified: true,
    },
    {
      id: "claim-ppp-post",
      text:
        "대통령이 12월 28일 X에서 국민의힘을 비판한 글은 공공기관 이전과 '권한' 발언을 '독재 선언'이라고 한 데 대한 반박이었다. 이 글에도 학생 집회에 " +
        "대한 언급은 없다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-x-20261228", "src-sr-segye-20261228"],
      verified: true,
    },
    {
      id: "claim-letter",
      text:
        "청와대가 대학 총장들에게 학생총회를 막아 달라는 공문을 보냈다는 SNS 글에 대해, 청와대 대변인은 12월 29일 \"전혀 사실이 아니다\"라며 수사를 " +
        "의뢰하겠다고 했다. 그 글에는 공문 같은 실물 근거가 없었다.",
      assertionType: "CLAIM",
      assertedBy: "김성완 청와대 대변인",
      sourceIds: ["src-sr-newspim-20261229", "src-sr-herald-20261229"],
      verified: true,
    },
    {
      id: "claim-link-report",
      text:
        "경향신문은 교복행진의 공식 오픈채팅방을 '윤 어게인' 가상 집회를 열었던 청소년 단체 '애국대학' 대표가 개설한 정황이 있고, 운영진이 집회 신고 대표자로 " +
        "그를 지목했다고 보도했다. 한 청소년 집회의 준비 과정에 대한 보도이며, 대학생 집회까지 다룬 것은 아니다.",
      assertionType: "CLAIM",
      assertedBy: "경향신문 보도",
      sourceIds: ["src-sr-khan-20261227-link"],
      verified: true,
    },
    {
      id: "claim-organizers",
      text:
        "교복행진 운영위원회는 애국대학 행사가 아니며 행진을 제안한 사람은 그 대표가 아닌 다른 운영진이라고 반박했다. 기존 단체가 주도하지 않은 학생들의 " +
        "자발적 임시 운영체계이고 특정 정치 세력과 무관하다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "12·27 청소년 교복행진 운영위원회",
      sourceIds: ["src-sr-khan-20261227-link"],
      verified: true,
    },
    {
      id: "claim-univ-process",
      text:
        "대학의 규탄 결의 가운데는 학생총회 투표를 거친 것이 있다. 전남대에서는 투표한 2,103명 가운데 1,914명(91%)이 탄핵소추 규탄 결의안에 찬성했다.",
      assertionType: "FACT",
      sourceIds: ["src-sr-busan-20261224"],
      verified: true,
    },
    {
      id: "claim-kim",
      text:
        "방송인 김어준 씨는 12월 29일 중고생 집회에 \"깊이 관여한 극우가 있는 것 같다\"면서도 배후라고 주장하는 것은 아니라고 했다. 같은 방송에서 박주민 " +
        "더불어민주당 의원은 대학생과 청소년의 집회에 배후가 있다고 생각하지 않는다고 말했다.",
      assertionType: "CLAIM",
      assertedBy: "김어준 씨·박주민 더불어민주당 의원",
      sourceIds: ["src-sr-weeklykhan-20261229"],
      verified: true,
    },
    {
      id: "claim-critique",
      text:
        "여러 신문 사설은 대통령이 다른 현안에는 SNS로 의견을 내면서 이 문제에는 답하지 않는다며 '선택적 침묵'이라고 비판했다.",
      assertionType: "OPINION",
      sourceIds: ["src-sr-mediatoday-20261229"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-silence", "claim-critique"],
  timeline: [
    { id: "t-impeach", date: "2026-12-10", datePrecision: "day", title: "대법원장 탄핵소추안 국회 통과", summary: "대학가 규탄으로 이어졌다.", claimIds: ["claim-univ-rally"] },
    { id: "t-univ", date: "2026-12-23", datePrecision: "day", title: "전국 대학생 총궐기대회", summary: "주최 측 추산 8,500여 명.", claimIds: ["claim-univ-rally"] },
    { id: "t-teen", date: "2026-12-27", datePrecision: "day", title: "청소년 교복행진", summary: "주최 측 추산 2,100여 명.", claimIds: ["claim-teen-rally"] },
    { id: "t-letter", date: "2026-12-29", datePrecision: "day", title: "청와대, '총장 공문' 부인", summary: "수사 의뢰 방침.", claimIds: ["claim-letter"] },
  ],
  gaps: [
    "대통령의 신년 기자회견이 2027년 1월로 예고됐다. 여기서 입장을 밝히면 이 페이지를 고쳐야 한다.",
    "집회를 외부 단체가 기획하거나 돈을 댔는지는 수사나 공식 조사로 확인된 바를 찾지 못했다.",
    "참가 인원은 주최 측 추산이며 경찰 추산은 확인하지 못했다.",
  ],
  sources: [
    { id: "src-sr-seoul-20261223", title: "[속보] '曺탄핵 규탄' 대학생 등 국회앞 총궐기 집회 시작…\"오후 10시 8500명 참여\"", publisher: "서울신문", url: "https://www.seoul.co.kr/news/society/2026/12/23/20261223500297", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-sr-busan-20261224", title: "'조희대 탄핵'에 이 대통령 긴 침묵… 靑 \"탄핵 용인 아냐\"", publisher: "부산일보", url: "https://mobile.busan.com/view/election/view.php?code=2026122414303859464", publishedAt: "2026-12-24", type: "press", license: "link-only" },
    { id: "src-sr-khan-20261224", title: "응원봉으로 탄생한 정권, 대학가 집회로 '흔들'…침묵 길어지는 청와대", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612240601001", publishedAt: "2026-12-24", type: "press", license: "link-only" },
    { id: "src-sr-khan-20261227-rally", title: "교복 청소년 2100여명 운집 \"우리가 배운 삼권분립, 국회는 돌아보라\"", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612272015005", publishedAt: "2026-12-27", type: "press", license: "link-only" },
    { id: "src-sr-khan-20261227-link", title: "\"자발적\"이라는 '청소년 교복행진', 채팅방선 \"대표님입니다\"···극우 성향 '애국대학' 연관 의혹", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612271157001", publishedAt: "2026-12-27", type: "press", license: "link-only" },
    { id: "src-sr-weeklykhan-20261229", title: "김어준 \"중고생 집회에 깊이 관여한 극우 있어···기획·신고·돈 댄 것 학생들 아니야\"", publisher: "주간경향", url: "https://weekly.khan.co.kr/article/202612291957001", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-sr-newspim-20261229", title: "청와대 \"'대학총장에 학생총회 저지 공문' 전혀 사실 아냐\"…수사 의뢰 방침", publisher: "뉴스핌", url: "https://www.newspim.com/news/view/20261229000526", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-sr-herald-20261229", title: "靑 \"대학 총장들에 공문 발송? 전혀 사실 아냐…허위사실 유포 수사 의뢰\"", publisher: "헤럴드경제", url: "https://biz.heraldcorp.com/article/10982721", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-sr-nate-20261229", title: "이 대통령 \"돌멩이의 도움 필요한 때\"···SNS 통해 지지층 결집 메시지", publisher: "네이트 뉴스", url: "https://m.news.nate.com/view/20261229n33449", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-sr-mediatoday-20261229", title: "중고생까지 조희대 탄핵 반대 집회… 언론, 대통령 침묵 비판", publisher: "미디어오늘", url: "https://www.mediatoday.co.kr/news/articleView.html?idxno=339388", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-sr-segye-20261228", title: "李대통령, 국민의힘 '독재' 공세에 \"모르고 흥분하는 건지 알면서 선동하는 건지\"", publisher: "세계일보", url: "https://www.segye.com/newsView/20261228503151", publishedAt: "2026-12-28", type: "press", license: "link-only" },
    { id: "src-sr-x-20261228", title: "국민의힘은 독재를 말하기 전에 반성부터 하시기 바랍니다", publisher: "이재명 대통령 X", url: "https://x.com/Jaemyung_Lee/status/2137202611543851214", publishedAt: "2026-12-28", type: "interview", license: "link-only" },
    { id: "src-sr-x-20261229", title: "대통령을 꿈꾼 것이 아니라 대통령의 권한으로 할 일을 꿈꾸었습니다", publisher: "이재명 대통령 X", url: "https://x.com/Jaemyung_Lee/status/2137686692639457644", publishedAt: "2026-12-29", type: "interview", license: "link-only" },
  ],
};
