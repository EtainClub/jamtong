import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 원유 수급 — 중동 한 곳에 기대던 구조를 넓히고, 전쟁 속에서 값을 붙든 일.
 *
 * 2026년 중동에서 전쟁이 벌어졌다. 호르무즈 해협과 홍해가 막히고 사우디 석유
 * 시설이 공격받았다. 원유의 70%를 중동에서 받아 오던 나라에게는 직접적인 일이다.
 *
 * ★ 이 업적의 중심은 **중동 의존도 곡선**이다.
 *   2024년 71.5% → 2025년 69.1% → 2026년 1~5월 62.8%. 세 시점 모두 문서로
 *   확인된 값이고, 방향이 또렷하다. 목표는 50% 아래다.
 *
 * ★ 대통령의 "50%대" 발언은 수치로 싣지 않는다.
 *   2026년 9월 12일 이 대통령은 "70%에 이르던 원유 중동 의존도를 50%대로
 *   낮췄다"고 밝혔다. 그러나 이 위키가 확인한 정부 발표 수치는 1~5월 62.8%까지다.
 *   6월 이후 값이 50%대로 내려갔을 수 있지만 확인하지 못했다. 그래서 대통령
 *   발언은 CLAIM으로 싣고 추이 그래프에는 넣지 않는다. **자료가 있는 시점만
 *   주장한다**는 것이 이 씬의 규칙이다.
 *
 * ★ "기름값이 안정됐다"는 말을 그대로 쓰지 않는다.
 *   2026년 4월 휘발유는 리터당 2,000원을 넘었다. 그 뒤 17주 연속 내려 9월 둘째
 *   주에 1,859.1원이 됐다. 같은 주 두바이유는 배럴당 114.7달러로 한 주 만에
 *   14.4달러 올랐다. 국제 유가가 오르는 동안 국내 값이 내린 것은 사실이지만,
 *   1,859원은 낮은 값이 아니다. 오른 것도 내린 것도 함께 적는다.
 *
 * ★ 이것은 외교만의 일이 아니다.
 *   수입처 다변화와 원유 특사는 외교이지만, 최고가격제는 국내 가격 규제이고
 *   비축유 스와프는 수급 행정이다. 셋을 한 업적에 묶되 각각이 무엇인지 나눠 적는다.
 *
 * ★ 2026-12-13 갱신. 3~9월 중동산 55.6%(관세청 간담회를 전한 보도, 집계 기관은 기사에 없음),
 *   9월 23일 자원안보 계획(2035년까지 50% 이하), 12월 둘째 주 휘발유 1,852.2원(30주 연속 하락),
 *   13차 최고가격(휘발유 1,724원)을 반영했다. 3~9월과 1~5월은 기간이 달라 같은 줄에 잇지 않고 따로 적는다.
 *   대통령의 "50%대" 발언은 3~9월 보도치와 어긋나지 않지만, 연간 정부 통계로는 아직 확인하지 못했다.
 *
 * ★ 인과를 단정하지 않는다.
 *   국내 유가가 내린 것을 전부 정부 대책의 결과라고 말하지 않는다. 환율·정제
 *   마진·수요 등 다른 요인을 가려낼 자료가 이 위키에 없다.
 */

