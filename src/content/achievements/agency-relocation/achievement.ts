import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 제2차 공공기관 지방이전 (2026-12-23 발표, 12-31 140곳 고시).
 *
 * ★ 아직 한 곳도 옮기지 않았다. 일어난 일은 "계획 확정·발표"와 "140곳 지정 고시"까지다.
 *   174곳을 "옮겼다"고 쓰지 않는다. 첫 이전은 2027년 하반기 예정이다.
 * ★ 한국은행은 174곳에 들어 있지만 12월 31일 고시에는 빠졌다. 한국은행법 제7조(주된 사무소 서울)를
 *   국회가 고쳐야 하고, 정부는 시기와 범위를 한국은행과 협의하겠다고 했다. "세종 이전 확정"이라고 줄이지 않는다.
 * ★ 지역별 기관 수를 더하면 176이다. 부산 14곳에 세종에서 옮겨 가는 2곳이 들어 있어서다(174곳에는 세지 않는다).
 * ★ 인구 7만 5천 명·일자리 5만 개는 정부 추산이다. 1차 이전의 한계(국토연구원)를 함께 적는다.
 * ★ 협의 여부·독립성·종전 부지의 자세한 대조는 정책 팩트 `policy:agency-relocation-2026`에 있다.
 * ★ 2027-01-01 처음 작성. claim마다 인용한 정책브리핑·기사 본문과 대조했다. 12월 31일 고시는
 *   관보 원문 대신 보도자료를 그대로 옮긴 매체와 기사로 확인했다.
 */
