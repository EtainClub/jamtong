import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 기후·에너지 전환 — 2035 감축목표, 탈석탄동맹 가입, 전력망·해상풍력 법 시행.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "climate-energy",
  slug: "climate-energy",
  title: "기후·에너지 전환",
  subtitle: "2035 감축목표, 탈석탄동맹 가입, 전력망·해상풍력 법 시행",
  lifeQuestion: "온실가스 감축과 전력 공급을 위해 정부가 정한 목표와 실제 시행한 제도는 무엇인가요?",
  kicker: "주요 정책",
  categories: ["economy", "institution", "diplomacy"],
  summary: "정부는 2025년 11월 11일 2035년 국가 온실가스 감축목표를 2018년 순배출량 대비 53~61%로 확정했다. 같은 달 17일 COP30에서 탈석탄동맹 가입을 발표하고, 석탄발전소 40기를 2040년까지 폐쇄하겠다는 계획을 밝혔다. 현 정부 출범 전 제정된 국가기간 전력망 확충 특별법과 해상풍력특별법은 각각 2025년 9월 26일과 2026년 3월 26일부터 시행됐다. 에너지고속도로는 재생에너지 연계 전력망 구축 계획으로, 목표 확정과 법 시행을 발전소 폐쇄·전력망 완공 실적으로 구분할 필요가 있다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026년 11월 29일 기준으로 열람한 기후에너지환경부 발표, 정부 정책자료, 국가법령정보센터의 제정 법령과 언론 보도를 근거로 한다. 법령 자료의 publishedAt은 제정·공포일이다. 두 특별법의 제정은 현 정부 출범 전인 이전 정부 시기의 일이며, 이 페이지는 현 정부 임기 중 시행과 구분한다. 석탄발전소 폐쇄와 에너지고속도로는 발표 당시 계획으로 기록했다. 확인한 자료만으로는 기준일 현재 발전소별 폐쇄 실적, 나머지 발전소의 최종 폐쇄 일정, 전력망 공정률, 특별법 시행에 따른 보급 증가량 및 실제 배출감축 효과를 확정할 수 없다. 2026년 보도의 이행계획 비판도 반영하되, 이후 보완 여부는 확인하지 못했다.",
  headlineKeyNumberId: "ce-kn-ndc",
  keyNumbers: [
    {"id": "ce-kn-ndc", "label": "2035 국가 감축목표", "value": "53~61", "unit": "%", "caption": "2018년 순배출량 대비 목표이며 달성 실적이 아님", "claimId": "ce-ndc"},
    {"id": "ce-kn-coal", "label": "폐쇄 계획 석탄발전소", "value": "40", "unit": "기", "caption": "2040년까지 폐쇄하겠다는 정부 계획", "claimId": "ce-coal"},
    {"id": "ce-kn-grid", "label": "서해안 에너지고속도로 구축 목표", "value": "2030", "unit": "년", "caption": "새만금~서화성 구간의 정부 추진 목표", "claimId": "ce-highway"},
  ],
  timeline: [
    {"id": "ce-t-laws", "date": "2025-03-25", "datePrecision": "day", "title": "두 특별법 제정·공포", "summary": "이전 정부 시기에 전력망 확충 특별법과 해상풍력특별법이 제정·공포됐다.", "claimIds": ["ce-grid-law", "ce-wind-law"]},
    {"id": "ce-t-grid", "date": "2025-09-26", "datePrecision": "day", "title": "전력망 확충 특별법 시행", "summary": "현 정부 임기 중 국가기간 전력망 확충 특별법의 시행일이 도래했다.", "claimIds": ["ce-grid-law"]},
    {"id": "ce-t-ndc", "date": "2025-11-11", "datePrecision": "day", "title": "2035 감축목표 국무회의 확정", "summary": "2018년 순배출량 대비 53~61% 감축을 국가 목표로 확정했다.", "claimIds": ["ce-ndc"]},
    {"id": "ce-t-ppca", "date": "2025-11-17", "displayDate": "2025.11.17. (현지시간)", "datePrecision": "day", "title": "COP30에서 탈석탄동맹 가입 발표", "summary": "정부대표단이 PPCA 가입을 발표했다. 석탄발전소 40기의 2040년까지 폐쇄는 계획이다.", "claimIds": ["ce-ppca", "ce-coal"]},
    {"id": "ce-t-highway", "date": "2025-11-28", "datePrecision": "day", "title": "서해안 전력망 구축 추진계획 발표", "summary": "정부는 2030년까지 새만금~서화성 에너지고속도로 구축을 추진목표로 제시했다.", "claimIds": ["ce-highway"]},
    {"id": "ce-t-wind", "date": "2026-03-26", "datePrecision": "day", "title": "해상풍력특별법 시행", "summary": "이전 정부 시기에 제정된 해상풍력 보급 촉진 및 산업 육성에 관한 특별법이 시행됐다.", "claimIds": ["ce-wind-law"]},
    {"id": "ce-t-scrutiny", "date": "2026-08-10", "datePrecision": "day", "title": "산업 감축수단 구체성 문제 보도", "summary": "경향신문은 상한 목표의 추가감축 물량에 구체적인 책임 주체와 수단이 제시되지 않았다고 보도했다.", "claimIds": ["ce-feasibility"]},
  ],
  counterpoints: [
    {"id": "ce-cp-industry", "question": "감축목표가 산업계 비용과 고용에 부담을 주지 않나요?", "response": "산업계는 감축설비 투자와 배출권 구매 비용이 고용과 경쟁력에 부담을 줄 수 있다고 우려했다. 정부는 재생에너지 확대와 산업 연·원료 전환 등을 감축수단으로 제시했지만, 이것만으로 기업 부담이 해소됐다고 판단할 수는 없다. 비용과 고용에 미친 실제 영향은 확인한 자료로 확정하지 못했다.", "claimIds": ["ce-industry", "ce-measures"]},
    {"id": "ce-cp-ambition", "question": "환경단체는 탈석탄 계획이 충분하지 않다고 하지 않나요?", "response": "환경운동연합은 가입에 구체적 정책이 따라야 하며 탈석탄 목표도 강화해야 한다고 요구했다. 정부 발표는 석탄발전소 40기의 2040년까지 폐쇄 계획이고, 나머지 발전소는 공론화 후 방향을 정한다는 내용이었다. 따라서 동맹 가입만으로 모든 석탄발전소의 폐쇄 일정이 확정됐다고 설명할 수 없다.", "claimIds": ["ce-environment", "ce-coal", "ce-ppca"]},
    {"id": "ce-cp-delivery", "question": "목표만 높이고 실제로 달성할 수단은 부족한 것 아닌가요?", "response": "2026년 경향신문 보도는 산업 부문 상한 목표의 추가감축에 구체적 주체와 수단이 빠져 있다고 지적했다. 전력망·해상풍력 특별법의 시행은 확인되지만, 에너지고속도로 구축은 정부가 제시한 추진목표다. 제도 시행과 목표 설정만으로 감축목표 달성이 입증되는 것은 아니며, 기준일 현재 세부 이행 성과와 보완 여부는 확인하지 못했다.", "claimIds": ["ce-feasibility", "ce-grid-law", "ce-wind-law", "ce-highway"]},
  ],
  claims: [
    { id: "ce-ndc", text: "정부는 2025년 11월 11일 국무회의에서 2035 국가 온실가스 감축목표를 2018년 순배출량 대비 53~61% 감축으로 확정했다. 이는 미래 감축목표를 의결한 사실이며, 해당 비율의 감축을 이미 달성했다는 뜻은 아니다.", assertionType: "FACT", sourceIds: ["src-ndc"], verified: true },
    { id: "ce-measures", text: "기후에너지환경부는 목표 달성을 위해 재생에너지 보급, 산업 연·원료의 탈탄소화, 건물 열 공급의 전기화, 전기·수소차 확대 등을 추진하겠다고 밝혔다.", assertionType: "CLAIM", assertedBy: "기후에너지환경부", sourceIds: ["src-ndc"], verified: true },
    { id: "ce-ppca", text: "한국 정부대표단은 2025년 11월 17일 현지시간 브라질 벨렝에서 열린 COP30에서 탈석탄동맹(PPCA) 가입을 공식 발표했다.", assertionType: "FACT", sourceIds: ["src-ppca"], verified: true },
    { id: "ce-coal", text: "정부는 운영 중인 석탄발전소 가운데 40기를 2040년까지 폐쇄할 계획이라고 밝혔다. 발표 당시 나머지 20여기는 공론화를 거쳐 처리 방향을 정하고 구체적 계획을 이듬해 마련한다는 방침이었다.", assertionType: "CLAIM", assertedBy: "대한민국 정부", sourceIds: ["src-ppca"], verified: true },
    { id: "ce-grid-law", text: "국가기간 전력망 확충 특별법은 이전 정부 시기인 2025년 3월 25일 제정·공포됐고, 현 정부 임기 중인 2025년 9월 26일부터 시행됐다.", assertionType: "FACT", sourceIds: ["src-grid-law"], verified: true },
    { id: "ce-wind-law", text: "해상풍력 보급 촉진 및 산업 육성에 관한 특별법은 이전 정부 시기인 2025년 3월 25일 제정·공포됐고, 현 정부 임기 중인 2026년 3월 26일부터 시행됐다.", assertionType: "FACT", sourceIds: ["src-wind-law"], verified: true },
    { id: "ce-highway", text: "정부는 2025년 11월 28일 공개한 초혁신 경제 3차 추진계획에서 2030년까지 서해안 에너지고속도로의 새만금~서화성 구간 구축을 목표로 제시했다. 재생에너지 연계와 장거리·해저 송전을 위한 고압직류송전(HVDC) 기술개발과 선로구간 실증 등을 추진한다는 내용이다.", assertionType: "CLAIM", assertedBy: "기획재정부 등 관계부처", sourceIds: ["src-highway"], verified: true },
    { id: "ce-industry", text: "산업계는 높아진 감축목표에 따른 설비투자와 배출권 구매 비용이 고용 감소와 산업경쟁력 저하로 이어질 수 있다고 우려했다. 목표 이행을 위해 기업의 전환투자를 정부가 지원해야 한다고 요구했다.", assertionType: "CLAIM", assertedBy: "반도체·자동차·철강·시멘트 등 산업계(연합뉴스 보도)", sourceIds: ["src-industry"], verified: true },
    { id: "ce-environment", text: "환경운동연합은 탈석탄동맹 가입에 구체적인 정책이 뒤따라야 하며 국내 탈석탄 목표를 강화해야 한다고 촉구했다.", assertionType: "CLAIM", assertedBy: "환경운동연합(뉴시스 보도)", sourceIds: ["src-environment"], verified: true },
    { id: "ce-feasibility", text: "경향신문은 2026년 8월 10일 산업 부문에서 국가 감축률 53%안과 61%안의 업종별 감축량이 같고, 상한안의 추가 물량은 구체적 주체와 수단이 정해지지 않은 추가감축 항목에 배정됐다고 보도했다. 같은 보도는 시민사회가 국가 목표를 기후위기 대응과 미래세대 기본권 보호에 불충분하다고 비판했다고 전했다.", assertionType: "CLAIM", assertedBy: "경향신문 및 보도에 인용된 시민사회", sourceIds: ["src-feasibility"], verified: true },
  ],
  sources: [
    { id: "src-ndc", title: "2035 국가 온실가스 감축목표 및 제4기 배출권거래제 할당계획, 국무회의서 확정", url: "https://www.mcee.go.kr/m/mob/board/read.do?boardCategoryId=&boardId=1819080&boardMasterId=939&menuId=156", publisher: "기후에너지환경부", publishedAt: "2025-11-11", type: "official", license: "public", quote: "이날 정부는 ‘2035 국가 온실가스 감축목표’를 2018년 순배출량(7억 4,230만톤CO2eq) 대비 2035년에 △53%~△61%를 감축하는 것으로 확정했다." },
    { id: "src-ppca", title: "한국, 아시아 두 번째로 ‘탈석탄동맹’ 가입···2040년까지 석탄화력발전소 40기 폐쇄", url: "https://www.korean-culture.org/koreanet/view.do?seq=1053100", publisher: "문화체육관광부 코리아넷", publishedAt: "2025-11-18", type: "official", license: "public", quote: "한국이 싱가포르에 이어 아시아에서 두 번째로 '탈석탄동맹'(PPCA)에 가입했다.\n이에 따라 오는 2040년까지 석탄화력발전소 40기를 폐쇄하게 된다." },
    { id: "src-grid-law", title: "국가기간 전력망 확충 특별법 제정 법령", url: "https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20250926&lsiSeq=270195&urlMode=lsInfoP", publisher: "국가법령정보센터", publishedAt: "2025-03-25", type: "legislative", license: "public", quote: "[시행 2025. 9. 26.] [법률 제20844호, 2025. 3. 25., 제정]" },
    { id: "src-wind-law", title: "해상풍력 보급 촉진 및 산업 육성에 관한 특별법 제정 법령", url: "https://www.law.go.kr/LSW/lsInfoP.do?ancYnChk=0&chrClsCd=010202&efYd=20260326&lsiSeq=270173&urlMode=lsInfoP", publisher: "국가법령정보센터", publishedAt: "2025-03-25", type: "legislative", license: "public", quote: "[시행 2026. 3. 26.] [법률 제20845호, 2025. 3. 25., 제정]" },
    { id: "src-highway", title: "초혁신 경제 3차 추진계획 발표", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148955553", publisher: "기획재정부·대한민국 정책브리핑", publishedAt: "2025-11-28", type: "official", license: "public", quote: "→ 2030년까지 차질없는 서해안 에너지고속도로(새만금-서화성) 구축" },
    { id: "src-industry", title: "\"정부안도 어려운데\"…NDC 상향에 산업계 \"규제보다 지원을\"(종합)", url: "https://www.yna.co.kr/view/AKR20251110033151003", publisher: "연합뉴스", publishedAt: "2025-11-10", type: "press", license: "quotable", quote: "탄소 감축 시설 투자와 배출권 추가 구매 등으로 발생한 막대한 비용이 고용 감소, 산업경쟁력 저하로 이어질 수 있다며" },
    { id: "src-environment", title: "한국, 탈석탄동맹 공식 합류…\"2040년까지 석탄발전소 40기 폐쇄\"", url: "https://www.newsis.com/view/NISX20251118_0003406876", publisher: "뉴시스", publishedAt: "2025-11-18", type: "press", license: "quotable", quote: "정부의 탈석탄동맹 가입이 공수표가 되지 않으려면 구체적인 정책이 수반되어야만 한다" },
    { id: "src-feasibility", title: "[단독] ‘철강·석화 감축량’ 53%안도 61%안도 똑같다····‘추가감축’만 980만t 늘린 산업 NDC", url: "https://www.khan.co.kr/article/202608101700001/", publisher: "경향신문", publishedAt: "2026-08-10", type: "press", license: "quotable", quote: "업종별 감축량은 그대로 두고, 감축 주체와 수단이 정해지지 않은 ‘추가감축’ 항목의 감축량을 늘리는 방식으로 국가 감축률 61%를 맞춰놓은 것이다." },
  ],
};

export const climateEnergy = achievementSchema.parse(raw);
