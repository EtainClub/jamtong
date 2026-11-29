import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 국민성장펀드 출범 — 첨단산업에 민관 자금을 공급하는 5년 계획.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "growth-fund",
  slug: "growth-fund",
  title: "국민성장펀드 출범",
  subtitle: "첨단산업에 민관 자금을 공급하는 5년 계획",
  lifeQuestion: "국민성장펀드의 돈은 어디서 마련해 어떤 기업에 쓰고, 손실 위험은 누가 부담하나요?",
  kicker: "주요 정책",
  categories: ["economy"],
  summary: "이재명 정부는 2025년 9월 국민성장펀드 기본방안을 발표했고, 금융위원회는 12월 11일 출범식을 열었다. 출범 당시에는 정부보증채권과 민간자금으로 5년간 150조 원을 공급하는 계획을 제시했으며, 2026년 7월에는 200조 원으로 확대하는 방안을 발표했다. 금융위원회의 11월 24일 자료에 따르면 10월 말 누적 승인액은 간접투자펀드 결성액을 포함해 22.3조 원이다. 실제 집행액은 승인액과 다르며, 국회 의원실 자료를 인용한 보도에서는 일부 펀드를 제외한 9월 말 집행액이 4조5784억 원으로 집계됐다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026-11-29 기준 금융위원회 출범·운용·보도설명 자료와 연합뉴스, 세계일보, 아주경제 보도를 대조했다. 150조 원 및 직접투자 15조·간접투자 35조·인프라투융자 50조·초저리대출 50조 원은 출범 당시의 5년 계획이며, 전액 조달·집행 완료액이 아니다. 200조 원 확대와 2027년 연간 40조 원 공급도 계획으로 구분했다. 이 페이지에서 확인한 최신 누적 승인 통계는 10월 말 기준이고, 실제 집행은 공식 자료의 7월 말 수치와 의원실 자료를 인용한 9월 말 보도를 제시했다. 9월 보도는 국민참여성장펀드와 K-콘텐츠펀드를 제외하므로 전체 승인액과 직접 나누어 비교할 수 없다. 11월 말 전체 실제 집행액, 최종 민간 조달액, 투자 회수율·확정 손익과 고용·성장 효과는 확인하지 못했다.",
  headlineKeyNumberId: "gf-kn-plan",
  keyNumbers: [
    {"id": "gf-kn-plan", "label": "출범 당시 5년 공급계획", "value": "150", "unit": "조 원", "caption": "정부보증채권 75조 원과 민간자금 75조 원을 활용하는 계획", "claimId": "gf-financing"},
    {"id": "gf-kn-approval", "label": "2026년 10월 말 누적 승인액", "value": "22.3", "unit": "조 원", "caption": "간접투자펀드 결성액 포함, 실제 집행액과 구분", "claimId": "gf-approval"},
    {"id": "gf-kn-execution", "label": "2026년 9월 말 실제 집행액", "value": "4조5784", "unit": "억 원", "caption": "아주경제의 의원실 자료 인용 보도, 국민참여·K-콘텐츠펀드 제외", "claimId": "gf-september-execution"},
  ],
  timeline: [
    {"id": "gf-t-announcement", "date": "2025-09-10", "datePrecision": "day", "title": "국민성장펀드 기본방안 발표", "summary": "국민보고대회에서 첨단전략산업에 5년간 150조 원을 지원하는 방안을 발표했다.", "claimIds": ["gf-launch", "gf-financing"]},
    {"id": "gf-t-launch", "date": "2025-12-11", "datePrecision": "day", "title": "출범식·첫 전략위원회 개최", "summary": "금융위원회가 출범식을 열고 민관 재원 구성과 네 가지 지원방식의 5년 계획을 공개했다.", "claimIds": ["gf-launch", "gf-financing", "gf-methods"]},
    {"id": "gf-t-expansion", "date": "2026-07-15", "datePrecision": "day", "title": "200조 원 확대방안 발표", "summary": "금융위원회가 5년 공급규모를 200조 원으로 늘리고 2027년부터 연간 40조 원 수준으로 공급하는 방안을 발표했다.", "claimIds": ["gf-expansion"]},
    {"id": "gf-t-july-report", "date": "2026-08-27", "datePrecision": "day", "title": "7월 말 실제 집행액 공개", "summary": "금융위원회는 7월 말까지 4.1조 원이 집행됐다고 밝히고, 사업 진행과 자금수요에 맞춰 집행한다고 설명했다.", "claimIds": ["gf-july-execution"]},
    {"id": "gf-t-risk-review", "date": "2026-09-17", "datePrecision": "day", "title": "리스크·사후관리 기구 신설 의결", "summary": "기금운용심의회가 리스크관리위원회와 사후관리위원회 신설안을 의결했다.", "claimIds": ["gf-governance"]},
    {"id": "gf-t-execution-report", "date": "2026-10-05", "datePrecision": "day", "title": "9월 말 집행률 25.4% 보도", "summary": "아주경제는 의원실이 받은 산업은행 자료를 인용해 국민참여·K-콘텐츠펀드를 제외한 승인액 대비 실제 집행률을 보도했다.", "claimIds": ["gf-september-execution"]},
    {"id": "gf-t-projects", "date": "2026-10-30", "datePrecision": "day", "title": "태양광·반도체·바이오 지원 승인 발표", "summary": "금융위원회는 전날 심의회가 해남 태양광, 피에스케이, 하나마이크론, 녹십자 사업을 승인했다고 발표했다.", "claimIds": ["gf-projects"]},
    {"id": "gf-t-latest", "date": "2026-11-24", "datePrecision": "day", "title": "10월 말 승인 실적 점검", "summary": "금융위원회가 누적 승인액 22.3조 원을 발표하고, 2027년도 운용방안을 마련하기 위한 수요조사 방향을 논의했다.", "claimIds": ["gf-approval", "gf-expansion"]},
  ],
  counterpoints: [
    {"id": "gf-cp-control", "question": "정부가 투자처를 정하는 관치금융 아닌가요?", "response": "국민의힘 김대식 의원은 정부 선택이 시장 선택을 대신할 수 있다고 비판했고, 조정훈 의원은 수익률과 성공 판단 기준을 문제 삼았다. 정책적으로 지원산업을 정하는 구조인 만큼 투자 독립성과 성과 검증에 대한 우려는 검토할 쟁점이다. 금융위원회는 민간의 독립적인 투자 의사결정 구조를 제시하고 리스크·사후관리 기구 신설을 의결했지만, 이것만으로 실제 운용의 독립성이 입증되지는 않는다.", "claimIds": ["gf-criticism", "gf-financing", "gf-governance"]},
    {"id": "gf-cp-loss", "question": "투자가 실패하면 세금으로 손실을 떠안는 것 아닌가요?", "response": "공공부문이 위험을 분담하는 설계인 것은 맞다. 정부보증채권을 활용하고, 국민참여형 상품에는 재정의 후순위 손실 부담 구조를 두었다. 다만 국민참여형 상품도 원금 손실 가능성이 있으며, 해당 상품의 보호구조를 150조 원 전체의 원금 보장으로 이해해서는 안 된다. 최종 공공부문 손실액과 투자자 손익은 아직 확인되지 않았다.", "claimIds": ["gf-financing", "gf-loss-risk"]},
    {"id": "gf-cp-execution", "question": "승인액만 크고 실제로 돈이 나가는 속도는 느린 것 아닌가요?", "response": "아주경제가 인용한 의원실 자료에서는 국민참여·K-콘텐츠펀드를 제외한 9월 말 집행률이 25.4%로 나타나 승인과 집행 사이에 차이가 있었다. 금융위원회는 자금 집행이 기업의 수요와 프로젝트 진행상황에 맞춰 이뤄진다고 설명했다. 10월 말 22.3조 원은 간접투자펀드 결성액을 포함한 승인 실적이므로 전액이 기업에 지급됐다는 뜻은 아니며, 11월 말 전체 집행률은 확인하지 못했다.", "claimIds": ["gf-september-execution", "gf-july-execution", "gf-approval"]},
  ],
  claims: [
    { id: "gf-launch", text: "정부는 2025년 9월 10일 국민성장펀드 국민보고대회에서 기본방안을 발표했다. 금융위원회는 2025년 12월 11일 국민성장펀드 출범식과 제1차 전략위원회를 개최했다.", assertionType: "FACT", sourceIds: ["src-launch"], verified: true },
    { id: "gf-financing", text: "금융위원회는 출범 당시 5년간 150조 원을 정부보증채권 75조 원과 민간자금 75조 원으로 구성하는 계획을 제시했다. 정부보증채권을 기반으로 한 첨단전략산업기금과 별도로, 재정 1조 원을 후순위 보강·마중물 지원 등에 활용한다고 설명했다. 함께 참여하는 민간자금은 첨단기금과 협업하되 독립적인 의사결정과정을 거치도록 한다는 방침이다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-launch"], verified: true },
    { id: "gf-methods", text: "금융위원회가 출범 때 제시한 5년 지원방식별 계획은 직접투자 15조 원, 간접투자 35조 원, 인프라투융자 50조 원, 초저리대출 50조 원이다. 이는 지원방식별 계획액으로, 집행 완료액이 아니다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-launch"], verified: true },
    { id: "gf-sectors", text: "금융위원회는 국민성장펀드의 투자대상을 AI, 반도체, 디스플레이, 바이오, 백신, 로봇, 미래차, 방산, 이차전지, 수소, 핵심광물, 콘텐츠 등 12개 산업과 관련 기업으로 설명했다. 관련 기업에는 첨단전략산업의 생산·운영에 필요한 장비 공급기업과 설비·인프라 구축기업 등이 포함된다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-participation", "src-november"], verified: true },
    { id: "gf-projects", text: "금융위원회에 따르면 2026년 10월 29일 기금운용심의회는 해남 태양광 발전 인프라, 피에스케이의 반도체 전공정 장비 설비 확대, 하나마이크론의 시스템 반도체 테스트 공장 건설, 녹십자의 차세대 혈액제제 개발 지원 등 4건의 자금지원을 승인했다. 사업 승인은 공장 건설이나 연구개발의 완료를 의미하지 않는다.", assertionType: "FACT", sourceIds: ["src-october"], verified: true },
    { id: "gf-july-execution", text: "금융위원회가 2026년 8월 27일 공개한 7월 말 기준 실적은 23건·16.3조 원 승인과 실제 집행액 4.1조 원이다. 금융위원회는 실제 집행이 기업의 자금수요와 프로젝트 진행상황에 맞춰 이뤄진다고 설명했다.", assertionType: "FACT", sourceIds: ["src-july-execution"], verified: true },
    { id: "gf-september-execution", text: "아주경제는 2026년 10월 5일 한민수 더불어민주당 의원실이 산업은행에서 받은 자료를 인용해, 9월 말 승인액이 18조328억 원이고 실제 집행액은 4조5784억 원으로 집행률이 25.4%라고 보도했다. 이 집계는 국민참여성장펀드와 K-콘텐츠펀드를 제외한 수치다.", assertionType: "FACT", sourceIds: ["src-september-execution"], verified: true },
    { id: "gf-approval", text: "금융위원회의 2026년 11월 24일 자료에 따르면 10월 말 누적 승인액은 22.3조 원이다. 지원방식별로 직접투자 2.83조 원, 간접투자 3.93조 원, 인프라투융자 8.31조 원, 저리대출 7.22조 원으로 제시했다. 이 누적 승인액은 간접투자펀드 결성액을 포함한 실적이며 실제 집행액과 구분된다.", assertionType: "FACT", sourceIds: ["src-november", "src-october"], verified: true },
    { id: "gf-expansion", text: "금융위원회는 2026년 7월 15일 업무보고에서 국민성장펀드의 5년 공급규모를 기존 150조 원에서 200조 원으로 확대하고, 연간 공급규모를 2027년부터 40조 원 수준으로 늘리는 방안을 발표했다. 11월 24일에는 2027년 연간 40조 원 지원과 우주항공·양자 분야 추가를 추진 중이라고 설명했으며, 구체적인 차년도 운용방안은 수요조사 등을 거쳐 마련할 계획이라고 밝혔다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-expansion", "src-november"], verified: true },
    { id: "gf-criticism", text: "2025년 11월 17일 예산심사에서 국민의힘 김대식 의원은 국가채무 증가와 정부의 투자 선택에 따른 관치금융 위험을 제기했다. 같은 당 조정훈 의원은 목표 수익률이 없는 상태에서 성공 여부를 어떻게 판단할 것인지 문제 삼고, 과거 정책형 펀드의 손실을 들어 비판했다.", assertionType: "CLAIM", assertedBy: "국민의힘 김대식·조정훈 의원", sourceIds: ["src-criticism"], verified: true },
    { id: "gf-loss-risk", text: "금융위원회는 2026년 5월 국민참여형 국민성장펀드에 재정 1,200억 원을 투입하고, 재정이 각 자펀드의 후순위 출자자로 참여해 자펀드별 20% 범위에서 손실을 우선 부담하는 구조라고 설명했다. 동시에 국민참여성장펀드는 원금 손실 가능성이 있는 금융투자상품이라고 명시했다. 이는 전체 국민성장펀드 중 국민참여형 상품에 관한 설명이다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-participation", "src-investment-risk"], verified: true },
    { id: "gf-governance", text: "2026년 9월 17일 국민성장펀드 기금운용심의회는 리스크관리위원회와 사후관리위원회 신설안을 의결했다. 리스크관리위원회는 심의 전 금융·비금융 위험 검토를, 사후관리위원회는 투자 회수와 부실 우려 사안 등의 사후관리를 담당하도록 한 결정이다.", assertionType: "FACT", sourceIds: ["src-governance"], verified: true },
  ],
  sources: [
    { id: "src-launch", title: "대한민국 경제 재도약 국민성장펀드가 출범합니다", url: "https://www.fsc.go.kr/no010101/85829", publisher: "금융위원회", publishedAt: "2025-12-11", type: "official", license: "public", quote: "5년간 150조원 규모의 국민성장펀드는 정부보증채권 75조원과 민간자금  75조원으로 구성 된다." },
    { id: "src-participation", title: "「국민참여형 국민성장펀드」가 5.22일(금)부터 3주간 일반국민을 대상으로 판매됩니다.", url: "https://www.fsc.go.kr/no010101/86834", publisher: "금융위원회", publishedAt: "2026-05-06", type: "official", license: "public", quote: "재정 이 각 자펀드에 후순위 출자자 로 참여 함으 로써 각 자펀드별로 20%의 범위 에서 손실을 우선 부담 하는 구조이다." },
    { id: "src-investment-risk", title: "「국민참여형 국민성장펀드」는 국민 누구나 가입할 수 있는 금융투자상품으로서 정부지원금과 동일한 잣대로 비교할 수 없습니다.", url: "https://www.fsc.go.kr/no010102/86869", publisher: "금융위원회", publishedAt: "2026-05-13", type: "official", license: "public", quote: "국민참여성장펀드는 주식에 주로 투자하는 원금 손실 가능성 이 있는 금융투자상품 이므로," },
    { id: "src-july-execution", title: "국민성장펀드는 7월말까지 4조원 이상집행되는 등 속도감있게 집행 중입니다.", url: "https://www.fsc.go.kr/no010102/87597", publisher: "금융위원회", publishedAt: "2026-08-27", type: "official", license: "public", quote: "자금집행은 기업의 자금수요 및 프로젝트의 진행상황 에 맞춰서 이루어지며, 7월말까지 총 4.1조원의 자금이 집행 되었습니다." },
    { id: "src-governance", title: "국민성장펀드에 더 많은 전문가들이 참여하여 의사결정의 객관성과 투명성을 강화합니다.", url: "https://www.fsc.go.kr/no010101/87742", publisher: "금융위원회", publishedAt: "2026-09-17", type: "official", license: "public", quote: "리스크관리위원회와 사후관리위원회를 신설 하는 안을 의결하고," },
    { id: "src-september-execution", title: "[단독] 국민성장펀드 18조 승인했지만 실제 집행률 25.4% 그쳤다", url: "https://v.daum.net/v/20261005180128125", publisher: "아주경제", publishedAt: "2026-10-05", type: "press", license: "quotable", quote: "이 가운데 실제 집행된 금액은 4조5784억원으로 승인액 대비 집행률은 25.4%에 불과했다." },
    { id: "src-october", title: "국민성장펀드가 국내 최대 태양광 발전소 건설과 반도체 밸류체인 경쟁력 강화를 지원합니다.", url: "https://www.fsc.go.kr/no010101/88028", publisher: "금융위원회", publishedAt: "2026-10-30", type: "official", license: "public", quote: "누적 총 39건, 22.3조원 승인(간접투자펀드 결성액 포함) 완료" },
    { id: "src-november", title: "’27년 정책금융과 국민성장펀드의 성공적 추진을 위한 정부부처-지방정부-정책금융기관 실무간담회 개최", url: "https://www.fsc.go.kr/no010101/88197", publisher: "금융위원회", publishedAt: "2026-11-24", type: "official", license: "public", quote: "국민성장펀드 는 첨단전략산업과 생태계 전반에 직·간접투자, 인프라투융자, 저리대출 방식으로 총 22.3조원의 자금공급을 승인 하였다." },
    { id: "src-criticism", title: "예결위, 국민성장펀드·농어촌기본소득 충돌 [막오른 예산국회]", url: "https://www.segye.com/newsView/20251117514895", publisher: "세계일보", publishedAt: "2025-11-17", type: "press", license: "quotable", quote: "국민의힘 김대식 의원은 “국가 채무 증가를 전제로 한 관제펀드는 매우 위험하다”며 “시장 선택을 대신한 정부 선택으로 관치금융 우려가 있다”고 지적했다." },
    { id: "src-expansion", title: "국민성장펀드 200조로 늘려 매년 10조씩 더…우주항공 등도 지원", url: "https://www.yna.co.kr/view/AKR20260714186100002", publisher: "연합뉴스", publishedAt: "2026-07-15", type: "press", license: "quotable", quote: "금융위는 애초 5년간 150조원 규모로 공급하기로 했던 국민성장펀드 규모를 200조원으로 확대한다." },
  ],
};

export const growthFund = achievementSchema.parse(raw);