const raw: AchievementInput = {
  id: "agency-relocation",
  slug: "agency-relocation",
  title: "2차 공공기관 지방이전",
  subtitle: "한국은행 등 수도권 공공기관 174곳의 지방 이전 계획을 확정했다",
  kicker: "지역·인프라 · 균형성장",
  categories: ["region", "institution"],
  summary:
    "정부가 2026년 12월 23일 한국은행을 비롯한 수도권 공공기관 174곳을 지방으로 옮기는 계획을 발표했다. 2005년 1차 계획 이후 21년 만이다. " +
    "12월 31일 법을 고치지 않아도 되는 140곳을 이전 대상으로 고시했고, 실제 이전은 2027년 하반기에 시작할 예정이다. " +
    "한국은행 등 34곳은 법령을 먼저 고쳐야 한다. 한국은행의 이전 시기와 범위는 정해지지 않았고, 한국은행과 노조는 반대하고 있다.",
  type: "event",
  publishStatus: "published",
  featured: true,
  lifeQuestion: "한국은행도 지방으로 가나요? 어느 기관이 어디로 옮기나요?",
  sourceNote:
    "2027년 1월 1일 기준입니다. 계획을 확정하고 140곳을 고시한 단계이며, 아직 옮긴 기관은 없습니다. " +
    "인구 분산과 일자리 효과는 정부의 추산입니다. 12월 23일 계획은 정책브리핑의 발표문과 질의응답으로, 31일 고시는 보도자료를 옮긴 매체와 기사로 확인했습니다. 관보 원문과는 아직 대조하지 않았습니다.",
  headlineKeyNumberId: "ar-n-174",
  keyNumbers: [
    { id: "ar-n-174", label: "이전 대상", value: "174", unit: "곳", caption: "수도권 공공기관 340곳 검토 · 2026.12.23 발표", claimId: "ar-plan" },
    { id: "ar-n-140", label: "이전 대상 고시", value: "140", unit: "곳", caption: "2026.12.31 · 나머지 34곳은 법령 개정 뒤", claimId: "ar-gazette" },
    { id: "ar-n-criteria", label: "수도권 잔류 기준", value: "13 → 6", unit: "개", caption: "1차 이전 때보다 줄였다", claimId: "ar-criteria" },
    { id: "ar-n-staff", label: "이전 기관 종사자", value: "3.5", unit: "만 명", prefix: "약", caption: "정부 전망 · 실제 인원은 기관별 계획에서 확정", claimId: "ar-effect" },
    { id: "ar-n-budget", label: "2027년 선도 이전 예산", value: "1,647", unit: "억 원", caption: "전체 이전 비용은 아직 발표되지 않았다", claimId: "ar-lead" },
  ],
  timeline: [
    { id: "ar-t-first", date: "2005", datePrecision: "year", title: "1차 공공기관 지방이전 계획", summary: "노무현 정부가 발표했다. 2차 계획까지 21년이 걸렸다.", claimIds: ["ar-plan"] },
    { id: "ar-t-principle", date: "2026-09-03", datePrecision: "day", title: "2차 이전 원칙 발표", summary: "수도권 잔류 최소화, 기존 혁신도시 중심 배치.", claimIds: ["ar-principle"] },
    { id: "ar-t-governor", date: "2026-12-16", datePrecision: "day", title: "한국은행 총재, 본점 이전 반대", summary: "중앙은행 신뢰와 대외신인도 훼손을 우려했다.", claimIds: ["ar-bok-oppose"] },
    { id: "ar-t-plan", date: "2026-12-23", datePrecision: "day", title: "174곳 이전 계획 발표", summary: "세종 27곳 등 13개 시·도. 한국은행의 시기와 범위는 협의하기로 했다.", claimIds: ["ar-plan", "ar-regions", "ar-bok-plan"] },
    { id: "ar-t-bills", date: "2026-12-24", datePrecision: "day", title: "한국은행법, 여야가 반대 방향 개정안", summary: "민주당은 세종 이전안(23일), 국민의힘은 이전 방지안(24일)을 냈다.", claimIds: ["ar-bills"] },
    { id: "ar-t-cabinet", date: "2026-12-29", datePrecision: "day", title: "대통령, 2027년 핵심 국정과제로 지목", summary: "국무회의에서 지방 이전에 정부 역량을 모으라고 했다.", claimIds: ["ar-president"] },
    { id: "ar-t-gazette", date: "2026-12-31", datePrecision: "day", title: "140곳 이전 대상 고시", summary: "법령 개정이 필요한 34곳은 뒤로 미뤘다.", claimIds: ["ar-gazette", "ar-pending34"] },
    { id: "ar-t-rally", date: "2026-12-31", datePrecision: "day", title: "6개 기관 노조, 광화문 반대 집회", summary: "계획 철회와 노조가 참여하는 협의기구를 요구했다.", claimIds: ["ar-union"] },
    { id: "ar-t-support", date: "2027-03", datePrecision: "month", title: "정주여건 개선방안 마련(예정)", summary: "이전기관·종사자 지원방안도 함께 낼 계획이다.", claimIds: ["ar-next"] },
    { id: "ar-t-move", date: "2027-07", datePrecision: "month", title: "하반기 이전 착수(예정)", summary: "새 청사를 짓기 전에 건물을 빌려 먼저 옮기는 방식이다.", claimIds: ["ar-lead"] },
  ],
  eli5: {
    intro: "어떤 기관이 어디로 가는지, 지금 어디까지 왔는지 봐요.",
    scenes: [
      {
        id: "ar-e-pick", title: "340곳을 살펴 174곳을 골랐어요",
        say: "수도권에 있는 공공기관 340곳을 하나씩 살폈어요. 174곳은 옮기고, 108곳은 남고, 58곳은 법에서 정한 이전 대상이 아니었어요.",
        art: "ar-pick", fact: { value: "174곳", tone: "ice" }, claimIds: ["ar-plan"],
      },
      {
        id: "ar-e-where", title: "비슷한 일을 하는 곳끼리 모아요",
        say: "과학 기관은 대전, 바다 기관은 부산, 큰돈을 굴리는 공제회는 국민연금이 있는 전북으로 가요. 가장 많이 가는 곳은 세종이에요.",
        art: "ar-where", claimIds: ["ar-regions", "ar-cluster"],
      },
      {
        id: "ar-e-gazette", title: "140곳은 정식으로 지정됐어요",
        say: "12월 31일 140곳이 정식 이전 대상이 됐어요. 나머지 34곳은 법이나 시행령을 먼저 고쳐야 해요.",
        art: "ar-gazette", fact: { value: "140곳", tone: "warm" }, claimIds: ["ar-gazette", "ar-pending34"],
      },
      {
        id: "ar-e-bok", title: "한국은행은 국회를 거쳐야 해요",
        say: "지금 법에는 한국은행 본점을 서울에 둔다고 적혀 있어요. 국회가 이 법을 바꿔야 세종으로 갈 수 있고, 언제 얼마나 옮길지도 아직 안 정해졌어요.",
        art: "ar-bok", claimIds: ["ar-bok-plan", "ar-bok-law"],
      },
    ],
    caveat: {
      text: "아직 이사한 기관은 한 곳도 없어요. 일자리 5만 개는 정부의 예상이에요. 한국은행과 여러 기관의 노조는 반대하고 있어요.",
      claimIds: ["ar-lead", "ar-effect", "ar-bok-oppose", "ar-union"],
    },
  },
  scenes: [{
    id: "ar-explainer", kind: "explainer", heading: "어디까지 왔나", lede: "확정된 것과 남은 것, 가는 곳, 한국은행의 남은 절차를 차례로 봅니다.",
    claimIds: ["ar-principle", "ar-plan", "ar-gazette", "ar-lead", "ar-regions", "ar-bok-plan", "ar-bok-law", "ar-bills", "ar-pending34"],
    explainer: {
      chapters: [
        {
          id: "ar-ch-progress", question: "지금 어디까지 왔나요?", heading: "계획과 고시는 끝났고, 이전은 아직이다",
          steps: [
            { id: "ar-step-principle", label: "9월 3일", caption: "국토교통부가 수도권 잔류를 최소화하고 기존 혁신도시에 모으는 원칙을 발표했다." },
            { id: "ar-step-plan", label: "12월 23일", caption: "340곳을 검토해 174곳을 옮기는 계획을 발표했다." },
            { id: "ar-step-gazette", label: "12월 31일", caption: "법령을 고치지 않아도 되는 140곳과 이전 지역을 관보에 고시했다." },
            { id: "ar-step-asof", label: "기준일", caption: "2027년 1월 1일 현재 2차 계획에 따라 옮긴 기관은 없다." },
            { id: "ar-step-move", label: "2027년 하반기", caption: "건물을 빌려 먼저 옮기는 방식으로 이전을 시작할 예정이다." },
          ],
          visual: { kind: "timeline-gate", start: "2026-09-01", end: "2027-12-31", spanLabel: "원칙 발표부터", futureLabel: "앞으로의 계획",
            marks: [
              { id: "ar-mark-principle", date: "2026-09-03", displayDate: "26.9.3", label: "원칙", status: "done" },
              { id: "ar-mark-plan", date: "2026-12-23", displayDate: "12.23", label: "174곳 발표", status: "done" },
              { id: "ar-mark-gazette", date: "2026-12-31", displayDate: "12.31", label: "140곳 고시", status: "done" },
              { id: "ar-mark-asof", date: "2027-01-01", displayDate: "27.1.1", label: "기준일", status: "asof" },
              { id: "ar-mark-move", date: "2027-07-01", displayDate: "27년 하반기", label: "이전 시작", status: "planned" },
            ] },
          takeaway: "대상이 정해진 것이지, 옮긴 것이 아니다.", claimId: "ar-gazette",
        },
        {
          id: "ar-ch-where", question: "어디로 가장 많이 가나요?", heading: "세종 27곳, 대전 19곳, 강원 18곳",
          steps: [
            { id: "ar-step-sejong", label: "세종", caption: "한국은행·예금보험공사 등 27곳으로 가장 많다. 이 가운데 21곳이 먼저 고시됐다." },
            { id: "ar-step-others", label: "다른 지역", caption: "정부는 지역별 수를 똑같이 나누지 않고 기능이 비슷한 기관을 모았다고 설명했다. 그래서 제주는 1곳이다." },
          ],
          visual: {
            kind: "rank-bars", unit: "곳", periodLabel: "2차 이전 배치 기관 수(상위 8곳)",
            bars: [
              { id: "ar-bar-sejong", label: "세종", value: 27, focus: true },
              { id: "ar-bar-daejeon", label: "대전", value: 19 },
              { id: "ar-bar-gangwon", label: "강원", value: 18 },
              { id: "ar-bar-chungbuk", label: "충북", value: 16 },
              { id: "ar-bar-jngj", label: "전남광주", value: 16 },
              { id: "ar-bar-jeonbuk", label: "전북", value: 15 },
              { id: "ar-bar-busan", label: "부산", value: 14 },
              { id: "ar-bar-chungnam", label: "충남", value: 12 },
            ],
            note: "경북·울산도 12곳이고 대구 8곳, 경남 6곳, 제주 1곳입니다. 부산 14곳에는 세종에서 옮기는 2곳이 들어 있어 모두 더하면 176곳입니다.",
          },
          takeaway: "가장 많은 기관이 세종으로 간다.", claimId: "ar-regions",
        },
        {
          id: "ar-ch-bok", question: "한국은행은 무엇이 남았나요?", heading: "국회가 법을 고쳐야 한다",
          steps: [
            { id: "ar-step-bok-plan", label: "대상 포함", caption: "정부가 12월 23일 계획에서 한국은행을 세종 이전 대상에 넣었다." },
            { id: "ar-step-bok-bill", label: "개정안 발의", caption: "민주당은 주된 사무소를 세종으로 바꾸는 안을, 국민의힘은 이전을 막는 안을 냈다." },
            { id: "ar-step-bok-talk", label: "협의", caption: "정부는 이전 시기와 범위를 한국은행과 협의하겠다고 했다. 한국은행은 반대한다." },
            { id: "ar-step-bok-law", label: "법 개정", caption: "한국은행법 제7조를 국회가 고쳐야 한다." },
            { id: "ar-step-bok-gazette", label: "고시", caption: "법이 바뀐 뒤에 이전공공기관으로 고시할 계획이다." },
          ],
          visual: { kind: "stage-gates", asOfLabel: "2027.1.1 기준", pendingLabel: "남은 절차",
            stages: [
              { id: "ar-gate-plan", label: "이전 대상 포함", note: "26.12.23", status: "done" },
              { id: "ar-gate-bill", label: "개정안 발의", note: "찬반 두 갈래", status: "done" },
              { id: "ar-gate-talk", label: "시기·범위 협의", status: "pending" },
              { id: "ar-gate-law", label: "한은법 개정", note: "국회", status: "pending" },
              { id: "ar-gate-gazette", label: "이전 고시", status: "pending" },
            ] },
          takeaway: "세종으로 보내겠다는 계획은 나왔지만, 옮길 법적 근거는 아직 없다.", claimId: "ar-bok-law",
        },
      ],
    },
  }],
  graph: {
    note: "개인 대신 기관과 단체를 표시했습니다.",
    entities: [
      { id: "ar-gov", name: "정부", kind: "government", description: "국토교통부·지방시대위원회", isFocus: true },
      { id: "ar-agencies", name: "이전 대상 174곳", kind: "group", description: "수도권 공공기관" },
      { id: "ar-bok", name: "한국은행", kind: "group", description: "세종 이전 대상 · 법 개정 필요" },
      { id: "ar-assembly", name: "국회", kind: "government", description: "한국은행법 등 개정 권한" },
      { id: "ar-unions", name: "이전 대상 기관 노조", kind: "group", description: "한국은행·예금보험공사 등" },
    ],
    relations: [
      { id: "ar-r-gazette", fromId: "ar-gov", toId: "ar-agencies", label: "140곳 이전 대상 고시", startDate: "2026-12-31", startPrecision: "day", assertionType: "FACT", claimIds: ["ar-gazette"] },
      { id: "ar-r-bok", fromId: "ar-gov", toId: "ar-bok", label: "세종 이전 대상 포함, 시기·범위는 협의", startDate: "2026-12-23", startPrecision: "day", assertionType: "FACT", claimIds: ["ar-bok-plan"] },
      { id: "ar-r-law", fromId: "ar-assembly", toId: "ar-bok", label: "소재지를 바꾸려면 법 개정 필요", startDate: "2026-12-23", startPrecision: "day", assertionType: "FACT", claimIds: ["ar-bok-law", "ar-bills"] },
      { id: "ar-r-union", fromId: "ar-unions", toId: "ar-gov", label: "계획 철회·협의기구 구성 요구", startDate: "2026-12-31", startPrecision: "day", assertionType: "CLAIM", assertedBy: "6개 기관 노조", claimIds: ["ar-union"] },
    ],
  },
  counterpoints: [
    {
      id: "ar-cp-bok",
      question: "한국은행이 세종으로 가는 것이 확정됐나요?",
      response: "정부 계획에는 들어갔지만 실행이 확정된 것은 아니다. 한국은행법 제7조가 주된 사무소를 서울에 두도록 해 국회가 법을 고쳐야 한다. 정부는 이전 시기와 범위를 한국은행과 협의하겠다고 했고, 대통령은 12월 26일 납득할 반대 이유가 있으면 재검토할 수도 있다고 적었다.",
      claimIds: ["ar-bok-plan", "ar-bok-law", "ar-review"],
    },
    {
      id: "ar-cp-independence",
      question: "중앙은행의 독립성을 해치지 않나요?",
      response: "의견이 갈린다. 한국은행 총재는 본점 이전이 중앙은행 제도에 대한 신뢰와 대외신인도를 떨어뜨릴 수 있다고 했다. 정부는 독립성은 소재지가 아니라 법률과 제도로 보장된다는 입장이다.",
      claimIds: ["ar-bok-oppose", "ar-independence-gov"],
    },
    {
      id: "ar-cp-consult",
      question: "당사자와 충분히 협의했나요?",
      response: "노조는 기준도 원칙도 협의도 없는 일방적 이전이라며 선정 근거와 심의 자료 공개를 요구했다. 국토교통부 장관은 2025년 10월부터 전수조사를 했고 노정 협의를 14번 거쳤으며, 한국은행도 의견 자료를 냈다고 했다. 한국은행 관계자는 그때 이전이 부적절하다고 답했을 뿐 이전 가능성은 듣지 못했다고 했다.",
      claimIds: ["ar-union", "ar-process", "ar-consult"],
    },
    {
      id: "ar-cp-first",
      question: "1차 이전은 효과가 있었나요?",
      response: "성과와 한계가 함께 있다. 국토연구원은 수도권 집중 완화와 지역인재 채용에서 성과를 냈다고 평가했다. 반면 직원의 30.2%는 이주하지 않았고, 혁신도시 상가 공실률은 전국 평균을 크게 웃돌았다. 2022년과 2024년에는 혁신도시 인구가 줄었다.",
      claimIds: ["ar-first-gain", "ar-first-limit", "ar-first-pop"],
    },
    {
      id: "ar-cp-cost",
      question: "비용은 얼마나 드나요?",
      response: "전체 비용은 아직 발표되지 않았다. 국토교통부 장관은 1차 때 약 24조 원이 들었고, 이번에는 기존 혁신도시로 옮기므로 그보다 적을 것으로 본다고 했다. 2027년 예산에는 먼저 옮기는 사업비 1,647억 원이 들어 있다.",
      claimIds: ["ar-cost", "ar-lead"],
    },
    {
      id: "ar-cp-opinion",
      question: "국민은 찬성하나요?",
      response: "한국은행 본점만 놓고 물은 조사에서는 반대가 더 많았다. 한국사회여론연구소의 12월 21~22일 조사에서 찬성 39%, 반대 48.3%였다. 공공기관 이전 전체에 대한 찬반을 물은 결과가 아니다.",
      claimIds: ["ar-poll"],
    },
  ],
  claims: [
    {
      id: "ar-principle",
      text: "국토교통부는 2026년 9월 3일 2차 공공기관 지방이전 원칙과 추진방향을 발표했다. 수도권 잔류를 최소화하고 기존 혁신도시를 중심으로 배치하는 것이 원칙이다.",
      assertionType: "FACT", sourceIds: ["src-rel-asiae-0903"], verified: true,
    },
    {
      id: "ar-plan",
      text: "정부는 2026년 12월 23일 수도권 공공기관 340곳을 검토해 174곳을 지방으로 옮기는 제2차 공공기관 지방이전 계획을 발표했다. 108곳은 수도권에 남고 58곳은 법령상 이전 대상이 아니어서 빠졌다. 계획은 전날 지방시대위원회 심의·의결을 거쳤으며, 2005년 1차 계획 발표 이후 21년 만이다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-khan-weekly", "src-rel-insight", "src-rel-ksw-1223"], verified: true,
    },
    {
      id: "ar-criteria",
      text: "정부는 수도권에 남길 기관을 정하는 기준을 1차 이전 때의 13개에서 6개로 줄였다. 산업은행·수출입은행·기업은행과 금융감독원은 금융시장과 직접 연계해야 한다는 이유로 서울에 남는다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-khan-weekly", "src-rel-ksw-1223"], verified: true,
    },
    {
      id: "ar-regions",
      text: "지역별 배치는 세종 27곳, 대전 19곳, 강원 18곳, 충북·전남광주 각 16곳, 전북 15곳, 부산 14곳, 충남·경북·울산 각 12곳, 대구 8곳, 경남 6곳, 제주 1곳이다. 부산 14곳에는 세종에서 옮기는 2곳이 들어 있고, 이 2곳은 174곳에 세지 않는다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-insight", "src-rel-asiae-1223"], verified: true,
    },
    {
      id: "ar-cluster",
      text: "정부는 지역별 기관 수를 맞추는 대신 기능이 비슷한 기관을 한곳에 모았다고 설명했다. 한국과학기술연구원 등 과학기술 기관은 대전, 해양환경공단 등 해양 기관은 부산, 한국투자공사와 9개 공제회는 국민연금공단이 있는 전북에 배치했다. 농협중앙회는 전북, 한국마사회는 경북으로 간다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-khan-weekly", "src-rel-insight"], verified: true,
    },
    {
      id: "ar-effect",
      text: "정부는 종사자 약 3만 5천 명이 옮기고, 가족과 연관 산업까지 더하면 약 7만 5천 명의 인구 분산 효과가 있을 것으로 추산했다. 10년간 지방에 일자리 약 5만 개가 공급되고 이 가운데 30% 이상을 지역인재로 채용한다는 계획이다.",
      assertionType: "CLAIM", assertedBy: "정부(제2차 공공기관 지방이전 계획)", sourceIds: ["src-rel-korea-1223", "src-rel-insight", "src-rel-khan-weekly"], verified: true,
    },
    {
      id: "ar-gazette",
      text: "국토교통부는 2026년 12월 31일 174곳 가운데 법령을 고치지 않아도 되는 140곳과 이전 지역을 관보에 고시했다. 세종 21곳, 강원 18곳, 대전 16곳 순이다. 각 부처는 기획조정실장을 단장으로 하는 이전 TF를 꾸려 기관별 이전계획을 세운다.",
      assertionType: "FACT", sourceIds: ["src-rel-ksw-1231", "src-rel-herald-1231"], verified: true,
    },
    {
      id: "ar-pending34",
      text: "나머지 34곳은 법령을 고친 뒤 차례로 고시할 계획이다. 농협·수협·새마을금고중앙회는 균형성장 특별법과 개별 법률을 모두, 한국은행과 예금보험공사는 개별 법률의 소재지 규정을 고쳐야 한다. 19곳은 특별법 시행령을 고치면 된다.",
      assertionType: "FACT", sourceIds: ["src-rel-herald-1231", "src-rel-ksw-1231"], verified: true,
    },
    {
      id: "ar-lead",
      text: "정부는 2027년 하반기부터 이전을 시작할 예정이며, 새 청사를 짓기 전에 건물을 빌려 옮기는 방식을 먼저 쓰기로 했다. 2027년 예산에는 공공기관 선도 이전 사업비 1,647억 원이 반영됐다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-insight", "src-rel-dailybrief"], verified: true,
    },
    {
      id: "ar-next",
      text: "국토교통부는 이전기관·종사자 지원방안과 혁신도시 정주여건 개선방안을 2027년 3월까지 마련하겠다고 밝혔다.",
      assertionType: "FACT", sourceIds: ["src-rel-ksw-1231", "src-rel-herald-1231"], verified: true,
    },
    {
      id: "ar-bok-plan",
      text: "정부는 한국은행을 세종 이전 대상에 넣되 \"중앙은행의 상징성과 독자성을 감안하여 행정수도 완성과 연계하되, 그 추이를 보아가면서 추진할 계획\"이라고 밝혔다. 이전 시기와 범위, 한국은행법 개정은 한국은행과 협의해 정하기로 했다.",
      assertionType: "FACT", sourceIds: ["src-rel-korea-1223", "src-rel-khan-weekly", "src-rel-asiae-1223"], verified: true,
    },
    {
      id: "ar-bok-law",
      text: "현행 한국은행법 제7조는 한국은행의 주된 사무소를 서울특별시에 두도록 정하고 있다. 본점을 세종으로 옮기려면 국회가 이 조항을 고쳐야 한다.",
      assertionType: "FACT", sourceIds: ["src-rel-khan-weekly", "src-rel-cctoday"], verified: true,
    },
    {
      id: "ar-bills",
      text: "더불어민주당 강준현 의원 등은 12월 23일 한국은행의 주된 사무소를 세종으로 바꾸는 한국은행법 개정안을 냈다. 국민의힘 의원 14명은 24일 한국은행을 지방이전 대상에서 빼고 이전을 강제할 수 없게 하는 개정안을 냈다.",
      assertionType: "FACT", sourceIds: ["src-rel-cctoday"], verified: true,
    },
    {
      id: "ar-bok-oppose",
      text: "신현송 한국은행 총재는 12월 16일 임직원에게 보낸 글에서 \"한은은 행정기관이 아니다\"라며 본점 이전이 중앙은행 제도에 대한 신뢰와 대외신인도를 떨어뜨릴 수 있다고 우려했다.",
      assertionType: "CLAIM", assertedBy: "신현송 한국은행 총재", sourceIds: ["src-rel-polinews"], verified: true,
    },
    {
      id: "ar-independence-gov",
      text: "정부는 중앙은행의 독립성은 소재지가 아니라 법률과 제도로 보장된다는 입장이다. 국토교통부 장관은 재정경제부·금융위원회와 정책 연관성이 있는 한국은행은 세종에, 금융시장과 직접 이어진 국책은행은 서울에 두기로 했다고 설명했다.",
      assertionType: "CLAIM", assertedBy: "정부·국토교통부 장관", sourceIds: ["src-rel-brief-1223", "src-rel-herald-1227", "src-rel-newsis-1223"], verified: true,
    },
    {
      id: "ar-consult",
      text: "국토교통부 장관은 2025년부터 전 공공기관을 전수조사했고 그때 한국은행도 의견 자료를 냈다고 말했다. 한국은행 관계자는 당시 의견 조회에 지방 이전이 부적절하다고 답했으며 이전 가능성은 전혀 듣지 못했다고 했다.",
      assertionType: "CLAIM", assertedBy: "국토교통부 장관·한국은행 관계자", sourceIds: ["src-rel-brief-1223", "src-rel-newsis-1223", "src-rel-slownews"], verified: true,
    },
    {
      id: "ar-process",
      text: "국토교통부 장관은 2025년 10월 대상 기관 전수조사를 시작했고, 지방시대위원회 논의와 국토교통부 주관 노정 협의를 각각 14번 거쳤다고 설명했다.",
      assertionType: "CLAIM", assertedBy: "국토교통부 장관", sourceIds: ["src-rel-brief-1223"], verified: true,
    },
    {
      id: "ar-review",
      text: "이재명 대통령은 12월 26일 X에서 국민의힘이 한국은행 춘천 이전을 공약한 적이 있다며, 세종 이전이 안 되는 이유를 납득할 수 있게 설명하면 \"이전을 재검토할 수도 있다\"고 적었다.",
      assertionType: "FACT", sourceIds: ["src-rel-herald-1226"], verified: true,
    },
    {
      id: "ar-president",
      text: "이재명 대통령은 12월 29일 국무회의에서 국토균형발전을 2027년에 가장 역점을 둘 핵심 국정과제 중 하나로 꼽고, 행정기관·공공기관 지방 이전 등에 정부 역량을 총집중하라고 했다. 합리적인 의견과 우려는 경청해 반영하되 \"과도한 조직 이기주의\"와 억지 주장에는 흔들려서는 안 된다고 말했다.",
      assertionType: "FACT", sourceIds: ["src-rel-fn-1229", "src-rel-asiae-1229"], verified: true,
    },
    {
      id: "ar-union",
      text: "한국은행·예금보험공사·SGI서울보증·한국투자공사·한국교직원공제회·코트라 노조는 12월 31일 광화문에서 반대 집회를 열었다. \"기준도 원칙도 협의도 없는\" 이전이라며 계획 철회, 선정 근거와 비용 공개, 노조가 참여하는 협의기구 구성을 요구했다. 주최 측은 1만여 명이 모였다고 추산했다.",
      assertionType: "CLAIM", assertedBy: "한국은행 등 6개 기관 노조", sourceIds: ["src-rel-nocut"], verified: true,
    },
    {
      id: "ar-cost",
      text: "국토교통부 장관은 1차 이전에 약 24조 원이 들었고 그중 국비가 약 6조 원이었다고 했다. 이번에는 기존 혁신도시로 옮기는 것이 원칙이라 그보다 적을 것으로 보지만, 정확한 추계는 따로 발표하겠다고 밝혔다.",
      assertionType: "CLAIM", assertedBy: "국토교통부 장관", sourceIds: ["src-rel-brief-1223", "src-rel-newsis-1223"], verified: true,
    },
    {
      id: "ar-first-gain",
      text: "국토연구원은 1차 이전이 수도권 집중 완화와 지역인재 채용에서 성과를 냈다고 평가했다. 공공기관의 수도권 집중도는 2012년 77.8%에서 2024년 46%로 낮아졌고, 이전기관의 지역인재 채용률은 41.5%로 목표치 30%를 넘었다.",
      assertionType: "INTERPRETATION", sourceIds: ["src-rel-khan-krihs"], verified: true,
    },
    {
      id: "ar-first-limit",
      text: "같은 보고서에 따르면 2024년 말 1차 이전기관 직원 가운데 가족과 함께 이주한 사람은 58.9%였고 30.2%는 이주하지 않았다. 혁신도시 상가 공실률은 38.3%로 전국 평균 10.1%를 크게 웃돌았다. 국토연구원은 교통·의료 인프라를 먼저 늘리고 핵심기업을 함께 유치해야 한다고 했다.",
      assertionType: "FACT", sourceIds: ["src-rel-khan-krihs"], verified: true,
    },
    {
      id: "ar-first-pop",
      text: "혁신도시 인구 증가율은 2016년 7.5%에서 2021년 0.3%로 낮아졌고 2022년(-0.1%)과 2024년(-1.1%)에는 인구가 줄었다. 혁신도시지구로 들어온 인구의 69.8%는 같은 시·도에서 왔고 수도권에서 온 인구는 15% 수준이었다.",
      assertionType: "FACT", sourceIds: ["src-rel-daejon"], verified: true,
    },
    {
      id: "ar-poll",
      text: "한국사회여론연구소가 2026년 12월 21~22일 전국 성인 1,011명에게 물은 조사에서 한국은행 본점의 지방 이전에 찬성은 39%, 반대는 48.3%, 잘 모르겠다는 12.7%였다.",
      assertionType: "FACT", sourceIds: ["src-rel-slownews"], verified: true,
    },
  ],
  sources: [
    { id: "src-rel-korea-1223", title: "공공기관 174곳 지방이전…내년 하반기부터 혁신도시·세종으로", publisher: "대한민국 정책브리핑", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148978617", publishedAt: "2026-12-23", type: "official", license: "public" },
    { id: "src-rel-brief-1223", title: "제2차 공공기관 지방이전 계획 발표(합동브리핑 전문·질의응답)", publisher: "대한민국 정책브리핑 · 관계부처 합동", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156795115", publishedAt: "2026-12-23", type: "official", license: "public" },
    { id: "src-rel-ksw-1231", title: "[참고] 제2차 공공기관 지방 이전, 이전공공기관 지정 고시(국토교통부 보도자료 전재)", publisher: "한국사회복지저널", url: "https://www.ksw-news.com/news/articleView.html?idxno=3083352", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-rel-herald-1231", title: "마사회·코트라 등 140개 공공기관 이전대상 고시", publisher: "헤럴드경제", url: "https://biz.heraldcorp.com/article/10984877", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-rel-ksw-1223", title: "공공기관 174곳 지방이전…한은 세종, 산은 서울 잔류", publisher: "한국사회복지저널", url: "https://www.ksw-news.com/news/articleView.html?idxno=3080224", publishedAt: "2026-12-24", type: "press", license: "link-only" },
    { id: "src-rel-khan-weekly", title: "한국은행은 세종으로, 산업은행은 서울에…공공기관 174곳 지방 이전", publisher: "주간경향", url: "https://weekly.khan.co.kr/article/202612231028001", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-insight", title: "'공공기관 174곳' 이전 확정에 3만5천명 지방 이동 전망... 지원금 최대 2510만원", publisher: "인사이트", url: "https://www.insight.co.kr/news/587270", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-asiae-1223", title: "한은 세종, 농협 전북…공공기관 174곳 지방이전", publisher: "아시아경제", url: "https://view.asiae.co.kr/article/2026122310225347530", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-dailybrief", title: "[이재명과 부동산] 뚜껑 열린 174개 공공기관 지방이전 계획 [전문]", publisher: "데일리브리프", url: "https://www.dailybrief.co.kr/news/articleView.html?idxno=7663", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-newsis-1223", title: "국토장관 \"이전 기관 부지, 택지 활용…수도권 주택난 해결\"[일문일답]", publisher: "뉴시스(네이트 전재)", url: "https://news.nate.com/view/20261223n16656", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-polinews", title: "[이슈] 한은 세종 이전 소식에 '발칵'…노조 \"정부와 전면전\" 민주당 \"스스로 실천하라\"", publisher: "폴리뉴스", url: "https://www.polinews.co.kr/news/articleView.html?idxno=751532", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-slownews", title: "세종 가는 한국은행… 노조는 \"이재명 경제 독재와 전쟁할 것.\"", publisher: "슬로우뉴스", url: "https://slownews.kr/171640", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-khan-krihs", title: "\"교통·의료 등 인프라 우선 확충…핵심기업 유치도 뒤따라야\"", publisher: "경향신문", url: "https://www.khan.co.kr/article/202612232053005/", publishedAt: "2026-12-23", type: "press", license: "link-only" },
    { id: "src-rel-daejon", title: "공공기관 분산 이뤘지만 인구 증가세 주춤…혁신도시의 명암 [공공기관 이전 성공 방정식①]", publisher: "대전일보", url: "https://www.daejonilbo.com/news/articleView.html?idxno=2323657", publishedAt: "2026-12-28", type: "press", license: "link-only" },
    { id: "src-rel-cctoday", title: "한국은행 세종 이전법에 '맞불' 여야 입법전쟁 본격화", publisher: "충청투데이", url: "https://www.cctoday.co.kr/news/articleView.html?idxno=2242883", publishedAt: "2026-12-28", type: "press", license: "link-only" },
    { id: "src-rel-herald-1226", title: "李 \"한은, 춘천 이전 공약했던 국힘…세종 반대 이유 제시하라\"", publisher: "헤럴드경제(네이트 전재)", url: "https://news.nate.com/view/20261226n05558", publishedAt: "2026-12-26", type: "press", license: "link-only" },
    { id: "src-rel-herald-1227", title: "이 대통령, '세종 이전 반대' 한국은행에 \"지방 이전 모범 보여달라\"", publisher: "헤럴드경제(네이트 전재)", url: "https://m.news.nate.com/view/20261227n13949", publishedAt: "2026-12-27", type: "press", license: "link-only" },
    { id: "src-rel-fn-1229", title: "李대통령 \"공공기관 이전, 과도한 조직 이기주의에 흔들려선 안 돼\"", publisher: "파이낸셜뉴스", url: "https://www.fnnews.com/news/202612291014115750", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-rel-asiae-1229", title: "李대통령 \"공공기관 지방 이전 '시대적 과업'…억지 주장에 흔들림 없어야\"", publisher: "아시아경제(네이트 전재)", url: "https://news.nate.com/view/20261229n11084", publishedAt: "2026-12-29", type: "press", license: "link-only" },
    { id: "src-rel-nocut", title: "눈보라에도 노조 '1만명' 광화문 집결…지방이전 즉각 철회 촉구", publisher: "노컷뉴스", url: "https://nocutnews.co.kr/news/6629621", publishedAt: "2026-12-31", type: "press", license: "link-only" },
    { id: "src-rel-asiae-0903", title: "수도권 잔류 최소화·내년 선도기관 이전…정부, 공공기관 이전 원칙 확정", publisher: "아시아경제", url: "https://view.asiae.co.kr/article/2026090311305221962", publishedAt: "2026-09-03", type: "press", license: "link-only" },
  ],
};

export const agencyRelocation = achievementSchema.parse(raw);
