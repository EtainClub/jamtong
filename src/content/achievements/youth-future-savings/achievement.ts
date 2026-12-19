import { achievementSchema, type AchievementInput } from "@/content/schema";

const raw: AchievementInput = {
  id: "youth-future-savings",
  slug: "youth-future-savings",
  title: "청년미래적금",
  subtitle: "3년간 내 저축에 정부가 보태는 적금, 2027년 지원 확대",
  kicker: "민생·청년 금융",
  categories: ["welfare", "economy"],
  summary: "청년미래적금은 매달 최대 50만 원을 자유롭게 넣는 3년 만기 비과세 적금이다. 2026년 2차 모집에서 41만 4,110명이 계좌를 열었다. 2027년 예산에 일반형(6%) 개인·가구소득 요건 폐지와 우대형 기여율 인상(12% → 15%, 지방 중소기업 우대 대상은 25%)이 반영됐다. 금융위는 제도 정비를 거쳐 2027년 1분기에 3차 모집과 기존 가입자 대상 기여금 인상분 지급을 진행할 예정이다.",
  type: "policy",
  publishStatus: "published",
  featured: true,
  lifeQuestion: "청년미래적금은 누가 가입하고, 얼마나 지원받나요?",
  sourceNote: "2026년 12월 19일 기준입니다. 금융위원회의 12월 3일 예산·모집 결과 발표와 국회예산정책처 자료를 반영했습니다. 2027년 예산은 확정됐으며 3차 모집일과 세부 자격은 후속 공고에서 확인해야 합니다. 히어로는 AI로 생성한 설명용 삽화입니다.",
  headlineKeyNumberId: "ys-term",
  keyNumbers: [
    { id: "ys-term", label: "만기", value: "3", unit: "년", claimId: "ys-product" },
    { id: "ys-monthly", label: "월 납입 한도", prefix: "최대", value: "50", unit: "만 원", claimId: "ys-product" },
    { id: "ys-match", label: "정부 기여금 비율", value: "6·12", unit: "%", caption: "2026년 일반형·우대형 · 비과세만 적용되는 가입자도 있음", claimId: "ys-product" },
    { id: "ys-match-next", label: "2027년 우대형 기여율", value: "15·25", unit: "%", caption: "확정 예산 기준 · 25%는 지방 중소기업 우대 대상 · 시행 예정", claimId: "ys-expansion" },
    { id: "ys-first-open", label: "1차 신규 가입", value: "138.5", unit: "만 명", caption: "국회예산정책처 집계 · 8월 가입 유지 136.9만 명", claimId: "ys-first" },
    { id: "ys-applications", label: "누적 가입 신청", value: "201.2", unit: "만 명", caption: "1차 · 금융위 발표 · 2026.7.2 13시 · 계좌 개설자 수와 다름", claimId: "ys-demand" },
    { id: "ys-second-final", label: "2차 최종 가입", value: "41.4", unit: "만 명", caption: "신청 68.8만 명 중 심사 통과·계좌 개설 · 금융위 발표 2026.12.3", claimId: "ys-second-final" },
  ],
  timeline: [
    { id: "ys-launch", date: "2026-06-22", datePrecision: "day", title: "가입 신청 시작", summary: "청년미래적금 첫 모집이 시작됐다.", claimIds: ["ys-launch-fact"] },
    { id: "ys-demand-event", date: "2026-07-02", datePrecision: "day", title: "신청자 200만 명 돌파 발표", summary: "금융위가 이날 13시 기준 누적 신청자 201.2만 명을 발표했다.", claimIds: ["ys-demand"] },
    { id: "ys-second-announced", date: "2026-09-30", datePrecision: "day", title: "2차 모집 안내", summary: "10월 신청과 11월 계좌 개설 일정을 안내했다.", claimIds: ["ys-second"] },
    { id: "ys-second-open", date: "2026-10-07", datePrecision: "day", title: "2차 가입 신청", summary: "10월 7~16일 68만 8천 명이 신청했다. 금융위가 10월 19일 발표했다.", claimIds: ["ys-second", "ys-second-apply"] },
    { id: "ys-second-account", date: "2026-11-16", datePrecision: "day", title: "2차 계좌 개설", summary: "심사를 통과한 신청자가 11월 16~27일 계좌를 열었다.", claimIds: ["ys-second"] },
    { id: "ys-budget-event", date: "2026-12-03", datePrecision: "day", title: "2027년 청년미래적금 예산 1조 4천억 원 확정 발표", summary: "일반형의 개인·가구소득 요건을 없애고 우대형 기여율을 15%로 높인다. 지방 중소기업 우대 대상은 25%다.", claimIds: ["ys-expansion", "ys-next"] },
    { id: "ys-second-result", date: "2026-12-03", datePrecision: "day", title: "2차 최종 가입 41만 4천 명 발표", summary: "신규 35만 3천 명, 청년도약계좌에서 갈아탄 6만 1천 명. 3차 모집은 2027년 1분기 예정이다.", claimIds: ["ys-second-final", "ys-next"] },
  ],
  eli5: {
    intro: "내 저축에 무엇이 더해지는지, 신청과 가입이 어떻게 다른지 봐요.",
    scenes: [
      { id: "ys-e-save", title: "내가 저축하면 정부가 보태요", say: "3년 동안 저축하는 상품이에요. 가입 유형에 따라 정부 기여금이 붙고 이자소득세가 면제돼요.", art: "ys-match", claimIds: ["ys-product"] },
      { id: "ys-e-apply", title: "신청한 뒤 심사를 거쳐요", say: "신청했다고 바로 계좌가 생기지는 않아요. 가입요건을 심사한 뒤 통과한 사람이 계좌를 열어요.", art: "ys-apply", claimIds: ["ys-demand", "ys-second"] },
      { id: "ys-e-next", title: "2027년에는 얼마나 보탤까요?", say: "월 20만 원을 넣는다면 일반형 6%는 1만 2천 원, 우대형 15%는 3만 원, 지방 중소기업 우대 대상 25%는 5만 원이에요. 내년 예산에 반영된 비율로 계산한 예시예요.", art: "ys-2027", claimIds: ["ys-expansion"] },
    ],
    caveat: { text: "연령과 가입 유형별 조건을 확인하세요. ‘최대 19.4% 효과’는 은행 이자율 자체가 아니에요.", claimIds: ["ys-eligibility", "ys-rate"] },
  },
  scenes: [{
    id: "ys-explainer", kind: "explainer", heading: "출시된 제도와 앞으로의 모집", lede: "시점을 넘겨 실제 시작된 일과 남은 절차를 확인합니다.",
    claimIds: ["ys-launch-fact", "ys-demand", "ys-second", "ys-first", "ys-second-final", "ys-next", "ys-expansion"],
    explainer: {
      chapters: [
        {
          id: "ys-ch-dates", question: "어디까지 진행됐나요?", heading: "첫 모집부터 2027년 지원 확대까지",
          steps: [
            { id: "ys-step-launch", label: "첫 모집", caption: "6월 22일 신청이 시작됐다. 국회예산정책처가 집계한 신규 가입자는 138만 5천 명이다." },
            { id: "ys-step-second", label: "2차 모집", caption: "10월 신청, 11월 계좌 개설을 거쳐 41만 4천 명이 최종 가입했다." },
            { id: "ys-step-budget", label: "2027년 예산", caption: "일반형은 개인·가구소득 요건을 없애고, 우대형은 기여율을 15%로 높인다. 지방 중소기업 우대 대상은 25%다." },
            { id: "ys-step-next", label: "다음 모집", caption: "3차 모집은 2027년 1분기 예정이다. 아직 일정이 확정되지 않았다." },
          ],
          visual: { kind: "timeline-gate", start: "2026-06-22", end: "2027-03-31", spanLabel: "첫 모집 이후", futureLabel: "3차 모집 예정",
            marks: [
              { id: "ys-mark-launch", date: "2026-06-22", displayDate: "6.22", label: "첫 신청", status: "done" },
              { id: "ys-mark-next", date: "2026-10-07", displayDate: "10.7", label: "2차 신청", status: "done" },
              { id: "ys-mark-account", date: "2026-11-16", displayDate: "11.16", label: "2차 계좌 개설", status: "done" },
              { id: "ys-mark-result", date: "2026-12-03", displayDate: "12.3", label: "2차 41.4만 가입", status: "done" },
              { id: "ys-mark-asof", date: "2026-12-19", displayDate: "12.19", label: "기준일", status: "asof" },
              { id: "ys-mark-third", date: "2027-03-31", displayDate: "27년 1분기", label: "3차 모집(예정)", status: "planned" },
            ] },
          takeaway: "금융위는 기존 가입자 중 인상 대상자에게도 2027년 1분기에 기여금 차액을 지급할 예정이다.", claimId: "ys-next",
        },
        {
          id: "ys-ch-gates", question: "신청자 수가 곧 가입자 수인가요?", heading: "계좌를 열기까지",
          steps: [
            { id: "ys-step-apply", label: "신청", caption: "2차에는 68만 8천 명이 취급기관 앱에서 신청했다." },
            { id: "ys-step-review", label: "심사", caption: "45만 9천 명이 심사를 통과했다. 심사 탈락자 중 가구원 동의 미진행 등 절차상 이유로 심사가 중단된 비중은 1차 51.4%에서 2차 25.4%로 줄었다." },
            { id: "ys-step-account", label: "개설", caption: "통과자가 11월 16~27일 계좌를 열어 41만 4천 명이 최종 가입했다." },
          ],
          visual: {
            kind: "seats", unit: "천 명", per: 10,
            capacity: { label: "2차 가입 신청", value: 688 },
            filled: { label: "최종 가입", value: 414 },
            gapLabel: "가입까지 가지 않은 신청",
          },
          takeaway: "신청자 68만 8천 명 가운데 41만 4천 명이 계좌를 열었다. 신청과 가입은 다른 숫자다.", claimId: "ys-second-final",
        },
      ],
    },
  }],
  graph: {
    note: "개인 대신 제도 참여 주체를 표시했습니다. 기여금은 가입 유형별 조건을 따릅니다.",
    entities: [
      { id: "ys-gov", name: "정부", kind: "government", description: "기여금과 비과세 지원", isFocus: true },
      { id: "ys-young", name: "가입 청년", kind: "group", description: "연령·소득 등 요건을 충족한 가입자" },
      { id: "ys-bank", name: "취급 금융기관", kind: "organization", description: "계좌 개설과 적금 운용" },
    ],
    relations: [
      { id: "ys-r-match", fromId: "ys-gov", toId: "ys-young", label: "2026년 유형별 기여금 6% 또는 12%와 비과세 지원", startDate: "2026-06-22", startPrecision: "day", assertionType: "FACT", claimIds: ["ys-product", "ys-launch-fact"] },
      { id: "ys-r-save", fromId: "ys-young", toId: "ys-bank", label: "월 최대 50만 원 자유 납입", startDate: "2026-06-22", startPrecision: "day", assertionType: "FACT", claimIds: ["ys-product", "ys-launch-fact"] },
      { id: "ys-r-interest", fromId: "ys-bank", toId: "ys-young", label: "3년 고정금리 · 기관별 우대 조건", startDate: "2026-06-22", startPrecision: "day", assertionType: "FACT", claimIds: ["ys-rate", "ys-launch-fact"] },
    ],
  },
  counterpoints: [
    { id: "ys-cp-rate", question: "은행 금리가 19.4%인가요?", response: "아니다. 은행 기본금리 5%에 우대금리가 붙는다. 19.4%는 기여금·비과세까지 포함해 다른 단리 적금과 비교한 최대 효과다.", claimIds: ["ys-rate"] },
    { id: "ys-cp-count", question: "200만 명이 모두 가입했나요?", response: "금융위의 1차 수치는 누적 신청자다. 심사 통과와 계좌 개설을 확인한 수치가 아니다. 2차 모집을 보면 신청 68만 8천 명 가운데 41만 4천 명이 최종 가입했다. 국회예산정책처가 집계한 1차 신규 가입자는 138만 5천 명이다.", claimIds: ["ys-demand", "ys-first", "ys-second-apply", "ys-second-final"] },
    { id: "ys-cp-all", question: "모든 청년이 기여금을 받나요?", response: "2026년에는 연령과 개인·가구소득을 심사했고 비과세만 적용된 가입자도 있다. 2027년 일반형은 개인·가구소득 요건을 폐지할 예정이다. 직전 3개 연도 중 한 번이라도 금융소득종합과세 대상이었다면 제외된다. 우대형은 별도 요건이 있다.", claimIds: ["ys-eligibility", "ys-product", "ys-expansion", "ys-second-final"] },
  ],
  claims: [
    { id: "ys-launch-fact", text: "청년미래적금은 2026년 6월 22일 가입 신청을 시작했다.", assertionType: "FACT", sourceIds: ["src-ys-launch"], verified: true },
    { id: "ys-demand", text: "금융위는 2026년 7월 2일 13시 누적 가입 신청자가 201.2만 명이라고 발표했다. 신청 종료 후 자격심사와 계좌 개설이 별도로 진행된다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-ys-launch"], verified: true },
    { id: "ys-product", text: "청년미래적금은 월 최대 50만 원을 자유 납입하는 3년 만기 상품이다. 2026년 기여금 지급 대상의 기여율은 일반형 6%, 우대형 12%이고 이자소득세가 면제된다.", assertionType: "FACT", sourceIds: ["src-ys-second"], verified: true },
    { id: "ys-rate", text: "은행 금리는 기본 5%와 기관별 우대 최대 2~3%p를 합한 3년 고정금리다. 금융위가 안내한 최대 19.4%는 기여금·비과세를 포함한 우대형의 단리 적금 환산 효과다.", assertionType: "FACT", sourceIds: ["src-ys-second"], verified: true },
    { id: "ys-eligibility", text: "2026년 2차 모집 가입대상은 만 19~34세이며 병역 이행 기간은 최대 6년까지 연령 계산에서 제외된다. 개인소득·가구소득 등 가입요건과 우대형 조건이 별도로 적용된다.", assertionType: "FACT", sourceIds: ["src-ys-second"], verified: true },
    { id: "ys-second", text: "9월 30일 안내된 2차 일정은 신청 10월 7~16일, 계좌 개설 11월 16~27일(토·일 제외)이었다.", assertionType: "FACT", sourceIds: ["src-ys-second", "src-ys-close-1015"], verified: true },
    { id: "ys-second-apply", text: "금융위원회는 10월 19일 2차 가입신청 기간(10월 7~16일)에 68만 8천 명이 신청했다고 밝혔다. 일반소득자 약 55만 8천 명, 중소기업 재직자 10만 8천 명, 소상공인 2만 1천 명이고 25~29세 비중이 33.9%로 가장 높았다. 신청자 수이며 가입자 수가 아니다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-ys-sbs-1019"], verified: true },
    { id: "ys-second-final", text: "금융위원회는 12월 3일 2차 모집에서 45만 9천 명이 심사를 통과하고 41만 4,110명이 계좌를 개설했다고 밝혔다. 신규 가입 35만 3천여 명, 청년도약계좌에서 갈아탄 6만 1천여 명이다. 일반형 73.3%, 우대형 25.2%, 기여금 없이 비과세만 받는 대상 1.5%였다. 심사 탈락자 중 가구원 동의 미이행 등으로 심사가 중단된 비중은 51.4%에서 25.4%로 줄었다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-ys-result", "src-ys-yna-1203"], verified: true },
    { id: "ys-first", text: "국회예산정책처가 2차 모집 전 실적으로 제시한 청년미래적금 신규 가입 인원은 138만 5천 명, 2026년 8월 가입 유지 인원은 136만 9천 명이다.", assertionType: "FACT", sourceIds: ["src-ys-nabo"], verified: true },
    { id: "ys-expansion", text: "2027년 청년미래적금 확정 예산은 1조 4천억 원이다. 일반형(6%)의 개인·가구소득 요건 폐지와 우대형 기여율 인상(12%에서 15%로, 지방 중소기업 우대 대상은 25%)을 반영했다. 직전 3개 연도 중 한 번 이상 금융소득종합과세 대상이었던 사람은 제외된다.", assertionType: "FACT", sourceIds: ["src-ys-budget", "src-ys-result"], verified: true },
    { id: "ys-next", text: "금융위원회는 심사 시스템 구축과 시행령 개정 등 제도 정비를 거쳐 2027년 1분기에 3차 모집을 진행하고, 기존 가입자에게도 기여금 상향분을 같은 분기에 지급할 예정이라고 밝혔다.", assertionType: "CLAIM", assertedBy: "금융위원회", sourceIds: ["src-ys-result"], verified: true },
  ],
  sources: [
    { id: "src-ys-budget", title: "2027회계연도 금융위원회 소관 예산 9.6조원 수준 확정", url: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156792200", publisher: "금융위원회 · 정책브리핑", publishedAt: "2026-12-03", type: "official", license: "public" },
    { id: "src-ys-result", title: "청년미래적금 2차 가입기간 운영 결과", url: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156792220", publisher: "금융위원회 · 정책브리핑", publishedAt: "2026-12-03", type: "official", license: "public" },
    { id: "src-ys-nabo", title: "2027년도 예산안 위원회별 분석 · 정무위원회 · 청년미래적금 가입실적", url: "https://www.nabo.go.kr/board/file/down.do?fid=33319648#page=115", publisher: "국회예산정책처", publishedAt: "2026-10", type: "official", license: "link-only" },
    { id: "src-ys-launch", title: "청년미래적금, 7.2일 13시 기준 누적 가입 신청자 200만명 넘겨", url: "https://www.fsc.go.kr/no010101/87242", publisher: "금융위원회", publishedAt: "2026-07-02", type: "official", license: "public" },
    { id: "src-ys-close-1015", title: "청년미래적금 2차 가입신청 기간 10월 16일(금) 18시 30분 종료", url: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156785240", publisher: "금융위원회 · 정책브리핑", publishedAt: "2026-10-15", type: "official", license: "public" },
    { id: "src-ys-sbs-1019", title: "청년미래적금 2차 68만8000명 가입신청…20대 후반 34%", url: "https://biz.sbs.co.kr/amp/article/20000340843", publisher: "SBS Biz", publishedAt: "2026-10-19", type: "press", license: "link-only" },
    { id: "src-ys-yna-1203", title: "청년미래적금 2차 41만명 가입…내년 대상·기여금 확대", url: "https://www.koreancenter.or.kr/news/articleView.html?idxno=1449185", publisher: "연합뉴스", publishedAt: "2026-12-03", type: "press", license: "link-only" },
    { id: "src-ys-second", title: "‘연 최대 19.4%’ 2차 청년미래적금, 10월 7일부터 가입 신청", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148972819", publisher: "금융위원회 · 정책브리핑", publishedAt: "2026-09-30", type: "official", license: "public" },
  ],
};

export const youthFutureSavings = achievementSchema.parse(raw);
