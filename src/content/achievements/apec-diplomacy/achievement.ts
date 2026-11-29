import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 경주 APEC과 정상외교 — 경주선언, 한미 관세 세부 합의, 한중 통화스왑, 한일 셔틀외교.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "apec-diplomacy",
  slug: "apec-diplomacy",
  title: "경주 APEC과 정상외교",
  subtitle: "경주선언, 한미 관세 세부 합의, 한중 통화스왑, 한일 셔틀외교",
  lifeQuestion: "정상회의와 양자회담에서 무엇이 합의됐고, 내 생활과 경제에 어떤 영향을 주는가?",
  kicker: "주요 정책",
  categories: ["diplomacy", "economy"],
  summary: "2025년 경주 APEC 정상회의에서 11월 1일 경주선언 등 문서 3건이 채택됐다. 같은 날 한중 정상회담을 계기로 70조 원 규모 통화스왑 갱신계약과 경제협력 공동계획 등 MOU가 교환됐다. 한일은 8월 방일 회담과 9월 30일 부산 회담을 통해 공통 사회문제 협의체 논의를 이어갔다. 한미는 7월 큰 틀 합의에 이어 10월 29일 경주에서 관세 협상의 세부조건에 합의했고, 11월 14일 전략적 투자 MOU를 체결했다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026-11-29 기준 작성한 초안으로, 직접 열어 확인한 공식 발표 8건과 당시 비판·한계를 다룬 언론 보도 2건에 의존한다. 외교부의 8월 회담 발표문은 회담일 8월 23일과 별도로 게시일 8월 25일을 출처 날짜로 기재했다. 확인 자료는 주로 2025년 합의·체결 당시 기록이며, 2026년 후속 이행 전반을 검증한 결과는 아니다. 최신 관세 적용 현황, 대미 투자 실제 집행·회수액, 한중 MOU별 이행 실적, 한일 협의체의 생활 개선 효과, 경주 APEC의 사후 순경제효과는 이 초안에서 확인되지 않았다. 이는 미이행이나 효과 부재가 확인됐다는 뜻은 아니다.",
  headlineKeyNumberId: "apec-kn-documents",
  keyNumbers: [
    {"id": "apec-kn-documents", "label": "APEC 채택 문서", "value": "3", "unit": "건", "caption": "경주선언·AI·인구구조 변화 대응 문서", "claimId": "apec-declaration"},
    {"id": "apec-kn-swap", "label": "한중 통화스왑 갱신 규모", "value": "70", "unit": "조 원", "caption": "4000억 위안, 만기 5년의 기존 계약 갱신", "claimId": "apec-swap"},
    {"id": "apec-kn-investment", "label": "한미 전략적 투자 MOU 규모", "value": "3,500", "unit": "억 달러", "caption": "한국의 대미 투자·조선협력 약정 규모", "claimId": "apec-us-nov"},
    {"id": "apec-kn-annual", "label": "2,000억 달러 투자분의 연간 한도", "value": "200", "unit": "억 달러", "caption": "사업 진척에 따라 납입, 불안 시 조정 요청 가능", "claimId": "apec-us-nov"},
  ],
  timeline: [
    {"id": "apec-t-selection", "date": "2024-06-27", "datePrecision": "day", "title": "이전 정부 시기 경주 개최지 선정", "summary": "APEC 준비위원회가 경주를 개최도시로 최종 결정했다.", "claimIds": ["apec-selection"]},
    {"id": "apec-t-japan-aug", "date": "2025-08-23", "datePrecision": "day", "title": "방일 정상회담", "summary": "이시바 총리와 회담하고 공통 사회문제 협의체 출범에 합의했다.", "claimIds": ["apec-japan-aug"]},
    {"id": "apec-t-japan-sep", "date": "2025-09-30", "datePrecision": "day", "title": "부산 한일 정상회담", "summary": "상호 방문을 이어가며 공통 사회문제 협의체 운용에 관한 공동발표문에 합의했다.", "claimIds": ["apec-japan-sep"]},
    {"id": "apec-t-us-oct", "date": "2025-10-29", "datePrecision": "day", "title": "경주 한미 관세 세부 합의", "summary": "7월 큰 틀 합의에 이어 투자 구조와 관세 인하 등 세부조건에 합의했다.", "claimIds": ["apec-us-stages", "apec-us-oct"]},
    {"id": "apec-t-declaration", "date": "2025-11-01", "datePrecision": "day", "title": "경주선언 등 문서 채택", "summary": "이틀간 열린 정상회의에서 경주선언 등 문서 3건을 채택했다.", "claimIds": ["apec-declaration"]},
    {"id": "apec-t-china", "date": "2025-11-01", "datePrecision": "day", "title": "한중 정상회담과 협력 문서 교환", "summary": "70조 원 통화스왑 갱신계약과 경제협력 공동계획 등 MOU를 교환했다.", "claimIds": ["apec-swap", "apec-china-mou"]},
    {"id": "apec-t-us-nov", "date": "2025-11-14", "datePrecision": "day", "title": "한미 전략적 투자 MOU 체결", "summary": "투자 2,000억 달러와 조선협력 1,500억 달러의 운영 조건을 담은 MOU를 체결했다.", "claimIds": ["apec-us-nov"]},
  ],
  counterpoints: [
    {"id": "apec-cp-trade", "question": "관세 합의는 거액의 대미 투자 부담을 떠안은 것 아닌가?", "response": "대미 투자 의무가 수반된 합의라는 지적은 맞으며, 국민의힘도 경제 규모에 비해 부담이 크다고 비판했다. 11월 MOU에는 연간 납입 한도와 외환시장 불안 시 조정 요청 장치가 포함됐다. 이런 장치가 있다는 사실만으로 투자 수익이나 외환시장 충격 방지가 보장된다고 볼 수는 없고, 이 초안에서 확인한 자료로는 최종 순편익을 판단할 수 없다.", "claimIds": ["apec-opposition", "apec-us-nov", "apec-government-evaluation"]},
    {"id": "apec-cp-declaration", "question": "경주선언 채택을 자유무역 회복의 성과로 과장하는 것 아닌가?", "response": "문서 3건을 채택한 사실은 확인된다. 그러나 연합뉴스는 경주선언에 WTO·다자주의 지지의 직접 표현이 빠졌다고 분석했고, 각료선언을 통한 간접 반영이라는 한계도 전했다. 선언 채택을 보호무역 해소나 실제 무역 증가와 동일시할 근거는 이 자료들에 없다.", "claimIds": ["apec-declaration", "apec-declaration-limit"]},
    {"id": "apec-cp-china", "question": "통화스왑과 MOU를 모두 새로운 경제성과로 계산해도 되나?", "response": "70조 원은 기존 통화스왑의 갱신 규모이므로 신규 투자금이나 현금 유입액으로 계산할 수 없다. 경제협력 공동계획 등 MOU 체결도 확인되지만 이는 협력 문서를 마련한 단계다. 이 초안에서 확인한 자료만으로 후속 투자 집행액이나 교역 증가 효과는 확정할 수 없다.", "claimIds": ["apec-swap", "apec-china-mou"]},
    {"id": "apec-cp-credit", "question": "경주 개최 자체를 현 정부만의 성과라고 할 수 있나?", "response": "경주 개최지 선정은 2024년 6월 이전 정부 시기의 일이다. 이재명 정부 시기에 확인되는 것은 정상회의 주재와 선언 채택, 한미·한중 협의 및 한일 상호 방문의 진행이다. 유치와 회의 운영·협상 결과를 구분해 평가해야 한다.", "claimIds": ["apec-selection", "apec-declaration", "apec-us-stages", "apec-china-mou", "apec-japan-aug", "apec-japan-sep"]},
  ],
  claims: [
    { id: "apec-selection", text: "경주는 2024년 6월 27일 APEC 정상회의 개최도시로 최종 선정됐다. 개최지 선정과 유치 준비는 이재명 정부 출범 전인 윤석열 정부 시기에 이루어졌다.", assertionType: "FACT", sourceIds: ["src-apec-selection"], verified: true },
    { id: "apec-japan-aug", text: "이재명 대통령은 2025년 8월 23일 일본을 실무방문해 이시바 시게루 총리와 정상회담을 했다. 양 정상은 저출산·고령화 등 공통 사회문제에 대응하기 위한 당국 간 협의체 출범에 합의했다.", assertionType: "FACT", sourceIds: ["src-apec-japan-aug"], verified: true },
    { id: "apec-japan-sep", text: "2025년 9월 30일 부산에서 이재명 대통령과 이시바 총리가 정상회담을 했다. 양 정상은 한일 공통 사회문제 협의체 출범을 환영하고 운용에 관한 공동발표문에 합의했다.", assertionType: "FACT", sourceIds: ["src-apec-japan-sep"], verified: true },
    { id: "apec-declaration", text: "이재명 대통령이 주재한 2025년 10월 31일~11월 1일 경주 APEC 정상회의에서, 회원들은 11월 1일 경주선언·AI 이니셔티브·인구구조 변화 대응 공동 프레임워크 등 3건의 문서를 채택했다.", assertionType: "FACT", sourceIds: ["src-apec-declaration"], verified: true },
    { id: "apec-swap", text: "2025년 11월 1일 한중 정상회담을 계기로 양국 중앙은행은 5년 만기 70조 원(4000억 위안) 규모의 원-위안 통화스왑 갱신계약을 체결했다. 신규 자금 유입액이 아니라 기존 통화스왑 계약의 갱신 규모다.", assertionType: "FACT", sourceIds: ["src-apec-swap", "src-apec-china"], verified: true },
    { id: "apec-china-mou", text: "2025년 11월 1일 한중 정상회담 후 통화스왑 계약서와 정부 부처 간 MOU 6건의 교환식이 열렸다. 여기에는 한중 경제협력 공동계획(2026~2030), 서비스무역 교류·협력 강화, 보이스피싱·온라인 사기 범죄 대응 공조 MOU 등이 포함됐다.", assertionType: "FACT", sourceIds: ["src-apec-china"], verified: true },
    { id: "apec-us-stages", text: "한미는 2025년 7월 30일 관세 인하와 대미 투자의 큰 틀에 합의했고, 상호관세는 8월 7일부터 15%로 인하됐다. APEC 계기인 10월 29일 경주 한미 정상회담에서 투자 구조 등 세부조건에 합의했으므로 관세 협상이 경주에서 처음 타결된 것은 아니다.", assertionType: "FACT", sourceIds: ["src-apec-us-oct"], verified: true },
    { id: "apec-us-oct", text: "2025년 10월 29일 대통령실은 자동차·자동차 부품 관세를 25%에서 15%로 인하하기로 합의했다고 발표했다. 당시 발표는 인하 합의이며, 그날 즉시 인하가 시행됐다는 뜻은 아니다.", assertionType: "FACT", sourceIds: ["src-apec-us-oct"], verified: true },
    { id: "apec-us-nov", text: "한미 정부는 2025년 11월 14일 총 3,500억 달러의 전략적 투자 MOU를 체결했다. 구성은 2,000억 달러 투자와 1,500억 달러 조선협력투자이며, 전자는 연간 200억 달러 한도로 사업 진척에 따라 납입하고 외환시장 불안이 우려되면 납입 시기·규모 조정을 요청할 수 있도록 했다.", assertionType: "FACT", sourceIds: ["src-apec-us-nov"], verified: true },
    { id: "apec-government-evaluation", text: "대통령실은 연간 투자 상한과 납입 조정 요청 장치가 외환시장 부담을 줄이고, 관세 합의가 기업의 대미시장 진출 여건을 개선할 것이라고 평가했다. 이는 정부의 평가·기대이며 실제 투자 수익이나 수출 증가 실적을 뜻하지 않는다.", assertionType: "CLAIM", assertedBy: "대통령실 김용범 정책실장", sourceIds: ["src-apec-us-oct"], verified: true },
    { id: "apec-opposition", text: "국민의힘 장동혁 대표는 2025년 10월 30일 관세 협상에 따른 불확실성 해소는 다행이라면서도 이행 부담과 합의 내용 공개 문제를 지적했다. 송언석 원내대표는 3,500억 달러 대미 투자가 한국 경제 규모에 비해 매우 큰 부담이라고 비판했다.", assertionType: "CLAIM", assertedBy: "국민의힘 장동혁 대표·송언석 원내대표", sourceIds: ["src-apec-criticism"], verified: true },
    { id: "apec-declaration-limit", text: "연합뉴스는 경주선언에서 WTO와 다자주의 지지를 직접 확인하는 표현이 빠진 점을 보호무역 기조의 영향으로 분석했다. 다만 WTO의 중요성을 인정한 각료선언을 높이 평가하는 문구를 통해 자유무역 정신의 최소한은 지켰다는 평가도 함께 전했다.", assertionType: "CLAIM", assertedBy: "연합뉴스 특별취재단", sourceIds: ["src-apec-trade-limit"], verified: true },
  ],
  sources: [
    { id: "src-apec-selection", title: "2025 APEC 정상회의 개최도시‘경북 경주’ 선정", url: "https://www.gyeongju.go.kr/news/page.do?mnu_uid=1336&pageNo=1&pageOrder=0&pagePrvNxt=1&pageRef=0&parm_bod_uid=278077&parm_mnu_uid=0&srchBgpUid=-1&srchColumn=&srchEDate=&srchEnable=1&srchKeyword=&srchSDate=&srchVoteType=-1&step=258", publisher: "경주시", publishedAt: "2024-06-27", type: "official", license: "public", quote: "2025 APEC 정상회의 ‘준비위원회’는 27일 외교부에서 제2차 회의를 갖고, 지난 20일 개최도시선정위원회 제4차 회의에서 건의된 경주시를 개최도시로 최종 결정했다." },
    { id: "src-apec-japan-aug", title: "한·일 정상회담 결과 공동언론발표문", url: "https://www.mofa.go.kr/www/brd/m_28650/view.do?page=2&seq=12", publisher: "외교부(대통령실 발표문 수록)", publishedAt: "2025-08-25", type: "official", license: "public", quote: "이재명 대통령 내외는 2025년 8월 23일 일본을 실무방문하였다." },
    { id: "src-apec-japan-sep", title: "부산서 한일 정상회담…양국 간 셔틀외교 완성 환영", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148950177", publisher: "대한민국 정책브리핑", publishedAt: "2025-09-30", type: "official", license: "public", quote: "양 정상은 지난 회담의 가장 중요한 후속 조치 사항의 하나인 한일 간 '공통 사회문제 협의체' 출범을 환영하고, 향후 운영에 대한 내용을 담은 공동발표문에 뜻을 같이했다." },
    { id: "src-apec-declaration", title: "'APEC 경주선언' 채택…역내 문화창조산업 협력 필요성 첫 명문화", url: "https://www.korea.kr/news/policyFocusView.do?newsId=148953695&pkgId=49500822", publisher: "대한민국 정책브리핑", publishedAt: "2025-11-01", type: "official", license: "public", quote: "회원 정상들은 'APEC 정상 경주선언'과 'APEC AI 이니셔티브', 'APEC 인구구조 변화 대응 공동 프레임워크' 등 총 3건의 문서를 채택했다고 대통령실은 밝혔다." },
    { id: "src-apec-swap", title: "한국은행, 중국인민은행과 통화스왑 갱신계약 체결", url: "https://www.bok.or.kr/portal/bbs/B0000502/view.do?depth=201265&menuNo=201265&nttId=10094379&oldMenuNo=201150&programType=newsData&relate=Y", publisher: "한국은행", publishedAt: "2025-11-03", type: "official", license: "public", quote: "2025.11.1일 한국은행과 중국인민은행은 원/위안 통화스왑 갱신계약을 체결하였음." },
    { id: "src-apec-china", title: "한·중, '70조 원' 통화스와프 계약 체결…외환시장 안정 기대", url: "https://www.korea.kr/news/policyFocusView.do?newsId=148953700&pkgId=49500822", publisher: "대한민국 정책브리핑", publishedAt: "2025-11-01", type: "official", license: "public", quote: "우선 양국 중앙은행 간 5년 만기 70조 원(4000억 위안) 규모의 '원-위안 통화스와프 계약서'를 체결했다." },
    { id: "src-apec-us-oct", title: "한미 오찬 정상회담 관련 김용범 정책실장 브리핑", url: "https://m.korea.kr/briefing/presidentView.do?newsId=148953426", publisher: "대통령실·대한민국 정책브리핑", publishedAt: "2025-10-29", type: "official", license: "public", quote: "대한민국 정부는 10월 29일, 미국과의 관세협상의 세부내용에 합의하였습니다." },
    { id: "src-apec-us-nov", title: "한미 관세 협상 팩트시트 및 MOU 관련 브리핑", url: "https://www.korea.kr/news/policyNewsView.do?newsId=156728415", publisher: "산업통상부·대한민국 정책브리핑", publishedAt: "2025-11-14", type: "official", license: "public", quote: "3,500억 불 규모의 전략적 투자는 2,000억 불의 투자와 1,500억 불의 조선 협력 투자로 구성됩니다." },
    { id: "src-apec-criticism", title: "국민의힘 “관세협상 타결, 불확실성 해소는 다행…합의 내용 전부인지 밝혀야”", url: "https://v.daum.net/v/20251030112350021", publisher: "KBS(다음뉴스 게재)", publishedAt: "2025-10-30", type: "press", license: "quotable", quote: "장 대표는 “관세 협상의 타결은 이제부터 부담의 시작”이라며 “협상 내용대로 이행하려면 우리 정부와 기업들이 부담해야 할 많은 내용이 있다”고 강조했습니다." },
    { id: "src-apec-trade-limit", title: "[경주APEC] 돌아온 트럼프 입김에…'자유무역' 경주선언 대신 각료선언에", url: "https://www.yna.co.kr/view/AKR20251101040700504", publisher: "연합뉴스", publishedAt: "2025-11-01", type: "press", license: "quotable", quote: "APEC 21개 회원이 이날 채택한 경주선언에는 그간 정상선언문에 통상 담겼던 WTO와 다자주의 지지를 확인하는 직접적인 표현을 찾아볼 수 없다." },
  ],
};

export const apecDiplomacy = achievementSchema.parse(raw);
