import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 3기 진실화해위원회 출범 — 조사 범위를 2001년 11월까지 넓히고 중단된 조사를 재개.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "truth-commission",
  slug: "truth-commission",
  title: "3기 진실화해위원회 출범",
  subtitle: "조사 범위를 2001년 11월까지 넓히고 중단된 조사를 재개",
  lifeQuestion: "과거 국가폭력이나 입양·수용시설 피해를 지금도 조사해 달라고 신청할 수 있을까?",
  kicker: "주요 정책",
  categories: ["institution"],
  summary: "이재명 정부 시기인 2026년 2월 26일 개정 과거사정리기본법 시행과 함께 3기 진실화해위원회가 출범했다. 인권침해 조사 시기는 국가인권위원회 설립 이전인 2001년 11월까지 확대됐고, 국가·지자체가 운영하거나 지원·관리·감독하는 민간기관의 사회복지·입양알선·집단수용시설 인권침해 사건이 조사 범위에 명시됐다. 6월 24일 위원 구성이 완료됐으며, 7월 21일에는 2기에서 중단된 2,111건에 대한 첫 조사 개시 결정이 발표됐다. 10월 23일 오전 기준 신청은 10,059건이었으며, 조사 역량과 재조사에 참여하는 위원의 공정성을 둘러싼 문제 제기도 이어졌다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026년 11월 29일을 기준으로 행정안전부·위원회 공식 발표, KDI에 수록된 행안부 자료와 직접 열람한 언론 보도를 사용했다. 법령정보센터 본문은 확인이 제한돼 개정 내용은 공식 설명과 국회 통과 보도를 대조했다. 접수 건수는 10월 23일 오전 집계로, 11월 29일 현재 누계가 아니다. 3기의 전체 조사 개시 누계·진실규명 결정 누계, 조사3국 인력 충원 완료 여부, 피해자 배상 및 권고 이행 실적은 이 자료들로 확인하지 못했다. 접수나 조사 개시를 피해 인정·배상 완료로 해석하지 않았으며, 2025년 6월 4일 이전의 2기 활동은 이전 정부 시기로 구분했다.",
  headlineKeyNumberId: "tc-kn-members",
  keyNumbers: [
    {"id": "tc-kn-members", "label": "구성 완료 당시 위원", "value": "13", "unit": "명", "caption": "2026년 6월 24일, 대통령 지명 3명과 국회 추천 10명", "claimId": "tc-members"},
    {"id": "tc-kn-resumed", "label": "2기 중단 사건 조사 개시", "value": "2,111", "unit": "건", "caption": "2026년 7월 21일 발표 기준", "claimId": "tc-investigation"},
    {"id": "tc-kn-applications", "label": "3기 진실규명 신청", "value": "10,059", "unit": "건", "caption": "2026년 10월 23일 오전 기준 접수", "claimId": "tc-applications"},
  ],
  timeline: [
    {"id": "tc-t-predecessor", "date": "2025-03-25", "datePrecision": "day", "title": "이전 정부 시기, 2기 해외입양 진실규명 결정", "summary": "2기가 해외입양 사건 신청자 56명에 대한 진실규명을 결정했다. 3기의 시설·입양 조사는 기존 조사와 연결된다.", "claimIds": ["tc-predecessor"]},
    {"id": "tc-t-end", "date": "2025-05-26", "datePrecision": "day", "title": "2기 조사 기간 종료", "summary": "이재명 정부 출범 전 2기의 조사 기간이 끝났다. 위원장들의 역사 인식과 사건 처리 방식을 둘러싼 논란이 제기됐다.", "claimIds": ["tc-second-controversy"]},
    {"id": "tc-t-law", "date": "2026-01-29", "datePrecision": "day", "title": "전부개정법률안 국회 통과", "summary": "인권침해 조사 시기와 시설 사건 범위를 확대하고 조사권한을 보완하는 법안이 통과됐다.", "claimIds": ["tc-scope", "tc-powers"]},
    {"id": "tc-t-launch", "date": "2026-02-26", "datePrecision": "day", "title": "개정법 시행·3기 출범", "summary": "진실규명 신청 접수가 시작됐다. 기본 신청기간은 2028년 2월 25일까지다.", "claimIds": ["tc-launch", "tc-application-window"]},
    {"id": "tc-t-members", "date": "2026-06-24", "datePrecision": "day", "title": "국회 추천 위원 임명·구성 완료", "summary": "이재명 대통령이 국회 추천 위원 10명을 임명하면서 기존 대통령 지명 위원과 함께 13인 구성을 마쳤다.", "claimIds": ["tc-members"]},
    {"id": "tc-t-investigation", "date": "2026-07-21", "datePrecision": "day", "title": "출범 이후 첫 조사 개시 결정", "summary": "2기에서 마무리하지 못한 2,111건에 대한 절차 재개가 발표됐다. 당시 해외입양·시설 사건 전담 조사3국 구성은 완료되지 않은 상태였다.", "claimIds": ["tc-investigation", "tc-capacity"]},
    {"id": "tc-t-applications", "date": "2026-10-23", "datePrecision": "day", "title": "신청 10,059건 집계", "summary": "이날 오전 기준 접수 건수다. 진실규명 결정이나 피해 인정 건수와는 구분된다.", "claimIds": ["tc-applications"]},
    {"id": "tc-t-recusal", "date": "2026-11-03", "datePrecision": "day", "title": "재조사 관련 위원 기피신청 기각", "summary": "2기의 관련 의결에 참여했던 위원을 배제해 달라는 신청이 기각됐다. 신청인 측은 위원회 신뢰성에 대한 우려를 밝혔다.", "claimIds": ["tc-recusal", "tc-recusal-criticism"]},
  ],
  counterpoints: [
    {"id": "tc-cp-predecessor", "question": "입양·시설 조사는 2기에서도 했는데 새 정부만의 성과라고 할 수 있나?", "response": "2기도 해외입양 사건을 조사했고, 이전 정부 시기인 2025년 3월에는 신청자 56명에 대한 진실규명을 결정했다. 따라서 시설·입양 조사를 3기가 처음 시작했다고 설명할 수 없다. 3기의 확인 가능한 변화는 법률상 조사 범위 확대와 중단 사건의 조사 재개다.", "claimIds": ["tc-predecessor", "tc-scope", "tc-investigation"]},
    {"id": "tc-cp-speed", "question": "출범만 하고 조사 착수는 늦어진 것 아닌가?", "response": "2월 26일 출범과 7월 21일 첫 조사 개시 결정 사이에는 시차가 있었다. 위원 구성은 6월 24일 완료됐고, 7월 보도 당시 조사3국 구성도 끝나지 않았다. 위원 측도 인력 등을 고려하면 해외입양 전수조사는 현실적으로 어렵다고 설명했으며, 이후 충원 완료 여부와 처리 속도는 추가 확인이 필요하다.", "claimIds": ["tc-launch", "tc-members", "tc-investigation", "tc-capacity"]},
    {"id": "tc-cp-fairness", "question": "2기에서 논란이 된 결정에 참여했던 위원이 다시 심의해도 공정한가?", "response": "실제 해외입양 사건 신청인과 백락정씨 유족은 과거 의결에 참여했던 위원에 대한 기피를 신청했다. 위원회는 이를 기각했고, 피터 뮐러씨는 신뢰성을 해칠 수 있다고 비판했다. 기각만으로 공정성 논란이 해소됐다고 평가할 수 없으며, 해당 재조사의 최종 판단은 이 자료들로 확인되지 않았다.", "claimIds": ["tc-recusal", "tc-recusal-criticism"]},
    {"id": "tc-cp-results", "question": "신청 1만 건을 넘었다는 것이 피해 구제가 이뤄졌다는 뜻인가?", "response": "10,059건은 10월 23일 오전까지의 신청 접수 건수다. 7월 발표의 2,111건도 조사 개시 단계의 수치이므로 진실규명 결정이나 배상 완료 건수로 볼 수 없다. 조사권한은 보완됐지만 최종 구제 실적은 별도로 확인해야 한다.", "claimIds": ["tc-applications", "tc-investigation", "tc-powers"]},
  ],
  claims: [
    { id: "tc-launch", text: "이재명 정부 시기인 2026년 2월 26일 개정 과거사정리기본법이 시행되고 3기 진실·화해를위한과거사정리위원회가 출범했다.", assertionType: "FACT", sourceIds: ["src-tc-launch", "src-tc-guide"], verified: true },
    { id: "tc-scope", text: "2026년 1월 29일 국회를 통과한 전부개정법률안은 인권침해 조사 시기를 기존의 권위주의 통치 시기까지에서 국가인권위원회 설립 이전인 2001년 11월까지 확대했다. 국가·지자체가 직접 운영하거나 지원·관리·감독하는 민간기관이 운영한 사회복지기관·입양알선기관·집단수용시설 등의 인권침해 사건도 조사 범위에 명시했다.", assertionType: "FACT", sourceIds: ["src-tc-law-report", "src-tc-guide"], verified: true },
    { id: "tc-application-window", text: "진실규명 신청의 기본 접수기간은 2026년 2월 26일부터 2028년 2월 25일까지다. 피해자·유족 등은 위원회, 전국 시도·시군구, 재외공관에 방문하거나 우편으로 신청할 수 있으며, 신청기간은 필요한 경우 위원회 의결로 연장할 수 있다.", assertionType: "FACT", sourceIds: ["src-tc-guide", "src-tc-law-report"], verified: true },
    { id: "tc-members", text: "이재명 대통령이 2026년 6월 24일 국회 추천 상임위원 2명과 비상임위원 8명을 임명하면서 13인 구성이 완료됐다. 대통령 지명 송상교 위원장·김귀옥 상임위원·박구병 비상임위원에 더해 이호중·장영수 상임위원과 김영주·김정하·정원옥·김웅기·이동욱·최창호·이현주·박래군 비상임위원이 참여했다.", assertionType: "FACT", sourceIds: ["src-tc-appointment", "src-tc-members"], verified: true },
    { id: "tc-investigation", text: "위원회는 2026년 7월 21일 출범 이후 첫 사건조사 개시를 결정했다고 발표하며 2기에서 매듭짓지 못한 2,111건의 진실규명 절차를 재개했다. 당시 보도에 따르면 이 중 10건은 조사 개시 결정 전 단계여서 사전 조사를 먼저 거칠 예정이었다.", assertionType: "FACT", sourceIds: ["src-tc-investigation"], verified: true },
    { id: "tc-applications", text: "위원회가 발표한 2026년 10월 23일 오전 기준 3기 진실규명 신청은 10,059건이다. 이 가운데 해외입양 및 집단수용시설 유형은 2,563건으로 집계됐으며, 이는 접수 건수다.", assertionType: "FACT", sourceIds: ["src-tc-applications"], verified: true },
    { id: "tc-predecessor", text: "이재명 정부 출범 전인 2025년 3월 25일 2기 진실화해위원회는 해외입양 사건 신청자 56명에 대해 진실규명을 결정했다. 따라서 해외입양 인권침해 조사가 3기에서 처음 시작된 것은 아니다.", assertionType: "FACT", sourceIds: ["src-tc-predecessor"], verified: true },
    { id: "tc-second-controversy", text: "MBC는 이전 정부 시기인 2025년 5월 26일 2기 조사 기간 종료를 보도하면서 김광동·박선영 위원장의 역사 인식과 사건 처리 방식을 둘러싼 논란을 지적했다. 특히 경찰 기록을 둘러싼 전문가 의견과 일부 위원의 판단 충돌, 유족의 조사 보류·중지에 대한 불만을 전했다.", assertionType: "CLAIM", assertedBy: "MBC 뉴스데스크 및 보도에 등장한 피해자 유족", sourceIds: ["src-tc-second-criticism"], verified: true },
    { id: "tc-powers", text: "개정법은 자료 제출을 거부하는 개인·기관에 대해 위원회가 관할 지검장에게 압수수색영장 청구를 의뢰할 수 있도록 하고, 위원장에 대한 국회의 탄핵소추 의결권을 규정했다. 이는 위원회가 직접 영장을 발부하거나 집행한다는 뜻은 아니다.", assertionType: "FACT", sourceIds: ["src-tc-law-report"], verified: true },
    { id: "tc-capacity", text: "2026년 7월 21일 장영수 상임위원은 해외입양 전수조사 요구에 대해 인력 등을 고려하면 현실적으로 어렵다고 설명했다. 같은 날 송상교 위원장은 아직 구성이 완료되지 않은 조사3국의 인력 배치와 신규 채용을 추진 중이라고 밝혔다.", assertionType: "CLAIM", assertedBy: "장영수 상임위원·송상교 위원장", sourceIds: ["src-tc-investigation"], verified: true },
    { id: "tc-recusal", text: "2026년 11월 3일 전원위원회는 해외입양·백락정 사건 신청인들이 장영수 상임위원과 김웅기 비상임위원에 대해 낸 기피신청을 기각했다. 신청인들은 두 위원이 2기의 관련 의결에 참여했던 점을 문제 삼았으며, 11월 4일 보도 당시 2기에서 조사중지된 해외입양 311건은 3기에서 조사 중이었다.", assertionType: "FACT", sourceIds: ["src-tc-recusal"], verified: true },
    { id: "tc-recusal-criticism", text: "해외입양 사건 신청인 피터 뮐러씨는 기피신청 기각이 위원회의 신뢰성을 해칠 수 있는 결정이라고 비판했다. 연합뉴스는 위원회가 해당 위원들의 재참여가 공정성에 위배된다고 볼 명확한 근거가 없다고 판단한 것으로 전했다.", assertionType: "CLAIM", assertedBy: "피터 뮐러 및 위원회 판단을 전한 연합뉴스 보도", sourceIds: ["src-tc-recusal"], verified: true },
  ],
  sources: [
    { id: "src-tc-launch", title: "3기 진실화해위원회 출범, 진실규명 접수 개시", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=124029", publisher: "행정안전부", publishedAt: "2026-02-25", type: "official", license: "public", quote: "전국 시도‧시군구, 위원회, 재외공관에서 신청사건 방문‧우편 접수" },
    { id: "src-tc-guide", title: "3기 진실화해위원회 출범, 진실규명 접수 개시", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=277308&pg=&pp=&topic=O", publisher: "행정안전부·KDI 경제교육·정보센터", publishedAt: "2026-02-26", type: "official", license: "public", quote: "진실규명 신청은 2.26.부터 2년간 가능하며(’28.2.25.까지)" },
    { id: "src-tc-law-report", title: "3기 진실화해위 내달 출범…YS·DJ 정부 사건도 조사범위 포함", url: "https://www.yna.co.kr/view/AKR20260129185200004", publisher: "연합뉴스", publishedAt: "2026-01-29", type: "press", license: "quotable", quote: "국가 및 지방자치단체가 직접 운영했거나 지원·관리·감독하는 민간기관에 의해 운영됐던 사회복지기관, 입양알선기관 및 집단수용시설 등에서 발생한 인권침해 사건" },
    { id: "src-tc-appointment", title: "3기 진실화해위원회 1대 위원 10명 임명", url: "https://www.jinsil.go.kr/fnt/nac/selectNoticeDetail.do?bbsId=BBSMSTR_000000000710&nttId=327382", publisher: "진실·화해를위한과거사정리위원회", publishedAt: "2026-06-24", type: "official", license: "public", quote: "진실화해위원회, '3기 진실화해위원회 1대 위원 10명 임명' 보도자료입니다." },
    { id: "src-tc-members", title: "3기 진실화해위 13인 체제 출범…과거사 진상규명활동 본궤도에", url: "https://www.yna.co.kr/view/AKR20260624111800004", publisher: "연합뉴스", publishedAt: "2026-06-24", type: "press", license: "quotable", quote: "이로써 앞서 대통령 지명으로 먼저 활동을 시작한 송상교 위원장, 김귀옥 상임위원, 박구병 비상임위원과 함께 13인 체제의 3기 진실화해위 구성이 완료됐다." },
    { id: "src-tc-investigation", title: "3기 진실화해위 첫 조사 개시…“직권조사 적극 나설 것”", url: "https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=04870806645516816", publisher: "이데일리", publishedAt: "2026-07-21", type: "press", license: "quotable", quote: "이에 따라 제2기 활동에서 미처 매듭짓지 못한 2111건의 사건에 대한 진실규명 절차가 재개된다." },
    { id: "src-tc-applications", title: "3기 진실화해위에 규명 신청 1만건 넘어…출범 8개월만", url: "https://www.yna.co.kr/view/AKR20261023131800004", publisher: "연합뉴스", publishedAt: "2026-10-23", type: "press", license: "quotable", quote: "이날 오전 기준으로 총 1만59건이 접수됐으며" },
    { id: "src-tc-predecessor", title: "진실화해위 “미아를 고아로 조작해 해외 입양…정부 사과해야”", url: "https://www.yna.co.kr/view/AKR20250326057100004", publisher: "연합뉴스", publishedAt: "2025-03-26", type: "press", license: "quotable", quote: "진실화해위는 26일 '해외입양 과정 인권침해 사건 진실규명 결정 발표' 기자회견을 열고 전날 제102차 위원회에서 해당 안건 신청자 56명에 대해 '진실규명'을 결정했다고 밝혔다." },
    { id: "src-tc-second-criticism", title: "2기 진실화해위 조사 종료‥정치 논란 속 과거사 2천여 건 묻혔다", url: "https://imnews.imbc.com/replay/2025/nwdesk/article/6719684_36799.html", publisher: "MBC", publishedAt: "2025-05-26", type: "press", license: "quotable", quote: "그 사이 윤석열 정부에서 임명된 위원장들의 '역사 왜곡' 논란은 진실화해위원회의 갈등을 더욱 증폭시켰습니다." },
    { id: "src-tc-recusal", title: "진실화해위, 2기 사건 재조사 관련 '위원 기피신청' 기각결정", url: "https://www.yna.co.kr/amp/view/AKR20261104156800004", publisher: "연합뉴스", publishedAt: "2026-11-04", type: "press", license: "quotable", quote: "단순히 기피 신청만의 문제가 아니라, 위원회의 신뢰성을 해칠 수 있는 결정이라고 생각한다" },
  ],
};

export const truthCommission = achievementSchema.parse(raw);
