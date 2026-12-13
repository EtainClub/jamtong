import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 세계 3대 AI 강국 만들기 — 메인 업적(홈 히어로 첫 장).
 *
 * 출발점은 정책브리핑 카드뉴스 「세계 3대 AI 강국을 향해」(2025-12-02, 문화체육관광부 국민소통실)다.
 * 그 카드가 2026년 목표로 적은 것(GPU 3.5만 장 조기 확보, 독자 모델 단계평가 등)이 2026년 12월
 * 현재 어디까지 왔는지를 이어서 적는다.
 *
 * ★ "3대 강국"은 정부의 목표다. 이 페이지는 세계 AI 순위를 확인하지 않았고, 순위로 성과를 말하지 않는다.
 * ★ 예산은 범위를 밝힌다. 2026년 9.9조 원은 정부 전체 AI 예산(국회예산정책처 집계),
 *   2027년 9.4조 원은 과기정통부의 'AI 대전환' 분야 예산이다. 서로 견주지 않는다.
 * ★ GPU는 공급 계획·계약·반입·구축·서비스 활용을 가른다. 26만 장은 계획이다.
 * ★ AI기본법은 2024년 12월(이전 정부 시기) 국회를 통과했고 이 정부에서 시행됐다.
 * ★ 2026-12-13 옛 업적 「AI 국가전략」(ai-strategy)을 이 페이지로 합쳤다. /achievement/ai-strategy는 여기로 넘어온다
 *   (next.config.ts). 옛 claim은 같은 출처의 t3-* claim으로 옮겼다(ai-budget→t3-budget-2026, ai-infrastructure→t3-infra 등).
 *
 * 2026-12-13 처음 작성. 출처 본문과 수치를 대조했다.
 * 히어로 그림은 Codex(내장 image_gen)로 만든 설명용 삽화다(image.md).
 */
