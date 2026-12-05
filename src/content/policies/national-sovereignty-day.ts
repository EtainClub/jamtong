import type { PolicyInput } from "./schema";

/**
 * 12·3 비상계엄과 「12·3 국민주권의 날」.
 *
 * 2024년 12월 3일 밤의 비상계엄 선포부터 국회의 해제 요구, 탄핵과 파면, 내란 재판, 그리고 2026년 11월 24일
 * 국무회의가 매년 12월 3일을 「12·3 국민주권의 날」로 지정하기까지를 적는다. 시민들이 국회와 거리에서
 * 한 일(국회 앞, 선결제, 남태령, 은박 담요)도 보도된 범위에서 적는다.
 *
 * ★ 2026-12-05 보충 — 잼통 Voice 이슈 #326(첫 기념식과 예산).
 * ★ 2026-12-02 처음 등록 — 잼공 「12·3 국민주권의 날」 스페셜 배움길의 근거(docs/study-dec3.md).
 *   모든 claim은 출처 기사 본문과 대조했다(시각·숫자는 기사에 적힌 그대로).
 */
export const NATIONAL_SOVEREIGNTY_DAY: PolicyInput = {
  slug: "national-sovereignty-day",
  title: "12·3 비상계엄과 국민주권의 날",
  scope:
    "2024년 12월 3일 비상계엄 선포와 12월 4일 새벽 국회의 해제 요구, 탄핵소추·헌법재판소 파면·조기 대선, 내란 우두머리 1심 판결, " +
    "시민들의 대응, 2026년 11월 24일 국무회의의 「12·3 국민주권의 날」 지정",
  ministries: ["행정안전부", "빛의위원회"],
  categories: ["institution"],
  asOf: "2026-12-05",
  rumors: [
    {
      id: "rumor-budget",
      text: "12·3 국민주권의 날 행사는 국민 없이 한쪽 진영만의 행사로 치러져 세금을 낭비했다",
      claimIds: ["claim-day-first", "claim-day-budget", "claim-day-budget-critique"],
    },
  ],
  claims: [
    {
      id: "claim-declare",
      text:
        "윤석열 당시 대통령은 2024년 12월 3일 밤 예고 없던 긴급 대국민담화를 열고 비상계엄을 선포했다. 출입기자단은 물론 대통령실 " +
        "참모 대다수도 선포 계획을 사전에 알지 못했던 것으로 알려졌다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-declare"],
      verified: true,
    },
    {
      id: "claim-decree",
      text:
        "계엄사령부 포고령 1호는 2024년 12월 3일 밤 11시 발효됐다. 국회와 지방의회, 정당의 활동과 정치적 결사, 집회, 시위 등 " +
        "일체의 정치활동을 금지했고, 발효 40여 분 뒤 계엄군이 헬기 등을 이용해 국회에 진입했다.",
      assertionType: "FACT",
      sourceIds: ["src-ytn-decree"],
      verified: true,
    },
    {
      id: "claim-wall",
      text: "우원식 국회의장은 비상계엄으로 경찰이 국회를 통제하자 담을 넘어 본청으로 향했다.",
      assertionType: "FACT",
      sourceIds: ["src-yonhap-wall"],
      verified: true,
    },
    {
      id: "claim-citizens",
      text:
        "MBC는 국회로 달려 나온 시민들이 계엄군의 국회 진입에 저항하며 경비대와 몸싸움을 벌였고, 해제 요구 결의안이 가결된 뒤에도 " +
        "동이 틀 때까지 국회 앞을 지켰다고 보도했다.",
      assertionType: "FACT",
      sourceIds: ["src-mbc-citizens"],
      verified: true,
    },
    {
      id: "claim-lift",
      text:
        "국회는 2024년 12월 4일 새벽 본회의를 열어 비상계엄 해제 요구 결의안을 재석 의원 190명 전원 찬성으로 가결했다. 계엄 선포 " +
        "2시간 30분 만이었고, 더불어민주당·조국혁신당 등 야당 외에 국민의힘 일부 의원도 함께했다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-lift"],
      verified: true,
    },
    {
      id: "claim-art77",
      text: "헌법 제77조 제5항은 국회가 재적 의원 과반수의 찬성으로 계엄의 해제를 요구한 때에는 대통령은 이를 해제해야 한다고 정한다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-lift"],
      verified: true,
    },
    {
      id: "claim-cabinet",
      text: "윤석열 당시 대통령은 12월 4일 새벽 4시 30분쯤 담화에서 계엄을 해제하겠다고 밝혔고, 국무회의가 계엄 해제안을 의결했다. 선포 약 6시간 만이었다.",
      assertionType: "FACT",
      sourceIds: ["src-newdaily-cabinet", "src-newsis-declare"],
      verified: true,
    },
    {
      id: "claim-prepaid",
      text:
        "2024년 12월 7일 탄핵소추안 표결을 앞두고 여의도 국회 앞에 전국에서 시민들이 모였고, 일부 시민들은 집회 참가자들을 위해 " +
        "카페에 음료를 선결제해 둔 뒤 무료로 나눴다.",
      assertionType: "FACT",
      sourceIds: ["src-khan-prepaid"],
      verified: true,
    },
    {
      id: "claim-first-vote",
      text: "12월 7일 본회의에 상정된 1차 탄핵소추안은 국민의힘 의원 대부분이 표결에 불참해 의결정족수 미달로 폐기됐다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-impeach"],
      verified: true,
    },
    {
      id: "claim-impeach",
      text:
        "국회는 2024년 12월 14일 재적 의원 300명 전원이 참석한 가운데 찬성 204표, 반대 85표, 기권 3표, 무효 8표로 윤석열 대통령 " +
        "탄핵소추안을 가결했다. 대통령 탄핵소추안 가결은 헌정 사상 세 번째다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-impeach"],
      verified: true,
    },
    {
      id: "claim-namtae",
      text:
        "전국농민회총연맹 전봉준 투쟁단의 트랙터가 한남동 대통령 관저로 향하다 서울 서초구 남태령 일대에서 경찰에 막혀 밤새 대치하자, " +
        "다음 날인 2024년 12월 22일 탄핵 응원봉을 든 시민들이 남태령에 모여 집회를 이어 갔다.",
      assertionType: "FACT",
      sourceIds: ["src-khan-namtae"],
      verified: true,
    },
    {
      id: "claim-kisses",
      text:
        "2025년 1월 한남동 대통령 관저 인근에서 윤석열 대통령 체포를 촉구한 집회 참가자들은 은박 담요를 두르고 눈발 속에서 자리를 " +
        "지켰고, 이들은 '키세스단'으로 불렸다.",
      assertionType: "FACT",
      sourceIds: ["src-segye-kisses", "src-nocut-kisses"],
      verified: true,
    },
    {
      id: "claim-removal",
      text: "헌법재판소는 2025년 4월 4일 재판관 8명 전원일치 의견으로 윤석열 대통령을 파면했다. 헌정사상 두 번째 대통령 파면이다.",
      assertionType: "FACT",
      sourceIds: ["src-lawtimes-removal"],
      verified: true,
    },
    {
      id: "claim-removal-reason",
      text:
        "헌재는 12·3 비상계엄 선포, 국회와 중앙선거관리위원회 군 투입 행위, 법조인 위치 확인 시도 등 위헌·위법 행위가 파면할 만큼 " +
        "중대하다고 봤다.",
      assertionType: "FACT",
      sourceIds: ["src-lawtimes-removal"],
      verified: true,
    },
    {
      id: "claim-election",
      text:
        "2025년 6월 3일 치러진 제21대 대통령선거에서 이재명 후보가 득표율 49.42%(1728만7513표)로 당선됐다. 대통령 파면에 따른 " +
        "보궐선거여서 인수위원회 없이 6월 4일 바로 임기가 시작됐다.",
      assertionType: "FACT",
      sourceIds: ["src-jjan-election", "src-newsis-election"],
      verified: true,
    },
    {
      id: "claim-trial",
      text: "서울중앙지법 형사합의25부는 2026년 2월 19일 내란 우두머리 혐의로 재판을 받아 온 윤석열 전 대통령에게 1심에서 무기징역을 선고했다.",
      assertionType: "FACT",
      sourceIds: ["src-mbc-trial"],
      verified: true,
    },
    {
      id: "claim-appeal",
      text: "2026년 11월 29일 보도 기준으로 윤석열 전 대통령의 내란 우두머리 사건은 항소심 변론이 끝나 2027년 1월 26일 선고를 앞두고 있다.",
      assertionType: "FACT",
      sourceIds: ["src-fn-appeal"],
      verified: true,
    },
    {
      id: "claim-day",
      text:
        "정부는 2026년 11월 24일 이재명 대통령이 주재한 국무회의에서 매년 12월 3일을 '12·3 국민주권의 날'로 지정하는 '각종 기념일 " +
        "등에 관한 규정' 일부개정령안을 의결했다. 같은 개정령안에는 '근로자의 날'을 '노동절'로 바꾸는 내용도 담겼다.",
      assertionType: "FACT",
      sourceIds: ["src-fn-day", "src-newsis-day"],
      verified: true,
    },
    {
      id: "claim-day-purpose",
      text: "청와대는 비상계엄을 저지한 국민의 용기와 행동을 기념하고 헌법과 민주주의 수호 정신을 계승하자는 취지라고 설명했다.",
      assertionType: "CLAIM",
      assertedBy: "청와대",
      sourceIds: ["src-fn-day"],
      verified: true,
    },
    {
      id: "claim-day-holiday",
      text:
        "이번 지정은 정부기념일 신설로, 12월 3일을 공휴일로 정하는 내용은 아니다. 기념일 전후 1주일을 기념주간으로 정해 문화·학술행사를 " +
        "열 수 있다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-day"],
      verified: true,
    },
    {
      id: "claim-day-name",
      text:
        "명칭은 2026년 8월 19일부터 9월 1일까지 국민생각함에서 진행한 설문조사 결과를 반영했다. 참여자 1194명 가운데 445명(37.3%)이 " +
        "'국민주권의 날'을 골랐고, '12·3민주수호의 날'(238명)과 '12·3헌정수호의 날'(208명)이 뒤를 이었다.",
      assertionType: "FACT",
      sourceIds: ["src-newsis-day"],
      verified: true,
    },
    {
      id: "claim-day-ceremony",
      text: "빛의위원회는 첫 기념식을 2026년 12월 3일 국회 일대에서 정부와 국회 공동 주최로 연다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "빛의위원회",
      sourceIds: ["src-newsis-day"],
      verified: true,
    },
    {
      id: "claim-day-first",
      text:
        "제1회 「12·3 국민주권의 날」 기념식은 2026년 12월 3일 국회 중앙잔디광장에서 국회와 대통령 직속 빛의위원회, 시민추진위원회 공동 주최로 " +
        "열렸고 이재명 대통령과 조정식 국회의장 등이 참석했다. 주최 측은 1만 명 넘게 참석했다고 밝혔으나 빈 좌석이 찍힌 사진이 돌았고, " +
        "일부 사진만으로 전체 참석 인원을 단정하기는 어렵다고 보도됐다.",
      assertionType: "FACT",
      sourceIds: ["src-ainews1-20261205"],
      verified: true,
    },
    {
      id: "claim-day-budget",
      text:
        "2026년 기념식 예산은 2억 5,000만 원이다. 정부는 2027년 예산안에 기념식 행사비 10억 8,000만 원을 잡았고, 이 가운데 무대·좌석·조명 " +
        "2억 원과 음향·영상·LED 2억 4,000만 원 등 4억 4,000만 원(40.7%)이 무대·장비 비용이다. 빛의위원회 전체 예산은 2026년 48억 5,100만 원에서 " +
        "2027년안 78억 8,200만 원으로 늘었다. 정부 측은 시민 참여가 늘어날 것이라 규모를 키운다는 입장이다.",
      assertionType: "FACT",
      sourceIds: ["src-ainews1-20261205", "src-specialtimes-20261203"],
      verified: true,
    },
    {
      id: "claim-day-budget-critique",
      text:
        "국회예산정책처는 국민주권의 날 행사비를 \"1회 1식\"으로만 잡아 구체적인 산출 근거가 제시되지 않았다고 지적했다. 국민의힘 나경원 의원은 " +
        "\"혈세를 이용한 돈 잔치\"라고 비판했고, 2026년 7월 말 기준 빛의위원회 예산 집행률이 3.5%였다고 주장했다.",
      assertionType: "OPINION",
      sourceIds: ["src-ainews1-20261205", "src-specialtimes-20261203", "src-jkn-20261126"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-day-budget-critique"],
  timeline: [
    { id: "t-declare", date: "2024-12-03", datePrecision: "day", title: "비상계엄 선포", summary: "밤 11시 포고령 1호 발효.", claimIds: ["claim-declare", "claim-decree"] },
    { id: "t-lift", date: "2024-12-04", datePrecision: "day", title: "국회 해제 요구 가결", summary: "재석 190명 전원 찬성, 새벽 국무회의 해제.", claimIds: ["claim-lift", "claim-cabinet"] },
    { id: "t-impeach", date: "2024-12-14", datePrecision: "day", title: "탄핵소추안 가결", summary: "찬성 204표.", claimIds: ["claim-impeach"] },
    { id: "t-removal", date: "2025-04-04", datePrecision: "day", title: "헌법재판소 파면", summary: "재판관 8명 전원일치.", claimIds: ["claim-removal"] },
    { id: "t-election", date: "2025-06-03", datePrecision: "day", title: "제21대 대통령선거", summary: "6월 4일 임기 시작.", claimIds: ["claim-election"] },
    { id: "t-trial", date: "2026-02-19", datePrecision: "day", title: "내란 우두머리 1심", summary: "무기징역.", claimIds: ["claim-trial"] },
    { id: "t-day", date: "2026-11-24", datePrecision: "day", title: "12·3 국민주권의 날 지정", summary: "국무회의 의결, 공휴일은 아님.", claimIds: ["claim-day", "claim-day-holiday"] },
  ],
  gaps: [
    "비상계엄 선포 담화의 정확한 시각은 보도마다 조금씩 다르다(뉴시스는 오후 10시23분께). 대통령기록이나 국회 회의록과 대조하지 못했다.",
    "해제 요구 결의안 가결 시각은 보도마다 1시 전후로 조금씩 다르다. 국회 본회의 회의록과 대조하지 못했다.",
    "윤석열 전 대통령 외 다른 내란 관련 피고인들의 1심·항소심 결과는 이 페이지에 적지 않았다.",
    "첫 기념식(2026년 12월 3일)의 실제 집행액과 참석 인원 공식 집계는 확인하지 못했다.",
    "2027년 예산안의 기념식 행사비 10억 8,000만 원이 국회 심사(12월 2일 의결)에서 그대로 확정됐는지는 확인하지 못했다.",
  ],
  sources: [
    {
      id: "src-ainews1-20261205",
      title: "국회에 울려 퍼진 \"이 미친 세상에\"…첫 '국민주권의 날' 공연·혈세 낭비 논란",
      publisher: "독립신문",
      url: "https://www.ainews1.co.kr/news/articleView.html?idxno=39471",
      publishedAt: "2026-12-05",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-specialtimes-20261203",
      title: "이 대통령, 12·3 국민주권의 날 첫 기념…내란 진상규명 재차 촉구",
      publisher: "스페셜타임스",
      url: "https://www.specialtimes.co.kr/news/articleView.html?idxno=493606",
      publishedAt: "2026-12-03",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-jkn-20261126",
      title: "정부, 12·3 국민주권의 날 지정…국회서 첫 공동 기념식",
      publisher: "재경일보",
      url: "https://news.jkn.co.kr/post/1123183",
      publishedAt: "2026-11-26",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-declare",
      title: "윤 \"반국가세력 척결\" 비상계엄 선포…국회 요구에 6시간 만에 해제(종합)",
      publisher: "뉴시스",
      url: "https://www.newsis.com/view/NISX20241204_0002982940",
      publishedAt: "2024-12-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-ytn-decree",
      title: "계엄사 1호 포고령 지난 3일 밤 11시 발효",
      publisher: "YTN",
      url: "https://www.ytn.co.kr/_ln/0101_202412052147343206",
      publishedAt: "2024-12-05",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-yonhap-wall",
      title: "67세 우의장, 경찰에 막히자 국회 담넘어 '계엄해제 본회의'",
      publisher: "연합뉴스",
      url: "https://v.daum.net/v/20241204115341854",
      publishedAt: "2024-12-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mbc-citizens",
      title: "비상계엄사태에 국회 달려온 시민들‥군경 맞서 \"계엄 철폐 독재 타도\"",
      publisher: "MBC",
      url: "https://v.daum.net/v/HmL63gRuJq",
      publishedAt: "2024-12-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-lift",
      title: "국회, 윤 계엄 선포 2시간30분만에 계엄해제안 통과…재석 190명 전원 찬성(종합2보)",
      publisher: "뉴시스",
      url: "https://www.newsis.com/view/NISX20241204_0002982856",
      publishedAt: "2024-12-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newdaily-cabinet",
      title: "尹, 새벽 4시 30분 '계엄 해제안' 국무회의 의결 … 선포 6시간만",
      publisher: "뉴데일리",
      url: "https://www.newdaily.co.kr/site/data/html/2024/12/04/2024120400047.amp.html",
      publishedAt: "2024-12-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-khan-prepaid",
      title: "[현장]1200잔 무료 커피에 길 안내까지…“모이자” 여의도 ‘탄핵 집회’ 팔 걷은 시민들",
      publisher: "경향신문",
      url: "https://www.khan.co.kr/article/202412071412001",
      publishedAt: "2024-12-07",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-impeach",
      title: "윤석열 대통령 탄핵소추안 가결…300명 중 204명 찬성(종합)",
      publisher: "뉴시스",
      url: "https://www.newsis.com/view/NISX20241214_0002997104",
      publishedAt: "2024-12-14",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-khan-namtae",
      title: "‘내란 모르쇠’에 분노한 민심, 광화문에서 남태령까지 달려갔다",
      publisher: "경향신문",
      url: "https://www.khan.co.kr/article/202412221719001",
      publishedAt: "2024-12-22",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-segye-kisses",
      title: "폭설에도 관저 앞 윤 체포 찬반 집회 대치…\"즉각 체포\" vs \"공수처 해체\"",
      publisher: "세계일보",
      url: "https://www.segye.com/newsView/20250105514174",
      publishedAt: "2025-01-05",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-nocut-kisses",
      title: "\"거부하면 됐구나\"…尹체포불발에 때아닌 '박근혜 눈물'[이슈세개]",
      publisher: "노컷뉴스",
      url: "https://www.nocutnews.co.kr/news/6272675",
      publishedAt: "2025-01-06",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-lawtimes-removal",
      title: "'재판관 전원일치' 윤석열 전 대통령 파면…\"헌법수호 책무 저버려\"",
      publisher: "법률신문",
      url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=206921",
      publishedAt: "2025-04-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-jjan-election",
      title: "제21대 대한민국 대통령에 이재명 후보 당선...득표율 49.42%",
      publisher: "전북일보",
      url: "https://www.jjan.kr/articleAmp/20250604580041",
      publishedAt: "2025-06-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-election",
      title: "이재명 21대 대통령 당선…3년만에 정권교체(종합2보)",
      publisher: "뉴시스",
      url: "https://www.newsis.com/view/NISX20250604_0003200488",
      publishedAt: "2025-06-04",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mbc-trial",
      title: "법원 '내란 우두머리' 윤석열 1심 무기징역 선고",
      publisher: "MBC",
      url: "https://imnews.imbc.com/news/2026/society/article/6801803_36918.html",
      publishedAt: "2026-02-19",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-fn-appeal",
      title: "[12·3 계엄 2년] '내란 우두머리' 1심 무기징역 윤석열…한덕수는 파기환송",
      publisher: "파이낸셜뉴스(뉴스1)",
      url: "https://www.fnnews.com/news/202611290601407765",
      publishedAt: "2026-11-29",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-fn-day",
      title: "12월 3일 '국민주권의 날' 국가기념일 지정..공휴일은 아냐",
      publisher: "파이낸셜뉴스",
      url: "https://www.fnnews.com/news/202611241702444850",
      publishedAt: "2026-11-24",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-day",
      title: "12월3일 '국민주권의 날' 지정…올해 국회 일대서 첫 기념식",
      publisher: "파이낸셜뉴스(뉴시스)",
      url: "https://www.fnnews.com/news/202611241248461543",
      publishedAt: "2026-11-24",
      type: "press",
      license: "link-only",
    },
  ],
};