const raw: AchievementInput = {
  id: "oil-supply",
  slug: "oil-supply",
  title: "원유 수입처 다변화",
  subtitle: "중동에서 전쟁이 나는 동안, 기대는 곳을 옮겼다",
  lifeQuestion: "중동에서 전쟁이 났는데, 기름은 어디서 오고 값은 어떻게 됐나?",
  kicker: "외교·경제",
  categories: ["diplomacy", "economy"],
  summary:
    "2026년 중동 무력 충돌로 호르무즈 해협과 홍해가 위태로워지는 사이, 정부는 " +
    "원유 수입처를 미국·호주·알제리·남미 등으로 넓혔다. 중동산 비중은 2024년 " +
    "71.5%에서 2026년 1~5월 62.8%로 내려왔고, 3~9월에는 55.6%로 보도됐다. 목표는 2035년까지 50% 이하다. 비중동 원유의 " +
    "운임 차액을 전액 지원하고 비축유 스와프를 가동했으며, 국내에는 30여 년 만에 " +
    "석유 최고가격제를 시행했다. 휘발유값은 12월 둘째 주까지 30주 연속 내렸지만 리터당 1,852원으로 여전히 1,800원대다.",
  type: "policy",
  publishStatus: "published",
  featured: true,
  sourceNote:
    "중동산 비중 수치는 산업통상부 발표와 국회 입법조사처 분석, 3~9월 수치는 관세청 간담회를 전한 보도에서 확인했습니다. " +
    "3~9월 55.6%는 1~5월 누계와 기간이 다르고, 기사가 집계 기관을 밝히지 않았습니다. 연간 정부 통계는 아직 확인하지 못했습니다 — " +
    "이 대통령의 9월 12일 “50%대로 낮췄다”는 발언은 주장으로 싣습니다. 국내 유가가 내린 " +
    "것이 정부 대책 때문인지는 단정하지 않습니다 — 환율·정제마진·수요를 가려낼 " +
    "자료가 없습니다. 이 업적은 2026년 12월 13일 기준이며 중동 정세가 진행 중이라 " +
    "뒤집힐 수 있습니다.",

  headlineKeyNumberId: "kn-share",

  scenes: [
    {
      id: "explain",
      kind: "explainer",
      heading: "전쟁이 난 해에 한 일, 다섯 갈래",
      lede:
        "의존도·운임·비축·가격상한·유가는 서로 다른 이야기입니다. 막대 하나로 " +
        "다섯을 말할 수 없어 한 장씩 그렸습니다. 단계를 넘기면 그림이 움직이고, " +
        "첫 장에서는 손잡이를 직접 옮겨 볼 수 있습니다.",
      claimIds: [
        "claim-share",
        "claim-freight",
        "claim-swap",
        "claim-cap",
        "claim-price",
        "claim-president",
      ],
      explainer: {
        note:
          "그림은 자료에 있는 값만 그립니다. 손잡이를 자료 밖으로 옮기면 그 통은 " +
          "검증 전 색으로 바뀌고, 화면이 “자료에 없는 값”이라고 적습니다. " +
          "움직일 수 있다는 것과 주장할 수 있다는 것은 다릅니다.",
        chapters: [
          {
            id: "dependence",
            question: "원유는 어디서 왔고, 어디로 옮겨 앉았나?",
            heading: "기대던 곳",
            claimId: "claim-share",
            takeaway:
              "2024년 71.5%에서 2026년 1~5월 62.8%까지는 정부와 국회 자료로 확인됩니다. 3~9월 55.6%는 보도 수치이고, 연간 통계로는 아직 확인되지 않았습니다.",
            steps: [
              {
                id: "s-2024",
                label: "2024년",
                caption:
                  "원유 열 통 중 일곱 통이 중동에서 왔습니다. 사우디·미국·UAE 세 나라가 전체의 62.3%였습니다.",
                readout: { value: "71.5", unit: "%", note: "국회 입법조사처 분석" },
              },
              {
                id: "s-2025",
                label: "2025년",
                caption: "7억 1,100만 배럴이 중동에서 들어왔습니다.",
                readout: { value: "69.1", unit: "%", note: "산업통상부 발표" },
              },
              {
                id: "s-2026",
                label: "2026년 1~5월",
                caption:
                  "2억 4,700만 배럴입니다. 산업통상부가 7월 13일 공개한 값입니다.",
                readout: { value: "62.8", unit: "%", note: "2026년 1~5월 누계" },
              },
              {
                id: "s-2026q3",
                label: "2026년 3~9월",
                caption:
                  "관세청 간담회를 전한 보도가 3~9월 중동산 비중을 55.6%(1년 전 70.9%)로 적었습니다. 1~5월과 기간이 다르고, 기사는 집계 기관을 밝히지 않았습니다.",
                readout: { value: "55.6", unit: "%", note: "2026년 3~9월 · 보도 수치" },
              },
              {
                id: "s-target",
                label: "목표, 그리고 그 너머",
                caption:
                  "정부는 9월 23일 2035년까지 50% 이하로 낮추겠다고 했습니다. 이 대통령은 9월 12일 이미 50%대로 낮췄다고 밝혔고 3~9월 보도치와 어긋나지 않지만, 연간 정부 통계는 아직 없습니다.",
                readout: {
                  value: "50",
                  unit: "% 아래",
                  note: "정부 목표 · 2035년까지",
                },
              },
            ],
            visual: {
              kind: "origin-shift",
              unit: "%",
              marks: 40,
              from: {
                label: "중동",
                note: "2024년에는 사우디·미국·UAE 세 나라가 전체의 62.3%를 차지했다",
              },
              to: { label: "미국·호주·알제리·남미", note: "새로 넓힌 수입처" },
              points: [
                { id: "p-2024", displayDate: "2024년", share: 71.5 },
                { id: "p-2025", displayDate: "2025년", share: 69.1 },
                { id: "p-2026", displayDate: "2026년 1~5월", share: 62.8 },
                { id: "p-2026q3", displayDate: "2026년 3~9월(보도)", share: 55.6 },
              ],
              target: { share: 50, label: "정부 목표 · 2035년" },
              unconfirmed: {
                label: "확인하지 못한 구간",
                claim: "“70%에 이르던 원유 중동 의존도를 50%대로 낮췄다”",
                assertedBy: "이재명 대통령",
                claimId: "claim-president",
              },
            },
          },
          {
            id: "freight",
            question: "먼 데서 사면 배삯이 더 드는데, 어떻게 늘렸나?",
            heading: "먼 길의 값",
            claimId: "claim-freight",
            takeaway:
              "정부는 값 차이를 문턱으로 보고 그 차액을 전액 부담했습니다. 지원 기간에 비중동산 도입이 늘었다는 것은 정부 발표이고, 증가가 지원 때문인지는 정부의 판단입니다.",
            steps: [
              {
                id: "f-far",
                label: "먼 길",
                caption:
                  "비중동에서 원유를 들여오면 항로가 길어집니다. 같은 기름이라도 들여오는 값이 달라집니다.",
              },
              {
                id: "f-gap",
                label: "운임 차액",
                caption:
                  "길어진 만큼 운임이 더 붙습니다. 이 차액이 비중동산을 고르지 못하게 하는 문턱이 됩니다.",
              },
              {
                id: "f-support",
                label: "전액 지원",
                caption:
                  "정부는 비중동 지역 원유 도입에서 생기는 운임 차액을 전액 지원합니다. 2026년 9월분부터 재시행했습니다.",
              },
              {
                id: "f-result",
                label: "시행 결과",
                caption:
                  "산업통상부는 4~6월 시행 때 에콰도르산이 422.1% 늘었다고 밝혔습니다. 캐나다산 160.8%, 아프리카산 156.7%, 미국산 14.2%입니다.",
                readout: {
                  value: "422.1",
                  unit: "%",
                  note: "에콰도르산 도입 증가 · 2026년 4~6월 시행기",
                },
              },
            ],
            visual: {
              kind: "freight-gap",
              origin: "비중동 산지",
              destination: "국내 정유사",
              gapLabel: "운임 차액",
              offLabel: "지원 없음",
              onLabel: "운임 차액 전액 지원",
              baselineLabel: "지원 전 = 100",
              periodLabel: "2026년 4~6월 시행 결과",
              routes: [
                { id: "r-us", label: "미국산", growthPercent: 14.2 },
                { id: "r-ca", label: "캐나다산", growthPercent: 160.8 },
                { id: "r-ec", label: "에콰도르산", growthPercent: 422.1 },
                { id: "r-af", label: "아프리카산", growthPercent: 156.7 },
              ],
            },
          },
          {
            id: "swap",
            question: "정유사가 들여올 기름이 모자라면 어떻게 하나?",
            heading: "돌려받는 고리",
            claimId: "claim-swap",
            takeaway:
              "파는 것이 아니라 빌려주는 것입니다. 정부가 먼저 내주고, 정유사가 대체유를 들여온 뒤 같은 양을 돌려줍니다.",
            steps: [
              {
                id: "w-reserve",
                label: "정부 비축유",
                caption: "위기 때 먼저 내줄 수 있도록 정부가 쌓아 둔 재고가 있습니다.",
              },
              {
                id: "w-lend",
                label: "선제 공급",
                caption:
                  "2026년 8월 24일부터 그 비축유를 정유사에 먼저 공급합니다. 2개월 운영하되 필요하면 연장합니다.",
              },
              {
                id: "w-import",
                label: "대체유 도입",
                caption: "정유사는 그사이 해외에서 대체 원유를 들여옵니다.",
              },
              {
                id: "w-return",
                label: "같은 양 반환",
                caption:
                  "들여온 뒤 같은 양을 정부에 돌려줍니다. 7~8월 도입 원유는 전년 대비 100% 이상, 9~10월은 90% 이상 확보됐습니다.",
                readout: {
                  value: "100% 이상",
                  note: "7~8월 도입 원유 · 전년 대비. 9~10월은 90% 이상",
                },
              },
            ],
            visual: {
              kind: "reserve-loop",
              nodes: [
                { id: "n-reserve", label: "정부 비축유" },
                { id: "n-lend", label: "정유사에 선제 공급" },
                { id: "n-import", label: "해외 대체유 도입" },
                { id: "n-return", label: "같은 양 반환" },
              ],
              counter: {
                label: "도입 원유 확보",
                laps: [
                  { id: "lap-78", label: "7~8월", value: "전년 대비 100% 이상" },
                  { id: "lap-910", label: "9~10월", value: "전년 대비 90% 이상" },
                ],
              },
              note: "2026년 8월 24일 재시행했습니다. 2개월 운영하되 필요하면 연장합니다.",
            },
          },
          {
            id: "cap",
            question: "최고가격제는 어디에 걸린 상한인가?",
            heading: "천장이 걸린 자리",
            claimId: "claim-cap",
            takeaway:
              "상한은 주유소 판매가격이 아니라 정유사가 출고하는 공급가격에 걸렸습니다. 1994년 유가 자유화 이후 30여 년 만의 가격 개입입니다.",
            steps: [
              {
                id: "c-chain",
                label: "기름이 오는 길",
                caption: "정유사가 주유소·대리점에 넘기고, 주유소가 운전자에게 팝니다.",
              },
              {
                id: "c-where",
                label: "상한이 걸린 자리",
                caption:
                  "상한은 첫 마디, 정유사 공급가격에 걸립니다. 석유사업법 제23조에 근거합니다.",
                readout: {
                  value: "1,724",
                  unit: "원/리터",
                  note: "휘발유 · 2026년 12월 12일부터 2주간 적용되는 13차 최고가격",
                },
              },
              {
                id: "c-not",
                label: "걸리지 않은 자리",
                caption:
                  "주유소 판매가격에는 상한이 없습니다. “기름값에 천장을 씌웠다”가 아닙니다.",
              },
              {
                id: "c-cadence",
                label: "2주마다 다시",
                caption:
                  "상한은 2주마다 국제유가 변동을 반영해 다시 정합니다. 천장은 고정된 선이 아닙니다.",
              },
            ],
            visual: {
              kind: "price-cap",
              links: [
                { id: "l-refiner", label: "정유사" },
                { id: "l-station", label: "주유소·대리점" },
                { id: "l-driver", label: "운전자" },
              ],
              capAt: 0,
              capLabel: "공급가격 상한",
              uncappedLabel: "상한 없음",
              cadence: "2주마다 국제유가 변동을 반영해 재조정",
              caps: [
                { id: "cap-gas", label: "휘발유", value: "1,724원" },
                { id: "cap-diesel", label: "경유", value: "1,713원" },
                { id: "cap-kero", label: "등유", value: "1,320원" },
              ],
            },
          },
          {
            id: "price",
            question: "그래서 기름값이 싸졌나?",
            heading: "갈라진 방향",
            claimId: "claim-price",
            takeaway:
              "싸진 것이 아닙니다. 9월에 국제 가격이 오르는 동안 국내 값이 따라 오르지 않았고, 12월에는 국제 가격이 크게 내린 동안 국내 값은 조금씩만 내렸다는 것까지가 자료입니다.",
            steps: [
              {
                id: "d-apr",
                label: "4월",
                caption:
                  "국내 휘발유가 리터당 2,000원을 넘었습니다. 값이 오른 구간을 빼고 그리지 않습니다.",
              },
              {
                id: "d-sep",
                label: "9월 둘째 주",
                caption:
                  "9월 6~10일 전국 평균 1,859.1원으로 전주보다 1.1원 내렸습니다. 17주 연속 하락입니다.",
                readout: {
                  value: "1,859.1",
                  unit: "원/리터",
                  note: "17주 연속 하락 · 낮은 값은 아닙니다",
                },
              },
              {
                id: "d-dubai",
                label: "같은 주 국제 유가",
                caption:
                  "같은 기간 두바이유는 배럴당 114.7달러로 한 주에만 14.4달러 올랐습니다.",
                readout: { value: "114.7", unit: "달러/배럴", note: "한 주간 14.4달러 상승" },
              },
              {
                id: "d-split",
                label: "갈라진 방향",
                caption:
                  "국제 가격은 오르고 국내 가격은 내렸습니다. 그 원인이 정부 대책인지는 이 위키가 말하지 않습니다.",
              },
              {
                id: "d-dec",
                label: "12월 둘째 주",
                caption:
                  "12월 6~10일 전국 평균 1,852.2원으로 30주 연속 내렸습니다. 같은 주 두바이유는 84.4달러로, 9월 둘째 주보다 30.3달러 낮습니다. 국내 값은 그사이 6.9원 내렸습니다. 이 차이의 원인도 가려낼 자료가 없습니다.",
                readout: { value: "1,852.2", unit: "원/리터", note: "30주 연속 하락 · 여전히 1,800원대" },
              },
            ],
            visual: {
              kind: "divergence",
              gapLabel:
                "방향이 갈린 것까지가 자료입니다. 환율·정제마진·수요·유류세를 가려낼 자료가 없어, 국내 값이 내린 원인은 단정하지 않습니다.",
              lanes: [
                {
                  id: "lane-dubai",
                  label: "두바이유",
                  unit: "달러/배럴",
                  direction: "up",
                  moveLabel: "한 주에 14.4달러 올랐다",
                  marks: [
                    {
                      id: "m-dubai-prev",
                      displayDate: "2026년 9월 첫째 주",
                      value: 100.3,
                      display: "100.3달러",
                      note: "114.7달러에서 한 주간 상승분 14.4달러를 되짚은 값",
                    },
                    {
                      id: "m-dubai-now",
                      displayDate: "2026년 9월 둘째 주",
                      value: 114.7,
                      display: "114.7달러",
                    },
                  ],
                },
                {
                  id: "lane-gas",
                  label: "전국 주유소 휘발유",
                  unit: "원/리터",
                  direction: "down",
                  moveLabel: "17주 연속 내렸다",
                  marks: [
                    {
                      id: "m-gas-apr",
                      displayDate: "2026년 4월",
                      value: 2000,
                      display: "2,000원 돌파",
                    },
                    {
                      id: "m-gas-sep",
                      displayDate: "2026년 9월 6~10일",
                      value: 1859.1,
                      display: "1,859.1원",
                      note: "전주보다 1.1원 하락",
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
    },
  ],

  shorts: [
    {
      id: "short-os-01",
      title: "중동 의존도를 낮춘 원유 수입처 다변화",
      summary:
        "중동에서 전쟁이 나는 동안 기대는 곳을 옮겼습니다. 다만 기름값이 싸진 것은 아닙니다.",
      youtubeId: "5ZbvXM2VsBw",
      claimIds: ["claim-share", "claim-freight", "claim-price"],
      publishedAt: "2026-09-20",
    },
  ],

  eli5: {
    intro:
      "우리나라는 기름이 안 나와서 다 사 와요. 그런데 사 오던 동네에서 전쟁이 났어요.",
    scenes: [
      {
        id: "e-os-one",
        title: "한 동네에서만 샀어요",
        say: "우리가 쓰는 기름 열 통 중 일곱 통이 중동에서 왔어요. 그 길이 막히면 큰일이 나요.",
        art: "oil-mideast",
        fact: { value: "71.5%", tone: "warm" },
        claimIds: ["claim-share"],
      },
      {
        id: "e-os-many",
        title: "여러 동네로 넓혔어요",
        say: "미국, 호주, 알제리, 남미에서도 사 오기로 했어요. 중동산 비중이 1~5월 62.8%까지 내려왔고, 3~9월엔 55.6%였다는 보도가 나왔어요. 2035년까지 50% 아래로 낮추는 게 목표예요.",
        art: "oil-spread",
        fact: { value: "55.6%", tone: "ice" },
        claimIds: ["claim-share"],
      },
      {
        id: "e-os-far",
        title: "먼 데서 사면 배삯이 더 들어요",
        say: "그래서 정부가 더 드는 배삯을 대신 내 줬어요. 정부는 그 뒤 캐나다산이 160%, 에콰도르산이 422% 늘었다고 밝혔어요.",
        art: "oil-freight",
        fact: { value: "전액 지원", tone: "ice" },
        claimIds: ["claim-freight"],
      },
      {
        id: "e-os-swap",
        title: "나라 기름을 먼저 빌려줬어요",
        say: "정유회사가 기름이 모자랄까 봐, 나라가 모아 둔 기름을 먼저 빌려주고 나중에 같은 양으로 돌려받기로 했어요.",
        art: "oil-swap",
        claimIds: ["claim-swap"],
      },
      {
        id: "e-os-cap",
        title: "값에 천장을 씌웠어요",
        say: "정유회사가 주유소에 넘기는 값에 '여기보다 비싸게 팔면 안 된다'는 선을 그었어요. 이런 건 30년 만이에요.",
        art: "oil-cap",
        fact: { value: "1,724원", tone: "ice" },
        claimIds: ["claim-cap"],
      },
    ],
    caveat: {
      text:
        "기름값이 싸진 건 아니에요. 4월에는 2,000원을 넘었고 12월에도 1,852원이에요. 30주째 조금씩 내리고 있지만, 그게 다 정부 덕분인지는 확인할 수 없어요.",
      claimIds: ["claim-price"],
    },
  },

  keyNumbers: [
    {
      id: "kn-share",
      label: "중동산 원유 비중",
      value: "71.5 → 55.6",
      unit: "%",
      caption: "2024년 → 2026년 3~9월(보도) · 1~5월 62.8% · 목표 2035년까지 50% 이하",
      claimId: "claim-share",
    },
    {
      id: "kn-ecuador",
      label: "에콰도르산 도입 증가",
      value: "422.1",
      unit: "%",
      caption: "산업통상부 발표 · 운임차액 지원 시행기(4~6월) · 캐나다산 160.8%, 아프리카산 156.7%",
      claimId: "claim-freight",
    },
    {
      id: "kn-gas",
      label: "휘발유 전국 평균",
      value: "1,852.2",
      unit: "원",
      caption: "2026년 12월 6~10일 · 30주 연속 하락 · 4월에는 2,000원을 넘었다",
      claimId: "claim-price",
    },
  ],

  timeline: [
    {
      id: "os-cap",
      date: "2026-03-13",
      displayDate: "2026년 3월 13일",
      datePrecision: "day",
      title: "석유 최고가격제 시행",
      summary:
        "석유사업법 제23조에 근거해 정유사가 주유소·대리점에 넘기는 공급가격에 상한을 뒀다. 1994년 유가 자유화 이후 30여 년 만의 가격 개입이다. 상한은 2주마다 국제유가를 반영해 다시 정한다.",
      claimIds: ["claim-cap"],
    },
    {
      id: "os-peak",
      date: "2026-04-25",
      displayDate: "2026년 4월",
      datePrecision: "month",
      title: "휘발유 2,000원 돌파",
      summary:
        "중동 사태로 국제유가가 뛰면서 국내 휘발유 가격이 리터당 2,000원을 넘었다. 이 업적은 값이 내린 구간만 그리지 않는다.",
      claimIds: ["claim-price"],
    },
    {
      id: "os-policy",
      date: "2026-07-13",
      displayDate: "2026년 7월 13일",
      datePrecision: "day",
      title: "산업통상부, 다변화 방침 발표",
      summary:
        "문신학 차관 주재 점검회의에서 중동산 비중을 50% 아래로 낮추고 미국·호주·알제리 등으로 도입선을 넓히겠다고 밝혔다. 2025년 69.1%(7억 1,100만 배럴), 2026년 1~5월 62.8%(2억 4,700만 배럴)라는 수치가 함께 공개됐다.",
      claimIds: ["claim-share"],
    },
    {
      id: "os-swap",
      date: "2026-08-24",
      displayDate: "2026년 8월 24일",
      datePrecision: "day",
      title: "비축유 스와프 재시행",
      summary:
        "정부 비축유를 정유사에 먼저 공급하고, 정유사가 해외 대체유를 들여온 뒤 같은 양을 돌려주는 방식이다. 2개월 운영하되 필요하면 연장한다.",
      claimIds: ["claim-swap"],
    },
    {
      id: "os-freight",
      date: "2026-09-14",
      displayDate: "2026년 9월 14일",
      datePrecision: "day",
      title: "다변화 운임차액 지원 재시행",
      summary:
        "비중동 지역에서 원유를 들여올 때 생기는 운임 차액을 전액 지원한다. 9월분부터 적용한다. 4~6월 시행 때는 미국산 14.2%, 캐나다산 160.8%, 에콰도르산 422.1%, 아프리카산 156.7%가 늘었다.",
      claimIds: ["claim-freight"],
    },
    {
      id: "os-plan2035",
      date: "2026-09-23",
      displayDate: "2026년 9월 23일",
      datePrecision: "day",
      title: "자원안보 계획 — 2035년까지 50% 이하",
      summary:
        "산업통상부·기획예산처가 중동 의존도를 2035년까지 50% 이하로 낮추고, 9~12월 비중동 원유 운임 차액 환급률을 25%에서 최대 100%로 올리겠다고 발표했다.",
      claimIds: ["claim-plan2035"],
    },
    {
      id: "os-q3",
      date: "2026-10-02",
      displayDate: "2026년 10월 2일",
      datePrecision: "day",
      title: "3~9월 중동산 55.6% 보도",
      summary: "1년 전 같은 기간 70.9%에서 15.3%포인트 내렸다는 보도. 집계 기관은 기사에 적혀 있지 않다.",
      claimIds: ["claim-share-q3"],
    },
    {
      id: "os-dec",
      date: "2026-12-12",
      displayDate: "2026년 12월 12일",
      datePrecision: "day",
      title: "휘발유 30주 연속 하락, 13차 최고가격",
      summary: "12월 둘째 주 전국 평균 1,852.2원. 13차 최고가격은 휘발유 1,724원으로 12차보다 60원 낮다.",
      claimIds: ["claim-price", "claim-cap"],
    },
    {
      id: "os-say",
      date: "2026-09-12",
      displayDate: "2026년 9월 12일",
      datePrecision: "day",
      title: "대통령 “중동 의존도 50%대로 낮췄다”",
      summary:
        "이재명 대통령이 소셜미디어에 70%에 이르던 중동 의존도를 50%대로 낮췄고 원유 특사 파견·장거리 수송비 보조·비축유 스와프로 공급 안정성을 유지하고 있다고 밝혔다. 이 위키가 대조한 정부 통계는 1~5월 62.8%까지이며, 6월 이후 값은 확인하지 못했다.",
      claimIds: ["claim-president"],
    },
  ],

  graph: {
    note:
      "기름이 어디서 오고, 값이 어디서 붙들리는지를 그렸다. 외교로 한 일과 " +
      "국내 규제로 한 일이 섞여 있어 나눠 표시했다.",
    entities: [
      { id: "motie", name: "산업통상부", kind: "government", isFocus: true,
        description: "다변화 방침과 지원 제도를 운영하는 쪽" },
      { id: "mideast", name: "중동", kind: "place",
        description: "2024년 기준 원유의 71.5%가 오던 곳. 2026년 전쟁이 벌어졌다" },
      { id: "others", name: "미국·호주·남미 등", kind: "place",
        description: "새로 넓힌 수입처" },
      { id: "refiners", name: "정유사", kind: "company",
        description: "원유를 들여와 정제하는 쪽. 공급가격에 상한이 걸렸다" },
      { id: "reserve", name: "정부 비축유", kind: "project",
        description: "위기 때 먼저 빌려주는 재고. 위기 전 정부·민간 합산 약 206.9일분" },
      { id: "drivers", name: "운전자", kind: "group",
        description: "주유소에서 값을 치르는 쪽" },
    ],
    relations: [
      {
        id: "os-r-cap",
        fromId: "motie",
        toId: "refiners",
        label: "주유소에 넘기는 공급가격에 상한을 뒀다. 30여 년 만이다.",
        startDate: "2026-03-13",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-cap"],
      },
      {
        id: "os-r-mideast",
        fromId: "mideast",
        toId: "refiners",
        label: "원유의 대부분이 오던 길. 2024년 71.5%에서 2026년 1~5월 62.8%로 줄었고, 3~9월엔 55.6%로 보도됐다.",
        startDate: "2024",
        startPrecision: "year",
        assertionType: "FACT",
        claimIds: ["claim-share", "claim-share-q3"],
      },
      {
        id: "os-r-others",
        fromId: "others",
        toId: "refiners",
        label: "새로 넓힌 길. 운임 차액을 정부가 전액 지원한다.",
        startDate: "2026-09-14",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-freight"],
      },
      {
        id: "os-r-swap",
        fromId: "reserve",
        toId: "refiners",
        label: "먼저 공급하고 같은 양을 돌려받는다.",
        startDate: "2026-08-24",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-swap"],
      },
      {
        id: "os-r-price",
        fromId: "refiners",
        toId: "drivers",
        label: "국제 유가가 오르는 동안 국내 가격은 17주 연속 내렸다. 인과는 단정하지 않는다.",
        startDate: "2026-09",
        startPrecision: "month",
        assertionType: "INTERPRETATION",
        claimIds: ["claim-price"],
      },
    ],
  },

  counterpoints: [
    {
      id: "os-cp-cheap",
      question: "기름값이 싸졌나?",
      response:
        "아니다. 2026년 4월 휘발유는 리터당 2,000원을 넘었고, 12월 둘째 주에도 전국 평균 1,852.2원이다. 30주 연속 내렸지만 9월 이후로는 한 주에 1원 안팎씩 내렸다. 이 업적이 말하는 것은 값이 싸졌다는 것이 아니라, 국제 유가가 오르는 동안 국내 값이 따라 오르지 않았다는 것이다. 같은 주 두바이유는 배럴당 114.7달러로 한 주에만 14.4달러 올랐는데 국내 휘발유는 1.1원 내렸고, 이것이 17주째였다. 값이 오른 구간을 빼고 내린 구간만 그리지 않는다.",
      claimIds: ["claim-price"],
    },
    {
      id: "os-cp-cause",
      question: "값이 안 오른 게 정부 덕인가?",
      response:
        "이 위키는 그렇게 말하지 않는다. 최고가격제가 정유사 공급가격에 상한을 씌운 것은 사실이고 그 시점 이후 국내 가격이 국제 가격을 덜 따라간 것도 사실이지만, 환율·정제마진·수요·유류세 같은 다른 요인을 가려낼 자료가 없다. 청정계곡의 경쟁률에서도 재난기본소득의 소비 효과에서도 인과를 단정하지 않았고, 여기서도 같다. 대책이 있었다는 것과 그 대책이 원인이라는 것은 다른 말이다.",
      claimIds: ["claim-cap", "claim-price"],
    },
    {
      id: "os-cp-fifty",
      question: "중동 의존도가 정말 50%대인가?",
      response:
        "연간 정부 통계로는 아직 확인하지 못했다. 다만 3~9월로는 그렇다는 보도가 있다. 이 대통령은 2026년 9월 12일 “70%에 이르던 원유 중동 의존도를 50%대로 낮췄다”고 밝혔다. 산업통상부가 공개한 수치는 2026년 1~5월 누계 62.8%였고, 10월 2일 관세청 간담회를 전한 보도는 3~9월 중동산 비중을 55.6%로 적었다. 발언과 어긋나지 않는다. 다만 기간이 3~9월이고 기사가 집계 기관을 밝히지 않았다. 그래서 대통령 발언은 여전히 ‘누가 말했는지’를 밝혀 주장으로 싣는다.",
      claimIds: ["claim-president", "claim-share", "claim-share-q3"],
    },
    {
      id: "os-cp-reserve",
      question: "비축은 충분한가?",
      response:
        "국회 입법조사처는 위기 전 정부·민간 합산 비축량이 약 206.9일분, 정부 직접 관리 전략비축유가 국제에너지기구 기준 약 116일분이라고 밝히면서, 스와프로 얼마를 썼고 이후 어느 수준까지 회복했는지가 충분히 공개되지 않았다고 지적했다. 방출 기준도 “민간재고가 일정 비율 이상 감소할 경우”라고만 돼 있어 어느 수준을 요건으로 삼는지 명확하지 않다는 비판이 따랐다. 또 국내 정유 설비가 오랫동안 중동산 중질·고유황 원유에 맞춰져 있어, 다른 지역 원유를 늘리면 추가 비용이 생길 수 있다는 지적도 함께 나왔다.",
      claimIds: ["claim-reserve"],
    },
  ],

  claims: [
    {
      id: "claim-share",
      text:
        "산업통상부는 2026년 7월 13일 원유 수입 중 중동산 비중이 2025년 69.1%(7억 1,100만 배럴), 2026년 1~5월 62.8%(2억 4,700만 배럴)라고 밝히고, 미국·호주·알제리 등으로 도입선을 넓혀 50% 아래로 낮추겠다고 발표했다. 국회 입법조사처 분석에 따르면 2024년 기준 중동산 비중은 71.5%였고 사우디·미국·UAE 세 나라가 전체의 62.3%를 차지했다.",
      assertionType: "FACT",
      sourceIds: ["src-seoul-oil", "src-energy-oil"],
      verified: true,
    },
    {
      id: "claim-share-q3",
      text:
        "중앙이코노미뉴스는 2026년 10월 2일 관세청 간담회를 전하며 올해 3~9월 전체 원유 수입에서 중동산 비중이 55.6%로 전년 같은 기간(70.9%)보다 15.3%포인트 낮아졌고, 비중동산 비중은 29.1%에서 44.4%로 높아졌다고 보도했다. 기사는 집계 기관을 밝히지 않았다.",
      assertionType: "FACT",
      sourceIds: ["src-joongang-oil-1002"],
      verified: true,
    },
    {
      id: "claim-plan2035",
      text:
        "산업통상부와 기획예산처는 2026년 9월 23일 자원안보 계획을 발표하며 약 70%인 원유 중동 의존도를 2035년까지 50% 이하로 낮추고, 9~12월 비중동 원유 운임 차액 환급률을 25%에서 최대 100%로 한시 확대한다고 밝혔다. 김정관 장관은 10월 6일 국정감사에서 2035년까지 비중동산 비중을 50%로 높이겠다고 했다. 목표다.",
      assertionType: "CLAIM",
      assertedBy: "산업통상부",
      sourceIds: ["src-hk-oil-0923", "src-mtn-oil-1006"],
      verified: true,
    },
    {
      id: "claim-freight",
      text:
        "산업통상부는 2026년 9월 14일 원유 수급 긴급 점검회의에서 비중동 지역 원유 도입 시 발생하는 운임 차액을 전액 지원하는 다변화 운임차액 지원을 9월분부터 재시행한다고 밝혔다. 산업통상부는 4~6월 시행 결과 미국산 14.2%, 캐나다산 160.8%, 에콰도르산 422.1%, 아프리카산 156.7%가 증가했다고 밝혔다. 이 증가가 운임 지원 때문인지는 정부의 판단이다.",
      assertionType: "CLAIM",
      assertedBy: "산업통상부",
      sourceIds: ["src-asiae-oil"],
      verified: true,
    },
    {
      id: "claim-swap",
      text:
        "정부는 2026년 8월 24일 비축유 스와프를 재시행했다. 정부 비축유를 정유사에 선제 공급하고 정유사가 해외 대체유를 도입한 뒤 같은 양을 반환하는 방식으로, 2개월간 운영하되 필요시 연장한다. 정부는 7~8월 도입 원유를 전년 대비 100% 이상, 9~10월은 전년 대비 90% 이상 확보했다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "대한민국 정부",
      sourceIds: ["src-asiae-oil"],
      verified: true,
    },
    {
      id: "claim-cap",
      text:
        "정부는 2026년 3월 13일 0시부터 석유사업법 제23조에 근거해 석유 최고가격제를 시행했다. 주유소 판매가격이 아니라 국내 4대 정유사가 주유소·대리점에 출고하는 공급가격에 상한을 두는 방식이며, 2주마다 국제유가 변동을 반영해 재조정한다. 1994년 유가 자유화 이후 30여 년 만의 가격 개입이다. 2026년 8월 21일 지정된 9차 최고가격은 휘발유 리터당 1,784원, 경유 1,773원, 등유 1,380원이었다. 12월 12일 0시부터 2주간 적용되는 13차 최고가격은 휘발유 1,724원, 경유 1,713원, 등유 1,320원으로 12차보다 각각 60원 낮다.",
      assertionType: "FACT",
      sourceIds: ["src-kuki-oil", "src-fn-oil", "src-etoday-oil-1212"],
      verified: true,
    },
    {
      id: "claim-price",
      text:
        "2026년 9월 6~10일 전국 주유소 휘발유 평균 판매가는 리터당 1,859.1원으로 전주보다 1.1원 내렸고, 이는 17주 연속 하락이다. 경유는 1,844.0원이다. 같은 기간 두바이유는 배럴당 114.7달러로 한 주간 14.4달러 올랐다. 2026년 4월에는 국내 휘발유 가격이 리터당 2,000원을 넘은 바 있다. " +
        "12월 6~10일 휘발유 평균은 1,852.2원으로 전주보다 1.2원 내려 30주 연속 하락했고, 경유는 1,840.1원, 서울 휘발유는 1,896.2원이었다. 같은 주 두바이유는 배럴당 84.4달러로 2.7달러 내렸다.",
      assertionType: "FACT",
      sourceIds: ["src-fn-oil", "src-mt-oil", "src-etoday-oil-1212", "src-herald-oil-1212"],
      verified: true,
    },
    {
      id: "claim-president",
      text:
        "이재명 대통령은 2026년 9월 12일 소셜미디어를 통해 “70%에 이르던 원유 중동 의존도”를 “50%대로 낮췄다”고 밝히고, 원유 특사 파견 등 원유 외교 강화, 장거리 원유 수송비 보조, 전략 비축유 스와프제 도입, 최고가격제와 수출 물량 통제로 공급과 가격을 유지하고 있다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "이재명 대통령",
      sourceIds: ["src-seoul-say"],
      verified: true,
    },
    {
      id: "claim-reserve",
      text:
        "국회 입법조사처는 위기 이전 정부·민간 합산 석유 비축량이 약 206.9일분, 정부가 직접 관리하는 전략비축유가 국제에너지기구 기준 약 116일분이며 6월까지 시행된 스와프 규모가 약 2,100만 배럴이라고 밝혔다. 그러면서 민간재고와 비축유 스와프를 얼마나 사용했고 어느 수준까지 회복했는지가 충분히 공개되지 않았고, 방출 요건이 구체화되지 않았다고 지적했다. 국내 정유사 설비가 중동산 중질·고유황 원유에 최적화돼 있어 다른 지역 원유 확대 시 추가 비용이 발생할 수 있다는 지적도 함께 제기됐다.",
      assertionType: "FACT",
      sourceIds: ["src-energy-oil"],
      verified: true,
    },
  ],

  sources: [
    {
      id: "src-seoul-oil",
      title: "정부 “원유 중동산 비중 50% 아래로 낮추고 다변화”",
      url: "https://www.seoul.co.kr/news/economy/2026/07/14/20260714032005",
      publisher: "서울신문",
      publishedAt: "2026-07-14",
      type: "press",
      license: "quotable",
      quote:
        "지난해 중동산 원유는 69.1%(7억 1100만 배럴), 올해 1~5월은 " +
        "62.8%(2억 4700만 배럴)였다. 정부는 미국·호주·알제리 등으로 도입선을 " +
        "넓혀 중동산 비중을 50% 아래로 낮추기로 했다.",
    },
    {
      id: "src-asiae-oil",
      title: "‘중동 긴장 재고조’에 원유 수급 긴급 점검…산업부 “9월분부터 다변화 운임차액 지원”",
      url: "https://view.asiae.co.kr/article/2026091410283056156",
      publisher: "아시아경제",
      publishedAt: "2026-09-14",
      type: "press",
      license: "quotable",
      quote:
        "비중동지역에서 원유 도입 시 발생하는 운임차액을 전액 지원한다. " +
        "4~6월 시행 결과 미국산 14.2%, 캐나다산 160.8%, 에콰도르산 422.1%, " +
        "아프리카산 156.7% 증가했다. 비축유 스와프는 8월 24일 재시행했다.",
    },
    {
      id: "src-fn-oil",
      title: "국제유가 뛰었지만 국내 기름값 소폭 내려…휘발유 평균 1859.1원",
      url: "https://www.fnnews.com/news/202609120832262658",
      publisher: "파이낸셜뉴스",
      publishedAt: "2026-09-12",
      type: "press",
      license: "quotable",
      quote:
        "휘발유 1859.1원(전주 대비 1.1원 하락, 17주 연속 하락), 경유 1844.0원. " +
        "같은 기간 두바이유는 배럴당 114.7달러로 1주간 14.4달러 올랐다. " +
        "9차 최고가격은 휘발유 1784원, 경유 1773원, 등유 1380원이다.",
    },
    {
      id: "src-kuki-oil",
      title: "‘정유사 공급가’ 초점, 석유 최고가격제 시행됐지만…출렁이는 유가 반영될까",
      url: "https://www.kukinews.com/article/view/kuk202603120231",
      publisher: "쿠키뉴스",
      publishedAt: "2026-03-12",
      type: "press",
      license: "quotable",
      quote:
        "주유소 판매가격이 아니라 정유사의 공급가격에 상한을 두는 방식이다. " +
        "석유사업법 제23조에 근거하며, 최고가격은 2주마다 국제유가 변동을 " +
        "반영해 재조정한다. 1994년 유가 자유화 이후 30여 년 만이다.",
    },
    {
      id: "src-joongang-oil-1002",
      title: "중동산 원유 의존도 70.9%→55.6%...수입선 다변화 속도",
      url: "https://www.joongangenews.com/news/articleView.html?idxno=552439",
      publisher: "중앙이코노미뉴스",
      publishedAt: "2026-10-02",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-hk-oil-0923",
      title: "중동 원유 의존도 50% 밑으로…정부, 비중동 수입 운송비 전액 지원",
      url: "https://www.hankyung.com/article/202609233699i",
      publisher: "한국경제",
      publishedAt: "2026-09-23",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mtn-oil-1006",
      title: "정부, 원유 중동 편중 줄인다…2035년 比중동산 50%까지 높이기로",
      url: "https://news.mtn.co.kr/news-detail/2026100610270875221",
      publisher: "머니투데이방송",
      publishedAt: "2026-10-06",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-etoday-oil-1212",
      title: "주유소 기름값 30주째 하락…서울 휘발유 4주 연속 1800원대",
      url: "https://www.etoday.co.kr/news/view/2660016",
      publisher: "이투데이",
      publishedAt: "2026-12-12",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-herald-oil-1212",
      title: "기름값 30주째 내렸지만 여전히 1800원대…정부, 석유 최고가 60원 인하",
      url: "https://biz.heraldcorp.com/article/10967324",
      publisher: "헤럴드경제",
      publishedAt: "2026-12-12",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mt-oil",
      title: "공급가 묶어도 치솟는 기름값…리터당 2000원 돌파, 어디까지 오르나",
      url: "https://www.mt.co.kr/economy/2026/04/25/2026042510362822741",
      publisher: "머니투데이",
      publishedAt: "2026-04-25",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-seoul-say",
      title: "[속보] 李 대통령 “유가 급등 걱정 안해도 돼… 중동 의존도 낮춰”",
      url: "https://www.seoul.co.kr/news/politics/president/2026/09/12/20260912500092",
      publisher: "서울신문",
      publishedAt: "2026-09-12",
      type: "interview",
      license: "quotable",
      quote:
        "70%에 이르던 원유 중동 의존도를 50%대로 낮췄다. 원유 특사 파견 등 " +
        "원유 외교를 강화하고 장거리 원유 수송비를 보조했으며, 전략 비축유 " +
        "스와프제 도입으로 원유 공급 안정성을 유지하고 있다 (이재명 대통령)",
    },
    {
      id: "src-energy-oil",
      title: "[2026 국감] 호르무즈 위기에 흔들린 석유 공급망…비축·조달 전략 작동했나",
      url: "https://www.energydaily.co.kr/news/articleView.html?idxno=202892",
      publisher: "에너지데일리",
      type: "press",
      license: "quotable",
      quote:
        "위기 이전 정부·민간 합산 비축량은 약 206.9일분, 정부 직접 관리 " +
        "전략비축유는 IEA 기준 약 116일분이다. 2024년 기준 원유의 71.5%를 " +
        "중동에서 수입하며 상위 3개국이 전체의 62.3%를 점유한다. " +
        "민간재고와 비축유 스왑을 얼마나 사용했고 이후 어느 수준까지 " +
        "회복했는지 충분히 공개되지 않았다 (국회 입법조사처)",
    },
  ],
};

export const oilSupply = achievementSchema.parse(raw);