const raw: AchievementInput = {
  id: "ai-top3",
  slug: "ai-top3",
  title: "세계 3대 AI 강국 만들기",
  subtitle: "AI 예산을 세 배로 늘리고 GPU를 사들이고 독자 모델을 키운다",
  kicker: "과학기술 · AI",
  categories: ["economy", "institution"],
  summary:
    "정부는 2026년 AI 예산을 9.9조 원으로 확정해 전년 본예산의 약 3배로 늘렸다(국회예산정책처). " +
    "대통령이 위원장인 국가인공지능전략위원회가 2025년 9월 출범했고, 2026년 1월 22일 AI기본법이 시행됐다. " +
    "GPU는 엔비디아의 26만 장 이상 공급 계획 가운데 정부 몫 약 3만 5,000장 중 약 2만 1,000장(B200 연산량 환산)을 확보했고, " +
    "추경으로 산 약 1만 3,100장은 구축을 마쳐 쓰이고 있다. 독자 AI 파운데이션 모델은 두 차례 단계평가를 거쳐 3개 팀이 남았다. " +
    "2027년 과기정통부 AI 대전환 예산 9.4조 원은 12월 2일 국회에서 확정됐다. '3대 강국'은 목표이며, 이 페이지는 세계 순위를 확인하지 않았다.",
  type: "policy",
  publishStatus: "published",
  featured: true,
  lifeQuestion: "정부가 AI에 쏟는 돈이 연구자와 기업이 실제로 쓰는 GPU와 모델로 이어지고 있나?",
  sourceNote:
    "2026년 12월 13일 기준입니다. 정책브리핑 카드뉴스(2025-12-02)·과기정통부 발표·국회예산정책처 보고서 요약과 뉴시스·뉴스1·머니투데이·바이라인네트워크 보도를 대조했습니다. " +
    "2026년 9.9조 원은 정부 전체 AI 예산, 2027년 9.4조 원은 과기정통부 AI 대전환 분야 예산이라 범위가 다릅니다. " +
    "GPU 2만 1,000장은 B200 연산량 환산치로 실물 장수가 아닙니다. 민간 21만 장의 도입 실적, 예산 집행액, 세계 AI 순위 변화는 확인하지 못했습니다. " +
    "독자 모델 3차 단계평가 결과는 기준일 현재 나오지 않았습니다. 히어로는 AI로 생성한 설명용 삽화입니다.",
  headlineKeyNumberId: "t3-kn-budget",
  keyNumbers: [
    { id: "t3-kn-budget", label: "2026년 정부 AI 예산", value: "9.9", unit: "조 원", caption: "전년 본예산의 약 3배 · 확정액이며 집행액이 아니다", claimId: "t3-budget-2026" },
    { id: "t3-kn-gov-gpu", label: "정부 GPU 확보", value: "2.1", unit: "만 장", caption: "목표 약 3.5만 장 중 · B200 연산량 환산 · 2026.11 보도", claimId: "t3-infra" },
    { id: "t3-kn-running", label: "구축·활용 중인 GPU", prefix: "약", value: "1.31", unit: "만 장", caption: "2025년 추경 구매분 · 정부 활용 약 1만 장", claimId: "t3-infra" },
    { id: "t3-kn-supply", label: "GPU 공급 계획", value: "26", unit: "만 장 이상", caption: "2025 APEC 계기 발표 · 민간 약 21만 장 포함 · 납품 완료 수량 아님", claimId: "t3-supply" },
    { id: "t3-kn-arrival", label: "2026년 구매분 국내 반입", value: "2,608", unit: "장", caption: "계약 9,704장 중 · 2026.10.8 기준 · 26.9%", claimId: "t3-arrival" },
    { id: "t3-kn-2027", label: "2027년 과기정통부 AI 대전환", value: "9.4", unit: "조 원", caption: "2026.12.2 국회 확정 · 정부 전체 AI 예산과 범위가 다르다", claimId: "t3-budget-2027" },
  ],
  timeline: [
    { id: "t3-t-model", date: "2025-08-04", datePrecision: "day", title: "독자 AI 모델 정예팀 5곳 선정", summary: "네이버클라우드·업스테이지·SKT·NC AI·LG AI연구원.", claimIds: ["t3-model-start"] },
    { id: "t3-t-committee", date: "2025-09-08", datePrecision: "day", title: "국가인공지능전략위원회 출범", summary: "대통령이 위원장을 맡는다.", claimIds: ["t3-committee"] },
    { id: "t3-t-supply", date: "2025-10-31", datePrecision: "day", title: "엔비디아 GPU 26만 장 공급 계획 발표", summary: "경주 APEC 계기. 정부 몫은 5만 장 이상 구상.", claimIds: ["t3-supply"] },
    { id: "t3-t-goal", date: "2025-12-02", datePrecision: "day", title: "'세계 3대 AI 강국을 향해' 2026년 목표 제시", summary: "GPU 3.5만 장 조기 확보, 고급인재 1.1만 명 등.", claimIds: ["t3-goal"] },
    { id: "t3-t-first", date: "2026-01-15", datePrecision: "day", title: "독자 모델 1차 단계평가", summary: "LG AI연구원·업스테이지·SKT가 진출.", claimIds: ["t3-model-first"] },
    { id: "t3-t-add", date: "2026-02-20", datePrecision: "day", title: "모티프테크놀로지 정예팀 추가 선정", summary: "추가 공모로 한 팀을 더 뽑아 4개 팀이 2차 단계에 올랐다.", claimIds: ["t3-model-first"] },
    { id: "t3-t-law", date: "2026-01-22", datePrecision: "day", title: "AI기본법 시행", summary: "생성형 AI 결과물 표시 의무. 최소 1년 규제 유예.", claimIds: ["t3-basic-act"] },
    { id: "t3-t-second", date: "2026-08-18", datePrecision: "day", title: "독자 모델 2차 단계평가", summary: "업스테이지·SKT·LG AI연구원 진출, 3차에서 2곳으로 압축 예정.", claimIds: ["t3-model-second", "t3-model-third"] },
    { id: "t3-t-gpu", date: "2026-11-13", datePrecision: "day", title: "정부 GPU 약 2.1만 장 확보 보도", summary: "목표 약 3.5만 장 중 B200 연산량 환산.", claimIds: ["t3-infra"] },
    { id: "t3-t-2027", date: "2026-12-02", datePrecision: "day", title: "2027년 과기정통부 예산 확정", summary: "AI 대전환 9.4조 원.", claimIds: ["t3-budget-2027"] },
  ],
  scenes: [{
    id: "t3-explainer", kind: "explainer", heading: "목표에서 어디까지 왔나", lede: "2025년 말 정부가 적은 목표와 2026년 12월까지 확인된 것을 나란히 봅니다.",
    claimIds: ["t3-goal", "t3-infra", "t3-model-second"],
    explainer: {
      chapters: [
        {
          id: "t3-ch-gpu", question: "정부 GPU는 얼마나 들어왔나요?", heading: "정부 몫 3.5만 장 가운데",
          steps: [
            { id: "t3-step-goal", label: "목표", caption: "정부는 2026년에 GPU 3만 5,000장을 조기 확보하겠다고 했다." },
            { id: "t3-step-got", label: "확보", caption: "11월 보도 기준 약 2만 1,000장을 확보했다. B200 연산량으로 환산한 수다." },
            { id: "t3-step-use", label: "활용", caption: "2025년 추경 구매분 약 1만 3,100장은 구축을 마치고 서비스에 쓰이고 있다." },
          ],
          visual: {
            kind: "seats", unit: "천 장", per: 1,
            capacity: { label: "정부 확보 목표", value: 35 },
            filled: { label: "확보(B200 환산)", value: 21 },
            gapLabel: "아직 확보하지 못한 몫",
          },
          takeaway: "목표의 약 60%를 확보했다. 환산치라 실물 장수와 같지 않다.", claimId: "t3-infra",
        },
        {
          id: "t3-ch-model", question: "독자 AI 모델은 어디까지 왔나요?", heading: "다섯 팀에서 세 팀으로",
          steps: [
            { id: "t3-step-five", label: "선정", caption: "2025년 8월 정예팀 5곳을 뽑았다." },
            { id: "t3-step-first", label: "1차", caption: "2026년 1월 3개 팀이 진출하고, 2월 1개 팀을 추가로 뽑았다." },
            { id: "t3-step-second", label: "2차", caption: "8월 업스테이지·SKT·LG AI연구원이 진출했다." },
            { id: "t3-step-third", label: "3차", caption: "3개 팀을 2개로 줄이는 평가가 남았다. 정부는 한 곳에 몰아주는 방식도 검토한다." },
          ],
          visual: {
            kind: "stage-gates",
            stages: [
              { id: "t3-g-select", label: "정예팀 선정", note: "2025.8", status: "done" },
              { id: "t3-g-first", label: "1차 평가", note: "2026.1", status: "done" },
              { id: "t3-g-second", label: "2차 평가", note: "2026.8", status: "done" },
              { id: "t3-g-third", label: "3차 평가", note: "일정 미정", status: "pending" },
            ],
            asOfLabel: "2026.12.13 기준",
            pendingLabel: "남은 평가",
          },
          takeaway: "평가는 두 번 끝났고 한 번 남았다. 평가 점수가 상용 성공을 뜻하지는 않는다.", claimId: "t3-model-third",
        },
      ],
    },
  }],
  graph: {
    note: "기관과 기업의 역할만 표시했습니다. 개인은 넣지 않았습니다.",
    entities: [
      { id: "t3-gov", name: "정부(과기정통부)", kind: "government", description: "AI 예산 편성, GPU 구매, 독자 모델 평가", isFocus: true },
      { id: "t3-committee-e", name: "국가인공지능전략위원회", kind: "government", description: "대통령이 위원장인 AI 전략 기구" },
      { id: "t3-nvidia", name: "엔비디아", kind: "organization", description: "GPU 공급사" },
      { id: "t3-teams", name: "독자 AI 모델 정예팀", kind: "group", description: "업스테이지·SKT·LG AI연구원(2차 평가 뒤)" },
      { id: "t3-assembly", name: "국회", kind: "government", description: "AI 예산 확정, AI기본법 의결" },
    ],
    relations: [
      { id: "t3-r-committee", fromId: "t3-committee-e", toId: "t3-gov", label: "AI 전략 논의·조정", startDate: "2025-09-08", startPrecision: "day", assertionType: "FACT", claimIds: ["t3-committee"] },
      { id: "t3-r-gpu", fromId: "t3-nvidia", toId: "t3-gov", label: "GPU 26만 장 이상 공급 계획(정부 몫 5만 장 이상)", startDate: "2025-10-31", startPrecision: "day", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", claimIds: ["t3-supply"] },
      { id: "t3-r-teams", fromId: "t3-gov", toId: "t3-teams", label: "GPU·데이터 지원과 단계평가", startDate: "2025-08-04", startPrecision: "day", assertionType: "FACT", claimIds: ["t3-model-start", "t3-model-second"] },
      { id: "t3-r-budget", fromId: "t3-assembly", toId: "t3-gov", label: "2027년 AI 대전환 예산 9.4조 원 확정", startDate: "2026-12-02", startPrecision: "day", assertionType: "FACT", claimIds: ["t3-budget-2027"] },
    ],
  },
  counterpoints: [
    { id: "t3-cp-rank", question: "한국은 이미 세계 3대 AI 강국인가요?", response: "아니라고도 그렇다고도 이 페이지는 말하지 않는다. '3대 강국'은 정부가 내건 목표다. 이 페이지는 세계 AI 순위를 확인하지 않았고, 예산·GPU·모델 평가가 어디까지 진행됐는지만 적었다.", claimIds: ["t3-goal"] },
    { id: "t3-cp-gpu", question: "GPU 26만 장이 이미 들어왔나요?", response: "아니다. 26만 장은 공급 계획이고 약 21만 장은 민간 기업 몫이다. 정부 몫은 B200 환산 약 2만 1,000장을 확보했고, 2026년 구매 계약분은 10월 8일 기준 9,704장 중 2,608장만 반입됐다.", claimIds: ["t3-supply", "t3-infra", "t3-arrival"] },
    { id: "t3-cp-budget", question: "예산을 늘리면 성과가 나오나요?", response: "국회예산정책처는 AI 예산사업이 실질적 결과물로 안착해야 하고 GPU 배분과 활용수요, 전력공급을 점검해야 한다고 지적했다. 이 페이지가 확인한 것은 예산 규모이며 집행 결과나 경제적 효과는 아니다.", claimIds: ["t3-budget-2026", "t3-budget-review"] },
    { id: "t3-cp-law", question: "AI기본법도 이 정부가 만들었나요?", response: "법은 2024년 12월 이전 정부 시기에 여야 합의로 국회를 통과했다. 이 정부는 시행령을 의결하고 2026년 1월 22일 시행했다.", claimIds: ["t3-basic-act"] },
    { id: "t3-cp-talent", question: "GPU와 돈만 있으면 인재가 남나요?", response: "전문가들은 해외 빅테크와의 처우 격차, 동료 연구자 부족을 지적한다. 전력도 총량보다 지역 전력망이 문제라는 견해가 있다. GPU 확보가 인재 정착이나 전력 문제를 해결했다고 볼 근거는 없다.", claimIds: ["t3-talent", "t3-power"] },
  ],
  claims: [
    { id: "t3-goal", text: "정책브리핑 카드뉴스 「세계 3대 AI 강국을 향해」(2025년 12월 2일)는 2026년 AI 예산안 10.1조 원 편성, 고급인재 1.1만 명 양성, 고성능 GPU 1.5만 장 추가 구매와 정부 목표 3.5만 장 조기 확보, 5개 정예팀의 한국형 독자 AI 파운데이션 모델 개발을 '3대 강국 도약' 계획으로 제시했다. 또 9~11월 블랙록·오픈AI·현대차·엔비디아·UAE와 AI 협력 MOU 4건을 맺고, 11월 27일 민관 GPU 워킹그룹을 발족했다고 밝혔다.", assertionType: "CLAIM", assertedBy: "문화체육관광부 국민소통실(정책브리핑)", sourceIds: ["src-t3-card"], verified: true },
    { id: "t3-committee", text: "2025년 9월 8일 이재명 대통령이 위원장을 맡는 국가인공지능전략위원회가 공식 출범했다.", assertionType: "FACT", sourceIds: ["src-t3-committee"], verified: true },
    { id: "t3-supply", text: "2025년 10월 경주 APEC 정상회의를 계기로 발표된 엔비디아 GPU 26만 장 이상 도입 계획은 정부가 5만 장 이상, 삼성전자·SK그룹·현대자동차그룹이 각각 약 5만 장, 네이버클라우드가 약 6만 장을 도입하는 구상이다. 전체의 약 81%인 21만 장이 민간 기업 물량이며, 국내 반입·설치 완료를 뜻하지 않는다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-t3-delivery"], verified: true },
    { id: "t3-budget-2026", text: "국회예산정책처 보고서 요약에 따르면 2026년 정부 AI 예산은 전년 본예산 대비 약 3배, 추경예산 대비 약 2배 증액된 9.9조 원으로 확정됐다. 기술개발 2.9조 원, 인프라·연구기반조성 2.5조 원, AX 2.4조 원, 인재양성 1.4조 원, 생태계조성 0.6조 원이다. 예산 규모이며 집행 완료액이 아니다.", assertionType: "FACT", sourceIds: ["src-t3-budget"], verified: true },
    { id: "t3-budget-review", text: "국회예산정책처는 2026년 주요 AI 예산사업이 실질적 결과물을 만들어 안착할 필요가 있다고 지적했다. 고성능 GPU의 배분결과와 산·학·연 활용수요, 전력공급 등을 점검할 필요도 제시했다.", assertionType: "CLAIM", assertedBy: "국회예산정책처", sourceIds: ["src-t3-budget"], verified: true },
    { id: "t3-budget-2027", text: "국회는 2026년 12월 2일 본회의에서 과기정통부의 2027년도 예산 29조 7,290억 원을 확정했다. 정부안보다 815억 원 많다. AI 대전환 분야에 9조 4,000억 원을 배정했고, 이 가운데 독자적인 글로벌 최상위급 AI 모델 개발(GPU·데이터 인프라·인재 지원)에 4조 6,000억 원을 배정했다. 과기정통부 예산이며 정부 전체 AI 예산이 아니다.", assertionType: "FACT", sourceIds: ["src-t3-2027"], verified: true },
    { id: "t3-basic-act", text: "「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」(AI기본법)이 2026년 1월 22일 시행됐다. 법은 2024년 12월 여야 합의로 국회를 통과했고, 시행령은 2026년 1월 20일 국무회의에서 의결됐다. 생성형 AI 결과물은 명확히 인식할 수 있게 표시해야 하고, 과기정통부는 최소 1년 이상 규제를 유예하며 사실조사·과태료 계도기간을 운영한다고 밝혔다.", assertionType: "FACT", sourceIds: ["src-t3-act"], verified: true },
    { id: "t3-infra", text: "2026년 11월 10일 뉴시스 보도에 따르면 2025년 추경으로 확보한 GPU 약 1만 3,100장이 국내 구축을 마치고 서비스에 활용되고 있으며, 이 중 정부 활용분은 약 1만 장이다. 11월 13일 뉴스1은 정부 직접 확보 예정분 약 3만 5,000장 가운데 약 2만 1,000장을 확보했다고 전했다. 이는 B200 연산량 환산치여서 실물 장수와 같지 않다.", assertionType: "FACT", sourceIds: ["src-t3-delivery", "src-t3-latest"], verified: true },
    { id: "t3-arrival", text: "뉴시스가 국정감사 자료를 인용한 보도에 따르면 2026년 GPU 구매사업 계약 물량 9,704장 중 10월 8일 기준 국내 반입 물량은 2,608장(26.9%)이었다.", assertionType: "FACT", sourceIds: ["src-t3-delivery"], verified: true },
    { id: "t3-model-start", text: "과기정통부는 2025년 8월 4일 독자 AI 파운데이션 모델 정예팀으로 네이버클라우드·업스테이지·SKT·NC AI·LG AI연구원 5곳을 선정했고, 9월 9일 착수식을 열었다.", assertionType: "FACT", sourceIds: ["src-t3-card"], verified: true },
    { id: "t3-model-first", text: "과기정통부는 2026년 1월 15일 1차 단계평가에서 LG AI연구원·업스테이지·SKT가 2차 단계에 진출했다고 밝혔다. 네이버클라우드 모델은 독자성 기준을 충족하지 못한 것으로 판단했다. 2월 20일 추가 공모로 모티프테크놀로지 정예팀을 선정했다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-t3-first", "src-t3-add"], verified: true },
    { id: "t3-model-second", text: "과기정통부는 2026년 8월 18일 2차 단계평가에서 4개 정예팀 가운데 업스테이지·SK텔레콤·LG AI연구원이 다음 단계에 진출했다고 발표했다. 평가는 벤치마크 40점, 전문가 35점, 사용자 평가 25점으로 구성됐다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-t3-second", "src-t3-third"], verified: true },
    { id: "t3-model-third", text: "정부는 3개 팀을 2개로 압축하는 3차 단계평가를 예정대로 진행할 방침이라고 밝혔다. 류제명 과기정통부 2차관은 프런티어 모델에 버금가는 모델로 지원방식을 재편하자는 공감대가 있다고 말했고, 여러 곳에 나누기보다 한 곳에 집중 지원하는 방향이 검토되고 있다. 2026년 12월 13일 현재 3차 평가 결과는 나오지 않았다.", assertionType: "CLAIM", assertedBy: "과학기술정보통신부", sourceIds: ["src-t3-third"], verified: true },
    { id: "t3-talent", text: "최병호 고려대 인공지능연구소 교수는 GPU 공급 확대만으로 풀기 어려운 과제로 미·중 빅테크와의 처우 격차, 연구 과제에 대한 국내 산업계의 이해 부족, 동료 연구자 풀 부족 등을 지적했다.", assertionType: "CLAIM", assertedBy: "최병호 고려대 인공지능연구소 교수", sourceIds: ["src-t3-talent"], verified: true },
    { id: "t3-power", text: "나경원 국민의힘 의원은 GPU 도입과 관련해 전력 확보가 충분한지 비판했다. 경향신문은 전력 총량보다 특정 지역의 전력망 부담과 데이터센터 분산 배치가 핵심 과제라는 전문가 견해를 전했다.", assertionType: "CLAIM", assertedBy: "나경원 국민의힘 의원·전문가(경향신문 보도)", sourceIds: ["src-t3-power"], verified: true },
  ],
  sources: [
    { id: "src-t3-card", title: "세계 3대 AI 강국을 향해 — 달려온 6개월, 도약할 2026년", url: "https://www.korea.kr/multi/visualNewsView.do?newsId=148955740", publisher: "대한민국 정책브리핑(문화체육관광부 국민소통실)", publishedAt: "2025-12-02", type: "official", license: "public" },
    { id: "src-t3-committee", title: "'국가AI전략위원회' 출범…이 대통령 \"AI 기술은 국력이자 경제력\"", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148948859", publisher: "대한민국 정책브리핑", publishedAt: "2025-09-08", type: "official", license: "public" },
    { id: "src-t3-budget", title: "AI 3대 강국 도약을 위한 예산 현황과 향후 과제", url: "https://eiec.kdi.re.kr/policy/domesticView.do?ac=0000202292", publisher: "국회예산정책처(KDI 경제교육·정보센터 수록)", publishedAt: "2026-01-26", type: "legislative", license: "public", quote: "2026년 AI 예산은 전년 본예산 대비 약 3배, 추경예산 대비 약 2배 증액된 9.9조원으로 확정" },
    { id: "src-t3-2027", title: "과기정통부 내년 예산 29조7290억원 확정…전년보다 24.8% 증액", url: "https://byline.network/2026/12/1203-5/", publisher: "바이라인네트워크", publishedAt: "2026-12-03", type: "press", license: "link-only" },
    { id: "src-t3-act", title: "'인공지능기본법' 22일 시행…생성형 AI 결과물 '워터마크' 표시 의무", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148958380", publisher: "대한민국 정책브리핑(과학기술정보통신부)", publishedAt: "2026-01-21", type: "official", license: "public" },
    { id: "src-t3-delivery", title: "젠슨 황 스캔들에 韓 GPU 수급 재조명…'26만장' 깐부 약속 어디까지 왔나", url: "https://mobile.newsis.com/view/NISX20261109_0003860954", publisher: "뉴시스", publishedAt: "2026-11-10", type: "press", license: "quotable", quote: "올해 GPU 구매사업 계약 물량 9704장 가운데 10월 8일 기준 국내에 반입된 물량은 2608장(26.9%)이다." },
    { id: "src-t3-latest", title: "젠슨 황 사임에도 GPU 26만장 공급 예정대로…정부 \"협력 차질 없다\"", url: "https://www.news1.kr/it-science/cc-newmedia/6353777", publisher: "뉴스1", publishedAt: "2026-11-13", type: "press", license: "quotable", quote: "정부가 직접 확보할 예정인 약 3만 5000장 가운데 현재까지 약 2만 1000장을 확보했다." },
    { id: "src-t3-first", title: "독자 AI 파운데이션 모델 프로젝트 1차 단계 평가 결과", url: "https://www.korea.kr/news/policyNewsView.do?newsId=156740468", publisher: "과학기술정보통신부·대한민국 정책브리핑", publishedAt: "2026-01-15", type: "official", license: "public" },
    { id: "src-t3-add", title: "독자AI파운데이션모델 추가 발표", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156745273", publisher: "과학기술정보통신부·대한민국 정책브리핑", publishedAt: "2026-02-20", type: "official", license: "public" },
    { id: "src-t3-second", title: "독자 AI 파운데이션 모델 프로젝트 2차 단계평가 결과 발표", url: "https://eiec.kdi.re.kr/policy/materialView.do?num=285484", publisher: "과학기술정보통신부(KDI 경제교육·정보센터 수록)", publishedAt: "2026-08-18", type: "official", license: "public" },
    { id: "src-t3-third", title: "'독파모' 1차 선발 3개사, 3차까지 나란히… '1개 모델 재편' 변수", url: "https://www.mt.co.kr/tech/2026/08/19/2026081819553363758", publisher: "머니투데이", publishedAt: "2026-08-19", type: "press", license: "link-only" },
    { id: "src-t3-talent", title: "엔비디아 GPU 26만 장, 돌릴 인재도 전력도 부족하다", url: "https://weekly.donga.com/economy/article/all/11/5947717/1", publisher: "주간동아", publishedAt: "2025-11-10", type: "press", license: "quotable" },
    { id: "src-t3-power", title: "‘GPU 26만장’이 불러온 에너지 논쟁···“전력량보다 망이 문제”", url: "https://www.khan.co.kr/article/202511161000011", publisher: "경향신문·주간경향", publishedAt: "2025-11-16", type: "press", license: "quotable" },
  ],
};

export const aiTop3 = achievementSchema.parse(raw);
