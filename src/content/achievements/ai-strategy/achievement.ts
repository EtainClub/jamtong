import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * AI 국가전략 — 대통령이 위원장인 전략위, GPU 26만 장 구상, 독자 AI 모델.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "ai-strategy",
  slug: "ai-strategy",
  title: "AI 국가전략",
  subtitle: "대통령이 위원장인 전략위, GPU 26만 장 구상, 독자 AI 모델",
  lifeQuestion: "정부의 AI 투자가 연구자와 기업이 실제로 쓸 수 있는 자원과 서비스로 이어지고 있나?",
  kicker: "주요 정책",
  categories: ["economy", "institution"],
  summary: "2025년 9월 8일 이재명 대통령이 위원장을 맡는 국가인공지능전략위원회가 출범했다. 같은 해 10월 31일 경주 APEC을 계기로 정부는 엔비디아 GPU 총 26만 장 이상 확보 계획을 발표했으며, 공공 부문 활용 계획은 약 5만 장이다. 독자 AI 파운데이션 모델 프로젝트는 2025년 8월 착수해 단계평가와 추가 선정을 진행했고, 2026년 8월 2차 평가에서 업스테이지·SK텔레콤·LG AI연구원이 다음 단계에 진출했다. 2026년 AI 예산은 9.9조원으로 확정됐지만, 공급 계획 전체의 납품 완료나 예산 집행에 따른 경제적 효과가 확인된 것은 아니다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026-11-29 기준 정책브리핑·과기정통부 발표, KDI 경제교육·정보센터가 수록한 부처 발표와 국회예산정책처 보고서 요약, 뉴시스·뉴스1·주간동아·경향신문 보도를 대조했다. GPU는 공급 계획, 계약·발주, 실제 반입, 구축, 서비스 활용을 구분했다. 실물 물량은 2026-11-10 보도에 기재된 범위이고 B200 연산량 환산 확보치는 2026-11-13 보도를 반영했으며, 추가 구매분의 반입 기준일은 2026-10-08이다. 민간 전체의 누적 반입·가동 실적, 11월 29일 현재 전체 실물 장수와 가동률, 예산의 최종 집행액·수익성·생산성 효과는 확인하지 못했다. 단계평가 결과와 독자성 판단은 과기정통부의 평가이며, 종합적인 세계 AI 순위나 상용화 성공을 입증하는 지표로 보지 않았다. 확인한 단계평가 결과는 2차까지이며, 최종 사업 완료나 이후 평가 결과는 확인하지 못했다.",
  headlineKeyNumberId: "ai-kn-supply",
  keyNumbers: [
    {"id": "ai-kn-supply", "label": "GPU 공급·확보 계획", "value": "26만", "unit": "장 이상", "caption": "2025년 APEC 계기 발표, 공공·민간 합계이며 납품 완료 수량이 아니다.", "claimId": "ai-supply"},
    {"id": "ai-kn-public", "label": "정부 도입 구상", "prefix": "", "value": "5만", "unit": "장 이상", "caption": "삼성·SK·현대차 각 약 5만 장, 네이버 약 6만 장과 함께 26만 장 이상 구상", "claimId": "ai-supply"},
    {"id": "ai-kn-budget", "label": "2026년 AI 예산", "value": "9.9", "unit": "조원", "caption": "정부 전체 AI 예산 확정액이며 집행 완료액이 아니다.", "claimId": "ai-budget"},
    {"id": "ai-kn-arrival", "label": "추가 구매분 국내 반입", "value": "2608", "unit": "장", "caption": "2026년 구매 계약 9704장 중 10월 8일 기준 반입 물량이다.", "claimId": "ai-arrival"},
  ],
  timeline: [
    {"id": "ai-t-start", "date": "2025-08-01", "displayDate": "2025년 8월", "datePrecision": "month", "title": "독자 모델 프로젝트 착수", "summary": "5개 정예팀을 지원하는 독자 AI 파운데이션 모델 프로젝트가 착수됐다.", "claimIds": ["ai-start"]},
    {"id": "ai-t-committee", "date": "2025-09-08", "datePrecision": "day", "title": "국가인공지능전략위원회 출범", "summary": "대통령이 위원장을 맡는 전략위가 출범하고 첫 회의를 열었다.", "claimIds": ["ai-committee"]},
    {"id": "ai-t-supply", "date": "2025-10-31", "datePrecision": "day", "title": "APEC 계기 GPU 공급 협력 발표", "summary": "총 26만 장 이상 확보와 공공 부문 약 5만 장 활용 계획을 발표했다.", "claimIds": ["ai-supply"]},
    {"id": "ai-t-first", "date": "2026-01-15", "datePrecision": "day", "title": "1차 단계평가 결과 발표", "summary": "LG AI연구원·업스테이지·SKT가 다음 단계에 진출했다. 과기정통부는 네이버클라우드 모델이 독자성 기준을 충족하지 못한다고 판단했다.", "claimIds": ["ai-first"]},
    {"id": "ai-t-add", "date": "2026-02-20", "datePrecision": "day", "title": "모티프테크놀로지 추가 선정", "summary": "추가 공모를 통해 모티프테크놀로지 정예팀을 선정했다.", "claimIds": ["ai-add"]},
    {"id": "ai-t-second", "date": "2026-08-18", "datePrecision": "day", "title": "2차 단계평가에서 3개 팀 진출", "summary": "4개 정예팀 중 업스테이지·SK텔레콤·LG AI연구원이 다음 단계로 진출했다.", "claimIds": ["ai-second"]},
    {"id": "ai-t-delivery", "date": "2026-11-10", "datePrecision": "day", "title": "GPU 반입·구축 현황 보도", "summary": "뉴시스는 추경 구매분 약 1만3100장이 서비스에 활용되고, 올해 추가 구매분은 10월 8일 기준 2608장이 반입됐다고 보도했다.", "claimIds": ["ai-infrastructure", "ai-arrival"]},
    {"id": "ai-t-latest", "date": "2026-11-13", "datePrecision": "day", "title": "정부 직접 확보분 진행 상황 보도", "summary": "뉴스1은 직접 확보 예정분 약 3만 5000장 중 약 2만 1000장을 확보했다고 보도했다. B200 연산량 환산 기준이다.", "claimIds": ["ai-infrastructure"]},
  ],
  counterpoints: [
    {"id": "ai-cp-delivery", "question": "26만 장을 이미 들여온 것처럼 말해도 되나?", "response": "공급 계획 전체가 국내 반입·가동을 마쳤다고 말할 근거는 없다. 추경 구매분의 구축·서비스 활용은 확인되지만, 사업자가 자체 활용하는 물량도 포함돼 있다. 올해 추가 구매분의 반입 통계는 10월 8일 기준이며, 민간 전체의 실적과 이후 정확한 반입 수량은 확인되지 않았다.", "claimIds": ["ai-supply", "ai-infrastructure", "ai-arrival"]},
    {"id": "ai-cp-effect", "question": "예산을 늘리고 모델을 평가하는 것이 실제 산업 경쟁력으로 이어지나?", "response": "국회예산정책처도 예산사업의 실질적 결과와 GPU 배분·활용수요를 점검해야 한다고 지적했다. 단계평가를 통한 진출팀 선정은 진행됐지만, 평가 점수만으로 상용 서비스의 수익성이나 국민 편익이 입증되지는 않는다. 이 초안에서 확인한 것은 예산 규모와 지원·평가 진행 상황이며 최종 경제적 효과는 아직 확인하지 못했다.", "claimIds": ["ai-budget", "ai-budget-review", "ai-first", "ai-second"]},
    {"id": "ai-cp-power", "question": "GPU를 늘려도 전력이 부족해 못 쓰는 것 아닌가?", "response": "야당에서 전력 확보에 대한 비판이 제기됐고, 전력망과 데이터센터 입지는 실제 검토 과제다. 다만 전문가 사이에서는 전국 전력 총량 부족으로 곧바로 단정하는 것은 과도하며 지역별 망 부담이 핵심이라는 견해도 나왔다. 확인한 자료만으로 모든 예정 시설의 전력·냉각 준비가 완료됐다고 판단할 수는 없다.", "claimIds": ["ai-power", "ai-budget-review"]},
    {"id": "ai-cp-talent", "question": "GPU만 사면 인재 유출 문제도 해결되나?", "response": "최병호 교수는 해외 빅테크와의 처우 차이, 연구에 대한 이해와 동료 연구자 부족 등을 지적했다. GPU 지원이 시작됐다는 사실은 연구 환경 개선의 한 부분이지만, 인재 확보와 장기 정착의 성과를 보장하지는 않는다. 인재양성 예산 편성은 확인되지만 인재 유출 감소 효과는 이 자료에서 확인하지 못했다.", "claimIds": ["ai-talent", "ai-budget", "ai-infrastructure"]},
  ],
  claims: [
    { id: "ai-committee", text: "2025년 9월 8일 이재명 대통령이 위원장을 맡는 국가인공지능전략위원회가 공식 출범했다. 대통령이 주재한 첫 회의에서 대한민국 AI 액션플랜 추진 방향을 논의했다.", assertionType: "FACT", sourceIds: ["src-committee"], verified: true },
    { id: "ai-supply", text: "2025년 10월 경주 APEC 정상회의를 계기로 발표된 엔비디아 GPU 26만 장 이상 도입 계획은 정부가 5만 장 이상, 삼성전자·SK그룹·현대자동차그룹이 각각 약 5만 장, 네이버클라우드가 약 6만 장을 도입하는 구상이다. 전체의 약 81%인 21만 장이 민간 기업 물량이며, 이는 국내 반입·설치 완료를 뜻하지 않는다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-delivery"], verified: true },
    { id: "ai-start", text: "정부는 2025년 8월 독자 AI 파운데이션 모델 프로젝트에 착수하고 5개 정예팀을 지원했다. 이후 단계평가와 추가 공모를 통해 지원팀 구성을 조정했다.", assertionType: "FACT", sourceIds: ["src-first", "src-add"], verified: true },
    { id: "ai-first", text: "과기정통부는 2026년 1월 15일 발표한 1차 단계평가에서 LG AI연구원·업스테이지·SKT가 2차 단계에 진출했다고 밝혔다. LG AI연구원의 총점은 90.2점이었으며, 네이버클라우드 모델은 기술적·정책적 독자성 기준을 충족하지 못한 것으로 판단했다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-first"], verified: true },
    { id: "ai-add", text: "과기정통부는 2026년 2월 20일 추가 공모 결과 모티프테크놀로지 정예팀을 최종 선정했다고 발표했다. 기존 3개 팀과 경쟁할 정예팀 1곳을 추가하는 절차였다.", assertionType: "FACT", sourceIds: ["src-add"], verified: true },
    { id: "ai-second", text: "과기정통부는 2026년 8월 18일 2차 단계평가에서 4개 정예팀 중 업스테이지·SK텔레콤·LG AI연구원이 다음 단계에 진출했다고 발표했다. 벤치마크·전문가·사용자 평가를 병행한 해당 사업의 단계평가 결과다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-second"], verified: true },
    { id: "ai-infrastructure", text: "2026년 11월 10일 뉴시스 보도에 따르면, 전년도 추경으로 확보한 GPU 약 1만3100장이 국내 구축을 완료하고 서비스에 활용되고 있으며 이 중 정부 활용분은 약 1만장이다. 국가슈퍼컴퓨터 6호기 GPU 약 8500장도 반입·구축을 마치고 테스트 중이라고 보도했다. 11월 13일 뉴스1은 정부 직접 확보 예정분 약 3만 5000장 중 약 2만 1000장을 확보했다고 전했으며, 이는 B200 연산량 환산치여서 실물 장수나 전체 서비스 물량과 동일하지 않다.", assertionType: "FACT", sourceIds: ["src-delivery", "src-latest"], verified: true },
    { id: "ai-arrival", text: "뉴시스가 최형두 국민의힘 의원의 국정감사 자료를 인용한 보도에 따르면, 2026년 GPU 구매사업 계약 물량 9704장 중 10월 8일 기준 국내 반입 물량은 2608장(26.9%)이었다. 해당 보도 시점에 이후 추가 반입의 정확한 수량과 민간 전체 21만장에 대한 도입 실적은 공개되지 않았다.", assertionType: "FACT", sourceIds: ["src-delivery"], verified: true },
    { id: "ai-budget", text: "국회예산정책처 보고서 요약에 따르면 2026년 정부 AI 예산은 9.9조원으로 확정됐다. 부문별 규모는 기술개발 2.9조원, 인프라·연구기반조성 2.5조원, AX 2.4조원, 인재양성 1.4조원, 생태계조성 0.6조원으로 제시됐다. 이 수치는 예산 규모이며 집행 완료액이 아니다.", assertionType: "FACT", sourceIds: ["src-budget"], verified: true },
    { id: "ai-budget-review", text: "국회예산정책처는 2026년 주요 AI 예산사업이 실질적 결과물을 만들어 안착할 필요가 있다고 지적했다. 고성능 GPU의 배분결과와 산·학·연 활용수요, 전력공급 등을 점검할 필요도 제시했다.", assertionType: "CLAIM", assertedBy: "국회예산정책처", sourceIds: ["src-budget"], verified: true },
    { id: "ai-talent", text: "최병호 고려대 인공지능연구소 교수는 GPU 공급 확대만으로 풀기 어려운 과제로 미·중 빅테크와의 처우 격차, 연구 과제에 대한 국내 산업계의 이해 부족, 동료 연구자 풀 부족 등을 지적했다.", assertionType: "CLAIM", assertedBy: "최병호 고려대 인공지능연구소 교수", sourceIds: ["src-talent"], verified: true },
    { id: "ai-power", text: "나경원 국민의힘 의원은 GPU 도입과 관련해 전력 확보가 충분한지 비판했다. 반면 김선교 한국과학기술기획평가원 연구위원은 전국 전력 수요 총량에서 기가와트 수준의 문제를 단정하는 것은 과도한 추정이라고 보았으며, 경향신문은 특정 지역의 전력망 부담과 데이터센터 분산 배치가 핵심 과제라는 전문가 견해를 전했다.", assertionType: "CLAIM", assertedBy: "나경원 국민의힘 의원·김선교 한국과학기술기획평가원 연구위원 등(경향신문 보도)", sourceIds: ["src-power"], verified: true },
  ],
  sources: [
    { id: "src-committee", title: "'국가AI전략위원회' 출범…이 대통령 \"AI 기술은 국력이자 경제력\"", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148948859", publisher: "대한민국 정책브리핑", publishedAt: "2025-09-08", type: "official", license: "public", quote: "이재명 대통령이 위원장을 맡는 국가인공지능전략위원회가 8일 공식 출범했다." },
    { id: "src-first", title: "독자 AI 파운데이션 모델 프로젝트 1차 단계 평가 결과", url: "https://www.korea.kr/news/policyNewsView.do?newsId=156740468", publisher: "과학기술정보통신부·대한민국 정책브리핑", publishedAt: "2026-01-15", type: "official", license: "public", quote: "그 결과, 1차 단계 평가를 거쳐 기존 5개 정예팀 중 LG AI연구원, 업스테이지, SKT 정예팀이 2차 단계로 진출하게 되었습니다." },
    { id: "src-add", title: "독자AI파운데이션모델 추가 발표", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156745273", publisher: "과학기술정보통신부·대한민국 정책브리핑", publishedAt: "2026-02-20", type: "official", license: "public", quote: "그 결과, 모티프테크놀로지 정예팀이 최종 선정되었습니다." },
    { id: "src-second", title: "독자 AI 파운데이션 모델 프로젝트 2차 단계평가 결과 발표", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=285484", publisher: "과학기술정보통신부(KDI 경제교육·정보센터 수록)", publishedAt: "2026-08-18", type: "official", license: "public", quote: "3개 정예팀(업스테이지, SK텔레콤, LG AI연구원)이 다음 단계에 진출함." },
    { id: "src-delivery", title: "젠슨 황 스캔들에 韓 GPU 수급 재조명…'26만장' 깐부 약속 어디까지 왔나", url: "https://mobile.newsis.com/view/NISX20261109_0003860954", publisher: "뉴시스", publishedAt: "2026-11-10", type: "press", license: "quotable", quote: "올해 GPU 구매사업 계약 물량 9704장 가운데 10월 8일 기준 국내에 반입된 물량은 2608장(26.9%)이다." },
    { id: "src-budget", title: "AI 3대 강국 도약을 위한 예산 현황과 향후 과제", url: "https://eiec.kdi.re.kr/policy/domesticView.do?ac=0000202292", publisher: "국회예산정책처(KDI 경제교육·정보센터 수록)", publishedAt: "2026-01-26", type: "legislative", license: "public", quote: "2026년 AI 예산은 전년 본예산 대비 약 3배, 추경예산 대비 약 2배 증액된 9.9조원으로 확정" },
    { id: "src-talent", title: "엔비디아 GPU 26만 장, 돌릴 인재도 전력도 부족하다", url: "https://weekly.donga.com/economy/article/all/11/5947717/1", publisher: "주간동아", publishedAt: "2025-11-10", type: "press", license: "quotable", quote: "연구 과제에 대한 국내 산업계의 낮은 이해도, 협업 가능한 유능한 동료 연구자 풀의 부재" },
    { id: "src-power", title: "‘GPU 26만장’이 불러온 에너지 논쟁···“전력량보다 망이 문제”", url: "https://www.khan.co.kr/article/202511161000011", publisher: "경향신문·주간경향", publishedAt: "2025-11-16", type: "press", license: "quotable", quote: "특정 지역 AI 수요 집중 땐 전력망 부담…“AI데이터센터 분산 배치해야”" },
    { id: "src-latest", title: "젠슨 황 사임에도 GPU 26만장 공급 예정대로…정부 \"협력 차질 없다\"", url: "https://www.news1.kr/it-science/cc-newmedia/6353777", publisher: "뉴스1", publishedAt: "2026-11-13", type: "press", license: "quotable", quote: "정부가 직접 확보할 예정인 약 3만 5000장 가운데 현재까지 약 2만 1000장을 확보했다." },
  ],
};

export const aiStrategy = achievementSchema.parse(raw);
