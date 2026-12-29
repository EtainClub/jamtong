import type { PolicyInput } from "./schema";

/**
 * 한준호 행정안전부 장관 임명: 배경, 검증 쟁점, 여론.
 *
 * 대통령 X 글 답글에 "반대 여론이 큰데도 임명한 것은 공정한 인사가 아니다", "거짓말 논란이 있는
 * 장관을 임명한 것은 권한을 잘못 쓴 것이다"라는 말이 달렸다(잼통 Voice). 청와대가 댄 이유와 확인된
 * 학력 기재 오류, 본인 해명, 여론조사 수치를 나란히 적는다. 근거 없는 사생활 의혹은 옮기지 않는다.
 *
 * ★ 전임 장관 관련 논란은 policy:mois-minister-2026에 있다.
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #334. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const HAN_JUNHO_APPOINTMENT: PolicyInput = {
  slug: "han-junho-appointment",
  title: "한준호 행정안전부 장관 임명: 배경과 검증 쟁점",
  scope:
    "2026년 11월 23일 지명부터 12월 14일 임명까지의 경과, 청와대가 밝힌 지명·임명 이유, 학력 기재 오류와 해명, 전문성 지적, 적합도 여론조사",
  ministries: ["행정안전부", "청와대"],
  categories: ["institution"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-unfair",
      text: "반대 여론이 큰데도 한준호 장관을 임명한 것은 공정한 인사가 아니다",
      claimIds: ["claim-poll", "claim-nominate", "claim-reason", "claim-process"],
    },
    {
      id: "rumor-lies",
      text: "거짓말 논란이 있고 반대 여론이 큰 한준호 장관을 임명한 것은 권한을 잘못 쓴 것이다",
      claimIds: ["claim-education", "claim-primary", "claim-explain", "claim-poll", "claim-reason", "claim-process"],
    },
  ],
  claims: [
    {
      id: "claim-nominate",
      text:
        "대통령은 2026년 11월 23일 한준호 더불어민주당 의원을 행정안전부 장관 후보자로 지명했다. 청와대는 국토·교통·AI 등 여러 분야의 의정 경험과 " +
        "국정철학에 대한 이해, 실행력을 이유로 들었다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-fpn-20261123"],
      verified: true,
    },
    {
      id: "claim-process",
      text:
        "인사청문회는 12월 10일 열렸다. 12월 14일 국회 행정안전위원회가 국민의힘이 반대하는 가운데 청문경과보고서를 채택했고, 대통령은 4시간여 뒤 " +
        "미국 순방지에서 임명을 재가했다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-herald-20261215", "src-hj-nate-20261214", "src-hj-nate-20261214-boycott"],
      verified: true,
    },
    {
      id: "claim-reason",
      text:
        "청와대 관계자는 직무수행 역량을 종합적으로 고려했고 \"인사청문회에서 임명을 못할 만한 큰 한방이 없었다\"고 했다. 재난·안전관리를 맡는 자리라 " +
        "너무 미룰 수 없었다고도 설명했다.",
      assertionType: "CLAIM",
      assertedBy: "청와대 관계자",
      sourceIds: ["src-hj-herald-20261215"],
      verified: true,
    },
    {
      id: "claim-education",
      text:
        "인사청문 자료의 학력에 실제와 다른 점이 있었던 것은 사실이다. 원광보건대 졸업(1997년 2월) 이력이 빠졌고, 1997년 3월 연세대 원주캠퍼스 " +
        "수학과에 편입했는데 연세대 입학이 1996년 3월로 적혔다. 연세대 학위(2000년 8월 졸업)는 실제로 받았다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-fnnews-20261205"],
      verified: true,
    },
    {
      id: "claim-primary",
      text:
        "경기지사 경선 때 당 홈페이지 학력란에는 '연세대학교(서울) 수학 졸업'으로 적혀 있었다. 실제 수학과는 원주캠퍼스였다. 후보자 측은 실무자의 입력 " +
        "착오라면서 최종 확인하지 못한 것은 본인 책임이라고 했다. 선거법 공소시효가 지난 뒤 알려졌다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-khan-20261207"],
      verified: true,
    },
    {
      id: "claim-explain",
      text:
        "후보자 측은 최종학력만 내면 되는 줄 잘못 알았고, 입학 시점은 편입하며 96학번을 받은 데 따른 착오라며 누락을 사과했다. 이용우 민주당 대변인은 허위 " +
        "학력을 내세우는 것과 일부 학력을 공개하지 않는 것은 다르다고 했다.",
      assertionType: "CLAIM",
      assertedBy: "한준호 후보자 측·이용우 더불어민주당 대변인",
      sourceIds: ["src-hj-fnnews-20261205"],
      verified: true,
    },
    {
      id: "claim-expertise",
      text:
        "청문회에서는 전문성도 지적됐다. 경찰 계급 순서를 틀리게 답하고, 지방교부세와 일반조정교부금을 혼동했으며, 수사 분야에는 스스로 전문성이 있다고 " +
        "생각하지 않는다고 답했다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-jkn-20261216"],
      verified: true,
    },
    {
      id: "claim-poll",
      text:
        "한국갤럽이 12월 8~10일 전국 만 18세 이상 1,003명에게 물은 조사에서 장관직에 적합하다는 응답은 17%, 부적합하다는 응답은 54%였다" +
        "(95% 신뢰수준, 표본오차 ±3.1%포인트).",
      assertionType: "FACT",
      sourceIds: ["src-hj-nate-20261214"],
      verified: true,
    },
    {
      id: "claim-opposition",
      text:
        "국민의힘은 학력·경력 의혹에도 보고서를 일방 처리하고 곧바로 임명했다며 반발해 같은 날 통일부 장관 후보자 청문회를 중단했다. 조국혁신당과 " +
        "진보당도 사퇴를 요구했고, 민주당 안에서도 임명을 두고 의견이 갈렸다.",
      assertionType: "CLAIM",
      assertedBy: "국민의힘·조국혁신당·진보당 등",
      sourceIds: ["src-hj-nate-20261214-boycott", "src-hj-nate-20261214"],
      verified: true,
    },
    {
      id: "claim-law",
      text:
        "장관 임명권은 대통령에게 있다. 국회가 청문경과보고서를 보내지 않아도 대통령은 기간을 정해 다시 요청한 뒤 임명할 수 있다. 여론조사 결과가 " +
        "임명을 법으로 막지는 않는다.",
      assertionType: "FACT",
      sourceIds: ["src-hj-nate-20261214-boycott"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-education", "claim-primary", "claim-expertise", "claim-poll", "claim-opposition"],
  timeline: [
    { id: "t-nominate", date: "2026-11-23", datePrecision: "day", title: "장관 후보자 지명", summary: "의정 경험과 실행력을 이유로 들었다.", claimIds: ["claim-nominate"] },
    { id: "t-hearing", date: "2026-12-10", datePrecision: "day", title: "인사청문회", summary: "학력 기재와 전문성이 쟁점.", claimIds: ["claim-process", "claim-expertise"] },
    { id: "t-appoint", date: "2026-12-14", datePrecision: "day", title: "보고서 채택과 임명 재가", summary: "국민의힘은 반발.", claimIds: ["claim-process", "claim-reason", "claim-opposition"] },
  ],
  gaps: [
    "청와대가 지명 전에 학력 기재 오류를 알고 있었는지, 사전 검증을 어떻게 했는지는 공개된 설명을 찾지 못했다.",
    "인사가 공정했는지는 가치 판단이라 이 페이지에서 결론 내리지 않는다.",
  ],
  sources: [
    { id: "src-hj-fpn-20261123", title: "이재명 대통령, 행정안전부 장관 후보자로 재선 한준호 의원 지명", publisher: "FPN 소방방재신문", url: "https://www.fpn119.co.kr/259887", publishedAt: "2026-11-23", type: "press", license: "link-only" },
    { id: "src-hj-fnnews-20261205", title: "학력 논란에 적극 해명 나선 한준호 후보자…청문회 쟁점은", publisher: "뉴스1(파이낸셜뉴스 전재)", url: "https://www.fnnews.com/news/202612050701530954", publishedAt: "2026-12-05", type: "press", license: "link-only" },
    { id: "src-hj-khan-20261207", title: "한준호, 경기지사 경선 때도 '연세대 서울캠 수학과' 허위 기재…\"실무자 입력 착오\" 해명", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612072053001", publishedAt: "2026-12-07", type: "press", license: "link-only" },
    { id: "src-hj-nate-20261214", title: "한준호 임명 수순 밟는 與…오늘 청문보고서 채택 추진", publisher: "네이트 뉴스", url: "https://m.news.nate.com/view/20261214n03172", publishedAt: "2026-12-14", type: "press", license: "link-only" },
    { id: "src-hj-nate-20261214-boycott", title: "野, 통일장관 청문회 '전면 보이콧'…'한준호 임명 강행' 반발", publisher: "네이트 뉴스", url: "https://m.news.nate.com/view/20261214n34035", publishedAt: "2026-12-14", type: "press", license: "link-only" },
    { id: "src-hj-herald-20261215", title: "靑, 한준호 장관 임명에 \"청문회서 임명 못할 만한 큰 한방 없었다\"", publisher: "헤럴드경제", url: "https://biz.heraldcorp.com/article/10969611", publishedAt: "2026-12-15", type: "press", license: "link-only" },
    { id: "src-hj-jkn-20261216", title: "한준호 행안부 장관 임명…청문회 전문성 논란 속 업무 착수", publisher: "재경일보", url: "https://news.jkn.co.kr/post/1171067", publishedAt: "2026-12-16", type: "press", license: "link-only" },
  ],
};
