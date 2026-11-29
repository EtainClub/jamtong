import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * R&D 예산 회복 — 2026년 정부 연구개발 예산 35조 5,000억 원 확정.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "rnd-budget",
  slug: "rnd-budget",
  title: "R&D 예산 회복",
  subtitle: "2026년 정부 연구개발 예산 35조 5,000억 원 확정",
  lifeQuestion: "정부 연구개발 예산은 얼마나 늘었고 어디에 쓰이나요?",
  kicker: "주요 정책",
  categories: ["economy"],
  summary: "이재명 정부의 2026년 정부 R&D 예산은 2025년 12월 2일 국회 의결을 거쳐 35조 5,000억 원으로 확정됐다. 전년 29조 6,000억 원보다 5조 9,000억 원, 19.9% 증가한 규모다. 윤석열 정부 시기 확정된 2024년 R&D 예산은 26조 5,000억 원으로 전년보다 줄었으며, 2026년 확정 규모는 이를 웃돈다. 정부는 2027년 R&D 예산안으로 39조 5,000억 원을 편성했다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026-11-29 기준으로 직접 열람한 과기정통부 보도자료 전재본·정책브리핑·KDI 경제정책자료와 언론 보도를 근거로 작성했다. 2026년 총액은 국회 확정 예산이며, 비교 기준인 2025년 29.6조 원은 본예산이다. 기초연구 3.4조 원과 과제 확대는 2025년 9월 발표된 배분·조정안의 계획으로 제시한다. 과기정통부 AI 대전환 5.1조 원은 부처 중점 투자 분야로, 정부 전체 AI R&D 예산과 범위가 같지 않다. 2027년 수치는 정부안이며 이 초안에서는 국회 최종 확정액을 확인하지 못했다. 2026년 연간 최종 집행액, 연구인력·중단 과제의 회복 정도, 사업별 효율 개선 성과도 확인하지 못했다. 2024년 총액 비교에는 사업 분류 변경의 영향도 있으므로 개별 연구비의 감소율이나 회복률로 해석하지 않는다.",
  headlineKeyNumberId: "rnd-kn-total",
  keyNumbers: [
    {"id": "rnd-kn-total", "label": "2026년 정부 R&D 확정 예산", "value": "35.5", "unit": "조 원", "caption": "2025년 12월 2일 국회 의결", "claimId": "rnd-total"},
    {"id": "rnd-kn-growth", "label": "2025년 본예산 대비 증가율", "value": "19.9", "unit": "%", "caption": "29.6조 원에서 35.5조 원으로 증가", "claimId": "rnd-total"},
    {"id": "rnd-kn-basic", "label": "2026년 기초연구 배분·조정안", "value": "3.4", "unit": "조 원", "caption": "2025년 9월 발표 계획 기준", "claimId": "rnd-basic"},
    {"id": "rnd-kn-next", "label": "2027년 정부 R&D 예산안", "value": "39.5", "unit": "조 원", "caption": "정부안 단계, 전년 대비 11.2% 증액 편성", "claimId": "rnd-next"},
  ],
  timeline: [
    {"id": "rnd-t-cut", "date": "2023-12-21", "datePrecision": "day", "title": "이전 정부의 2024년 감액 예산 확정", "summary": "윤석열 정부 시기 국회에서 2024년 정부 R&D 예산이 26.5조 원으로 확정됐다. 당시 YTN은 전년 본예산보다 4.6조 원 감소했다고 보도했다.", "claimIds": ["rnd-cut"]},
    {"id": "rnd-t-basic", "date": "2025-09-12", "datePrecision": "day", "title": "기초연구 확대 계획 설명", "summary": "과기정통부가 기초과학학회 학회장 간담회에서 2026년 기초연구 3.4조 원과 기본연구 복원 등 배분·조정안의 내용을 설명했다.", "claimIds": ["rnd-basic"]},
    {"id": "rnd-t-confirmed", "date": "2025-12-02", "datePrecision": "day", "title": "2026년 R&D 35.5조 원 국회 확정", "summary": "2026년 정부 총 R&D 예산이 전년 본예산 대비 19.9% 늘어난 35.5조 원으로 확정됐다. 과기정통부는 AI 대전환과 R&D 생태계 조성 등을 중점 투자 분야로 제시했다.", "claimIds": ["rnd-total", "rnd-allocation"]},
    {"id": "rnd-t-efficiency", "date": "2026-08-27", "datePrecision": "day", "title": "중소기업 지원사업 효율화 방안 발표", "summary": "중기부 등 관계부처가 유사·중복 및 저성과 사업 등을 정비하고 절감 재원을 재투자하는 방안을 발표했다. 대상에는 R&D 외 지원사업도 포함된다.", "claimIds": ["rnd-efficiency", "rnd-reform"]},
    {"id": "rnd-t-next", "date": "2026-09-01", "datePrecision": "day", "title": "2027년 R&D 39.5조 원 정부안", "summary": "정부가 전년 대비 11.2% 늘어난 R&D 예산안을 편성했다. AI R&D 4.1조 원과 기초연구 3.6조 원 등은 정부안의 투자 계획이다.", "claimIds": ["rnd-next", "rnd-next-allocation"]},
  ],
  counterpoints: [
    {"id": "rnd-cp-efficiency", "question": "예산을 늘려도 나눠주기·중복 지원만 늘어나는 것 아닌가?", "response": "중소기업 지원사업에 유사·중복, 소액·나눠주기, 저성과·관행 사업이 남아 있다는 지적은 실제로 보도됐다. 정부도 사업 정비와 재투자 계획을 발표했지만, 이는 R&D 외 사업까지 포함하는 방안이다. 따라서 총 R&D 예산 증액만으로 효율성이 개선됐다고 판단할 수 없으며 사업별 집행·평가 결과가 필요하다.", "claimIds": ["rnd-efficiency", "rnd-reform", "rnd-limits"]},
    {"id": "rnd-cp-basic", "question": "AI와 전략기술에 집중하면 기초연구가 밀리는 것 아닌가?", "response": "2027년 예산안 브리핑에서도 전략기술 확대에 비해 기초연구 비중이 후퇴하는 것 아니냐는 질문이 나왔다. 정부안에는 AI R&D 4.1조 원과 기초연구 3.6조 원이 제시됐고, 과기정통부는 기초연구의 예측 가능한 지원과 기본연구 확대를 설명했다. 다만 분야별 배분 계획이 연구자의 실제 지원 기회와 안정성으로 이어졌는지는 별도 확인이 필요하다.", "claimIds": ["rnd-next-allocation", "rnd-basic-concern", "rnd-basic-response", "rnd-limits"]},
    {"id": "rnd-cp-recovery", "question": "총액이 늘었으니 2024년 삭감 피해도 모두 회복됐나?", "response": "2026년 확정 예산 35.5조 원은 이전 정부 시기의 2024년 26.5조 원보다 크다. 그러나 전체 예산 증가와 개별 과제·연구인력의 회복은 같은 지표가 아니다. 이 초안이 확인한 자료로는 연구 현장의 피해가 모두 회복됐다고 단정할 수 없다.", "claimIds": ["rnd-cut", "rnd-total", "rnd-limits"]},
  ],
  claims: [
    { id: "rnd-cut", text: "윤석열 정부 시기인 2023년 12월 21일 국회 의결로 2024년 정부 전체 R&D 예산이 26조 5,000억 원 규모로 확정됐다. 당시 YTN은 전년 본예산보다 4조 6,000억 원 줄었다고 보도했다.", assertionType: "FACT", sourceIds: ["src-rnd-cut-official", "src-rnd-cut-press"], verified: true },
    { id: "rnd-total", text: "이재명 정부의 2026년 정부 총 R&D 예산은 2025년 12월 2일 국회 의결을 거쳐 35조 5,000억 원(35.5조 원)으로 확정됐다. 2025년 본예산 29조 6,000억 원(29.6조 원) 대비 5조 9,000억 원, 19.9% 증가했다.", assertionType: "FACT", sourceIds: ["src-rnd-confirmed", "src-rnd-card"], verified: true },
    { id: "rnd-allocation", text: "과기정통부는 2026년 중점 투자 분야로 AI 대전환 5.1조 원과 기초연구 확대·국가과학자 육성 등을 포함한 R&D 생태계 조성 4.5조 원을 제시했다. 이는 과기정통부의 투자 분야 구분이며 각각 정부 전체 AI R&D 예산이나 기초연구 단독 예산을 뜻하지 않는다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-rnd-card"], verified: true },
    { id: "rnd-basic", text: "과기정통부는 2025년 9월 12일 간담회에서 2026년 배분·조정안의 기초연구 예산을 3.4조 원으로 제시했다. 폐지됐던 기본연구 복원, 연구 특성에 따른 과제 규모 선택, 연구기간 연장 등을 추진할 계획이라고 밝혔다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-rnd-basic"], verified: true },
    { id: "rnd-efficiency", text: "이데일리는 2026년 8월 27일 중소기업 지원사업에 일부 유사·중복, 소액·나눠주기, 저성과·관행적 사업이 유지돼 예산이 비효율적으로 운영된다는 지적이 제기돼 왔다고 보도했다. 이 지적의 대상은 R&D를 포함한 중소기업 지원사업으로, 정부 R&D 전체의 비효율을 측정한 결과는 아니다.", assertionType: "CLAIM", assertedBy: "이데일리 보도", sourceIds: ["src-rnd-efficiency"], verified: true },
    { id: "rnd-reform", text: "중기부 등 관계부처는 2026년 8월 27일 전부처 중소기업 지원사업 효율화 방안을 발표하고, 사업 통폐합·폐지·감액을 통해 절감한 재원을 고성과 사업과 신성장 분야 혁신기업에 재투자하겠다고 밝혔다. 이는 R&D 외 사업도 포함한 정비 계획으로, 절감과 재투자가 완료됐다는 뜻은 아니다.", assertionType: "CLAIM", assertedBy: "중소벤처기업부 등 관계부처", sourceIds: ["src-rnd-efficiency"], verified: true },
    { id: "rnd-next", text: "정부는 2026년 9월 1일 2027년도 정부 R&D 예산안을 39조 5,000억 원(39.5조 원)으로 편성했다고 밝혔다. 전년 대비 11.2% 증액한 정부안이며 국회 확정 예산과 구분해야 한다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-rnd-next"], verified: true },
    { id: "rnd-next-allocation", text: "2027년 정부안은 AI R&D에 4조 1,000억 원, 기초연구에 3조 6,000억 원을 투입하고 기본연구 예산을 2배 이상으로 늘리는 계획을 담았다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-rnd-next-press"], verified: true },
    { id: "rnd-basic-concern", text: "2027년 R&D 예산안 브리핑 질의에서는 기초연구가 증액돼도 전체 예산에서 차지하는 비중은 후퇴하고 전략기술 중심 배분에 밀리는 것 아니냐는 우려가 제기됐다.", assertionType: "CLAIM", assertedBy: "정부 R&D 예산안 브리핑 질의자(속기록에 성명 미표기)", sourceIds: ["src-rnd-briefing"], verified: true },
    { id: "rnd-basic-response", text: "과기정통부는 같은 브리핑에서 기초연구는 예측 가능하게 안정적으로 늘리는 것이 중요하며, 2026년에 복원한 풀뿌리 기본연구 예산을 2027년에 2배로 확대한다고 설명했다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부 과학기술혁신본부", sourceIds: ["src-rnd-briefing"], verified: true },
    { id: "rnd-limits", text: "확정 예산과 정부안은 투입 재원의 규모·방향을 보여주지만, 그것만으로 연구인력 회복이나 사업 효율 개선이 입증되지는 않는다. 2024년 삭감 피해의 회복 여부를 평가하려면 개별 과제의 지원 지속성, 인력과 집행·성과 자료를 함께 확인해야 한다.", assertionType: "INTERPRETATION", sourceIds: ["src-rnd-cut-press", "src-rnd-confirmed", "src-rnd-efficiency", "src-rnd-basic"], verified: true },
  ],
  sources: [
    { id: "src-rnd-cut-official", title: "정부 R&D 예산, 26.5조로 확정·신진연구자 지원 등 강화", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=246348", publisher: "과학기술정보통신부 / KDI 경제교육·정보센터", publishedAt: "2023-12-21", type: "official", license: "public", quote: "과기정통부 소관 연구개발 예산을 포함한 정부 전체 연구개발 예산은 26.5조원 규모로 확정되었으며" },
    { id: "src-rnd-cut-press", title: "내년 정부 R&D 예산 26.5조 원 확정...올해보다 4.6조 원 줄어", url: "https://www.ytn.co.kr/_ln/0105_202312212016003096", publisher: "YTN", publishedAt: "2023-12-21", type: "press", license: "quotable", quote: "이는 정부 예산안보다 6,217억 원 늘어난 것이지만, 올해 본예산보다는 14.7%, 4조6천억 원 줄어든 규모입니다." },
    { id: "src-rnd-confirmed", title: "[보도자료(25.12.03.)] 2026년도 과기정통부 예산 23.7조원으로 확정", url: "https://research.uos.ac.kr/node/8255", publisher: "과학기술정보통신부 / 서울시립대 산학협력단 전재", publishedAt: "2025-12-03", type: "official", license: "public", quote: "2026년도 정부 총 R&D 예산은 2025년도 29.6조원 대비 5.9조원 증액(19.9%)된 35.5조원으로 확정되었다." },
    { id: "src-rnd-card", title: "2026년 과학기술정보통신부 예산", url: "https://www.korea.kr/news/policyNewsView.do?call_from=rsslink&newsId=148955969", publisher: "과학기술정보통신부 / 대한민국 정책브리핑", publishedAt: "2025-12-05", type: "official", license: "public", quote: "AI 대전환- 5.1조 원\n· 반도체·첨단바이오·양자 등\nNEXT 전략기술 육성- 5.9조 원\n· 기초연구 확대, 국가과학자 육성 등\nR&D 생태계 조성- 4.5조 원" },
    { id: "src-rnd-basic", title: "2026년 기초연구 예산 간담회 개최", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=270957&pg=1&pp=20&topic=L", publisher: "과학기술정보통신부 / KDI 경제교육·정보센터", publishedAt: "2025-09-13", type: "official", license: "public", quote: "’26년 기초연구 예산은 무너졌던 연구생태계의 조기 회복이 필요하다는 문제인식 하에 ‘다양성·자율성·안정성이 보장되는 견고한 연구생태계 구축’을 목표로 총 3.4조 원으로 대폭 확대됨(전년대비 5천억 원, 14.6% 증)." },
    { id: "src-rnd-efficiency", title: "중소기업 정책 자금 대폭 손질, R&D 지원금 구조조정한다", url: "https://www.edaily.co.kr/News/Read?mediaCodeNo=257&newsId=03289846645551584", publisher: "이데일리", publishedAt: "2026-08-27", type: "press", license: "quotable", quote: "많은 중소기업이 정부 지원을 통해 성장하고 있으나, 일부 유사·중복 사업, 소액·나눠주기, 저성과·관행적 사업 등이 유지되고 있어 예산이 비효율적으로 운영되고 있다는 지적이 제기돼 왔다." },
    { id: "src-rnd-next", title: "대체불가 대한민국 실현을 위한 담대한 R&D 투자, 2027년도 정부R&D 예산안 39.5조원으로 편성", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=286176&pg=1&pp=20&topic=P", publisher: "과학기술정보통신부 / KDI 경제교육·정보센터", publishedAt: "2026-09-01", type: "official", license: "public", quote: "’27년 정부R&D 예산은 전년 대비 11.2% 증가한 39.5조원 규모로, 두 자릿수 증가세를 이어가며 예산 증가율이 최근 20년간 연평균보다 크게 웃도는 수준임." },
    { id: "src-rnd-next-press", title: "R&D 예산 39조5천억원…3대 메가·7대 시드 속도 낸다", url: "https://www.yna.co.kr/view/AKR20260901073300017", publisher: "연합뉴스", publishedAt: "2026-09-01", type: "press", license: "quotable", quote: "기초연구에는 3조6천억원을 투입하며 기본연구 예산을 2배 이상으로 늘리고 과제 수 지속 확대에도 나선다." },
    { id: "src-rnd-briefing", title: "정부연구개발 예산 편성(안)", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156777278", publisher: "과학기술정보통신부 / 대한민국 정책브리핑", publishedAt: "2026-09-02", type: "official", license: "public", quote: "지금 기초연구자들이 얘기를 하는 게 왜 이게 7대 SEED나 이런 전략기술에 의해서 기초연구가 결국 다 먹히는 거 아닌가 하는 이런 우려가 있는데" },
  ],
};

export const rndBudget = achievementSchema.parse(raw);
