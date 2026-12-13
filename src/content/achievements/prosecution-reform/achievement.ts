import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 검찰개혁 — 수사와 기소를 나눈다.
 *
 * 대통령 시기의 첫 업적이다. 앞선 업적들과 성격이 다른 점이 둘 있다.
 *
 * ★ 2026년 10월 2일 시행됐다.
 *   처음 쓴 2026년 9월 19일에는 시행 전이라 "폐지하기로 정해졌다"로 적었다.
 *   2026-12-13 갱신에서 실제 출범(검찰청 폐지, 중수청 1,900명·66.1%로 출범, 공소청은 검사 정원의 약 80~85%),
 *   초대 중수청장 임명, 출범 한 달의 송치·이첩 수치를 보도로 대조해 더했다.
 *   형사사법정보시스템 2단계(12월 예정)가 실제로 열렸는지는 확인하지 못했다.
 *
 * ★ 진행 중인 시기다.
 *   성남시장과 경기도지사 시기는 끝난 일이라 결말까지 적을 수 있었다. 여기는
 *   아니다. 일산대교처럼 뒤에 뒤집히는 일이 생길 수 있으므로 기준일을 밝힌다.
 *
 * ★ 법은 국회가 만든다.
 *   대통령의 단독 성과로 적지 않는다. 무상급식을 세 시정에 나눠 적은 것과 같다.
 *
 * ★ 반대를 싣는다.
 *   수사력 공백 우려와 준비 부족 지적이 컸다. 중수청 지원자가 정원의 61.3%에
 *   그친 것도 그대로 적는다. 감추면 공격거리가 되고, 적으면 근거가 된다.
 */

const raw: AchievementInput = {
  id: "prosecution-reform",
  slug: "prosecution-reform",
  title: "검찰개혁",
  subtitle: "한 기관이 쥐던 수사와 기소를 둘로 나눈다",
  kicker: "주요 정책",
  categories: ["institution"],
  featured: true,
  summary:
    "수사와 기소를 한 기관이 함께 쥐던 구조를 바꾸는 일이다. 2026년 3월 국회가 " +
    "중대범죄수사청법과 공소청법을 통과시켰고, 2026년 10월 2일 시행됐다. " +
    "검찰청은 78년 만에 폐지되고 수사는 행정안전부 산하 중수청이, 기소와 공소유지는 " +
    "공소청이 맡는다. 중수청은 정원의 66.1%인 1,900명으로 수장 없이 출범했고 10월 중순 초대 청장이 임명됐다. " +
    "출범 한 달 동안 공소청에 송치한 사건은 3건이었다.",
  type: "policy",
  publishStatus: "published",
  sourceNote:
    "법 통과와 시행일은 법령 원문으로, 출범 당시 인원과 이후 운영 상황은 보도로 확인했습니다. " +
    "이 업적은 2026년 12월 13일 기준입니다. 출범 뒤 수치는 10월~11월 초 보도까지이고, " +
    "12월 예정이던 형사사법정보시스템 기능 보강이 실제로 이뤄졌는지는 확인하지 못했습니다.",

  headlineKeyNumberId: "kn-when",

  scenes: [
    {
      id: "explain",
      kind: "explainer",
      heading: "한 기관이 쥐던 두 일",
      lede:
        "구조·권한·시점·준비는 서로 다른 이야기입니다. 막대 하나로 넷을 말할 수 " +
        "없어 한 장씩 그렸습니다. 셋째 장에서는 손잡이를 끌어 시점을 직접 옮겨 " +
        "볼 수 있습니다 — 기준일을 넘기면 화면이 그렇게 밝힙니다.",
      claimIds: ["claim-law", "claim-agencies", "claim-staffing"],
      explainer: {
        note:
          "이 업적의 시행일은 2026년 10월 2일이고 기준일은 12월 13일입니다. " +
          "그림은 일어난 것과 남은 일을 나눠 그립니다.",
        chapters: [
          {
            id: "split",
            question: "한 기관이 쥐던 두 일이 어디로 가나?",
            heading: "갈라지는 몸",
            claimId: "claim-law",
            takeaway:
              "하나가 둘이 되는 것이 아닙니다. 하나가 없어지고 둘이 생기는 것입니다.",
            steps: [
              {
                id: "sp-one",
                label: "한 기관",
                caption:
                  "검찰청이 수사와 기소를 함께 맡아 왔습니다. 죄를 찾아내는 일과 재판에 넘기는 일입니다.",
              },
              {
                id: "sp-loop",
                label: "이어진 구조",
                caption:
                  "찾아내는 일과 재판에 넘기는 일이 한 기관 안에서 이어집니다. 이 구조를 바꾸자는 것이 이 개혁입니다.",
              },
              {
                id: "sp-split",
                label: "법이 정한 갈림",
                caption:
                  "2026년 3월 국회가 중대범죄수사청법과 공소청법을 통과시켰습니다. 수사는 중수청으로, 기소는 공소청으로 갑니다.",
                readout: { value: "2026년 3월", note: "국회 본회의 통과" },
              },
              {
                id: "sp-end",
                label: "검찰청 폐지",
                caption:
                  "2026년 10월 2일 검찰청은 78년 만에 폐지됐습니다. 두 일이 옮겨 가고 원래 기관은 남지 않았습니다.",
                readout: { value: "2026. 10. 2.", note: "시행일" },
              },
            ],
            visual: {
              kind: "split-powers",
              origin: { label: "검찰청", endLabel: "2026.10.2 폐지" },
              loopLabel: "한 기관 안에서 이어진다",
              whenLabel: "2026년 10월 2일 시행",
              branches: [
                {
                  id: "b-inv",
                  label: "중대범죄수사청",
                  power: "수사",
                  note: "행정안전부 산하",
                },
                { id: "b-ind", label: "공소청", power: "기소" },
              ],
            },
          },
          {
            id: "powers",
            question: "그러면 검사에게는 무엇이 남나?",
            heading: "권한이 가는 곳",
            claimId: "claim-agencies",
            takeaway:
              "검사는 수사를 시작할 수 없게 되고, 재판에 넘기고 그 재판을 끌고 가는 일만 맡습니다.",
            steps: [
              {
                id: "pw-all",
                label: "쥐던 네 가지",
                caption: "수사 개시, 영장 청구, 기소, 공소유지입니다.",
              },
              {
                id: "pw-inv",
                label: "수사는 중수청으로",
                caption:
                  "권력형 부패범죄와 대규모 경제범죄 등의 수사는 신설되는 중대범죄수사청이 맡습니다.",
              },
              {
                id: "pw-ind",
                label: "나머지는 공소청으로",
                caption: "영장 청구와 기소, 공소유지는 공소청이 맡습니다.",
              },
              {
                id: "pw-actor",
                label: "잃는 것과 남는 것",
                caption:
                  "검사는 수사개시권을 완전히 잃고, 영장 청구·기소·공소유지 업무만 맡게 됩니다.",
                readout: {
                  value: "수사개시권",
                  note: "검사가 잃는 권한 · 현행 검사 정원은 2,292명",
                },
              },
            ],
            visual: {
              kind: "powers-ledger",
              fromLabel: "검찰청이 쥐던 것",
              actor: "검사",
              lostPowerId: "p-open",
              lostLabel: "수사개시권을 잃는다",
              keptLabel: "영장 청구·기소·공소유지를 맡는다",
              holders: [
                { id: "h-inv", label: "중대범죄수사청", note: "행정안전부 산하" },
                { id: "h-ind", label: "공소청", note: "검사가 일하는 곳" },
              ],
              powers: [
                { id: "p-open", label: "수사 개시", holderId: "h-inv" },
                { id: "p-warrant", label: "영장 청구", holderId: "h-ind" },
                { id: "p-indict", label: "기소", holderId: "h-ind" },
                { id: "p-keep", label: "공소유지", holderId: "h-ind" },
              ],
            },
          },
          {
            id: "when",
            question: "그래서 검찰청은 없어졌나?",
            heading: "그날이 왔다",
            claimId: "claim-launch",
            takeaway:
              "검찰청은 없어졌고 두 기관이 일을 시작했습니다. 다만 사람과 전산이 덜 갖춰진 채 출발했습니다.",
            steps: [
              {
                id: "wh-pass",
                label: "2026년 3월",
                caption:
                  "국회 본회의가 중대범죄수사청법과 공소청법을 통과시켰습니다. 검찰청 폐지가 정해졌습니다.",
              },
              {
                id: "wh-start",
                label: "2026년 10월 2일",
                caption:
                  "중수청과 공소청이 출범했습니다. 두 기관 모두 수장 없이 시작했고, 중수청에는 첫날 고소·고발이 접수됐습니다. 전산이 갖춰지지 않아 고발장을 손으로 받기도 했습니다.",
                readout: { value: "2026. 10. 2.", note: "출범 · 검찰청 폐지" },
              },
              {
                id: "wh-chief",
                label: "2026년 10월 중순",
                caption:
                  "10월 15일 김지용 초대 중수청장이 임명됐고, 19일 대통령이 임명장을 주며 “네 편과 내 편을 가리지 말라”고 했습니다.",
              },
              {
                id: "wh-asof",
                label: "2026년 12월 13일",
                caption:
                  "이 위키의 기준일입니다. 공소청이 기존 인지 사건을 직접 수사할 수 있는 기한은 12월 30일까지입니다.",
              },
            ],
            visual: {
              kind: "timeline-gate",
              start: "2026-02",
              end: "2026-12-31",
              spanLabel: "통과에서 시행까지 약 일곱 달",
              futureLabel: "기준일 뒤는 예정입니다",
              marks: [
                {
                  id: "m-pass",
                  date: "2026-03",
                  displayDate: "2026년 3월",
                  label: "중수청법·공소청법이 국회 본회의를 통과했습니다.",
                  status: "done",
                },
                {
                  id: "m-start",
                  date: "2026-10-02",
                  displayDate: "2026년 10월 2일",
                  label: "중수청·공소청이 출범하고 검찰청이 폐지됐습니다.",
                  status: "done",
                },
                {
                  id: "m-chief",
                  date: "2026-10-15",
                  displayDate: "2026년 10월 15일",
                  label: "초대 중수청장이 임명됐습니다.",
                  status: "done",
                },
                {
                  id: "m-asof",
                  date: "2026-12-13",
                  displayDate: "2026년 12월 13일",
                  label: "이 위키의 기준일입니다.",
                  status: "asof",
                },
                {
                  id: "m-cutoff",
                  date: "2026-12-30",
                  displayDate: "2026년 12월 30일",
                  label: "공소청이 기존 인지 사건을 직접 수사할 수 있는 마지막 날입니다.",
                  status: "planned",
                },
              ],
            },
          },
          {
            id: "staffing",
            question: "새 기관은 사람을 채웠나?",
            heading: "자리와 사람",
            claimId: "claim-staffing",
            takeaway:
              "정원의 3분의 2로 출발했습니다. 특히 간부급 자리가 많이 비었습니다.",
            steps: [
              {
                id: "se-capacity",
                label: "자리",
                caption: "중대범죄수사청 정원은 2,874명입니다.",
              },
              {
                id: "se-applied",
                label: "지원",
                caption:
                  "출범 보름 전인 2026년 9월 16일 기준 1,761명이 지원했습니다. 정원의 61.3%였습니다.",
              },
              {
                id: "se-open",
                label: "출범",
                caption:
                  "10월 2일 1,900명(잠정)으로 출범했습니다. 정원의 66.1%입니다.",
                readout: { value: "66.1", unit: "%", note: "정원 2,874명 · 출범 1,900명(잠정)" },
              },
              {
                id: "se-gap",
                label: "덜 찬 자리",
                caption:
                  "974자리가 비었습니다. 4급 171명, 5급 242명이 부족해 수사를 지휘할 간부가 모자랐습니다.",
              },
              {
                id: "se-ref",
                label: "견줄 수 있는 수",
                caption:
                  "검사 정원은 2,292명이고, 공소청은 그 80~85%인 약 1,900명으로 출범했습니다. 같은 눈금 위에 놓은 것일 뿐, 두 수가 같은 것을 세지는 않습니다.",
                readout: { value: "2,292", unit: "명", note: "검사 정원" },
              },
            ],
            visual: {
              kind: "seats",
              unit: "명",
              per: 50,
              capacity: { label: "중대범죄수사청 정원", value: 2874 },
              filled: { label: "출범 때 충원(잠정)", value: 1900 },
              gapLabel: "채워지지 않은 자리",
              reference: {
                label: "검사 정원",
                value: 2292,
                note: "두 수를 같은 눈금 위에 놓았을 뿐입니다.",
              },
            },
          },
        ],
      },
    },
  ],

  shorts: [],

  eli5: {
    intro:
      "죄를 밝히는 일과 재판에 넘기는 일을 한 곳이 다 했어요. 그걸 둘로 나누는 이야기예요.",
    scenes: [
      {
        id: "e-pr-one",
        title: "한 곳이 둘 다 했어요",
        say: "누가 죄를 지었는지 찾아내는 일(수사)과, 그 사람을 재판에 넘기는 일(기소)을 검찰이 함께 했어요.",
        art: "pr-onehand",
        fact: { value: "수사 + 기소", tone: "warm" },
        claimIds: ["claim-law"],
      },
      {
        id: "e-pr-why",
        title: "왜 나누자고 했을까요",
        say: "찾아낸 사람이 직접 재판에 넘기면, 스스로 한 일을 스스로 점검하는 셈이에요. 서로 다른 곳이 맡으면 한쪽이 다른 쪽을 볼 수 있어요.",
        art: "pr-split",
        fact: { value: "나누기", tone: "ice" },
        claimIds: ["claim-law"],
      },
      {
        id: "e-pr-law",
        title: "2026년 3월, 법이 만들어졌어요",
        say: "국회가 법을 두 개 통과시켰어요. 하나는 수사를 맡을 곳을 만드는 법, 다른 하나는 기소를 맡을 곳을 만드는 법이에요.",
        art: "pr-law",
        fact: { value: "2026년 3월", tone: "ice" },
        claimIds: ["claim-law"],
      },
      {
        id: "e-pr-two",
        title: "두 곳으로 갈라져요",
        say: "수사는 중대범죄수사청이, 재판에 넘기는 일은 공소청이 해요. 2026년 10월 2일, 검찰청이라는 이름은 78년 만에 사라졌어요.",
        art: "pr-newoffice",
        fact: { value: "중수청 · 공소청", tone: "ice" },
        claimIds: ["claim-law", "claim-agencies", "claim-launch"],
      },
      {
        id: "e-pr-people",
        title: "그런데 사람이 덜 모였어요",
        say: "새로 만든 중수청에 2,874자리가 필요한데 1,900명으로 시작했어요. 셋 중 둘쯤이에요. 일을 이끌 간부 자리가 특히 많이 비었어요.",
        art: "pr-staffing",
        fact: { value: "66.1%", tone: "warm" },
        claimIds: ["claim-launch"],
      },
      {
        id: "e-pr-notyet",
        title: "2026년 10월 2일, 실제로 바뀌었어요",
        say: "두 기관이 문을 열었어요. 처음엔 우두머리도 없고 컴퓨터 시스템도 덜 갖춰졌어요. 첫 한 달 동안 재판에 넘기라고 보낸 사건은 세 건이었어요.",
        art: "pr-notyet",
        fact: { value: "10월 2일", tone: "warm" },
        claimIds: ["claim-launch", "claim-first-month"],
      },
    ],
    caveat: {
      text:
        "문은 열었지만 아직 자리를 잡는 중이에요. 첫 몇 달의 숫자로 이 개혁이 잘됐는지 못됐는지 판단하기는 일러요.",
      claimIds: ["claim-launch", "claim-first-month"],
    },
  },

  keyNumbers: [
    {
      id: "kn-when",
      label: "시행일",
      value: "2026. 10. 2.",
      caption: "검찰청 78년 만에 폐지 · 중수청·공소청 출범",
      claimId: "claim-launch",
    },
    {
      id: "kn-staff",
      label: "중수청 출범 충원율",
      value: "66.1",
      unit: "%",
      caption: "정원 2,874명 · 출범 1,900명(잠정) · 9월 지원율 61.3%",
      claimId: "claim-launch",
    },
    {
      id: "kn-prosecutors",
      label: "검사 정원",
      value: "2,292",
      unit: "명",
      caption: "수사개시권을 잃고 기소·공소유지를 맡는다 · 공소청은 약 80~85%로 출범",
      claimId: "claim-ind-staff",
    },
    {
      id: "kn-referred",
      label: "출범 한 달 송치",
      value: "3",
      unit: "건",
      caption: "10월 30일까지 · 모두 서울중수청 마약 사건",
      claimId: "claim-first-month",
    },
  ],

  timeline: [
    {
      id: "pr-pass",
      date: "2026-03",
      displayDate: "2026년 3월",
      datePrecision: "month",
      title: "중수청법·공소청법 국회 통과",
      summary:
        "수사와 기소를 분리하는 두 법이 국회 본회의를 통과했다. 검찰청 폐지가 정해졌다.",
      claimIds: ["claim-law"],
    },
    {
      id: "pr-prep",
      date: "2026-09-16",
      displayDate: "2026년 9월 16일",
      datePrecision: "day",
      title: "출범 준비 현황 공개",
      summary:
        "중수청 정원 2,874명에 1,761명(61.3%)이 지원한 것으로 알려졌다. 현행 검사 정원은 2,292명이다.",
      claimIds: ["claim-staffing"],
    },
    {
      id: "pr-start",
      date: "2026-10-02",
      displayDate: "2026년 10월 2일",
      datePrecision: "day",
      title: "중수청·공소청 출범, 검찰청 폐지",
      summary:
        "행정안전부 산하 중대범죄수사청이 정원의 66.1%인 1,900명으로, 공소청이 검사 정원의 약 80~85%로 출범했다. 두 기관 모두 수장이 없었고 전산이 덜 갖춰져 첫날 고발장을 손으로 받기도 했다.",
      claimIds: ["claim-law", "claim-agencies", "claim-launch", "claim-ind-staff"],
    },
    {
      id: "pr-chief",
      date: "2026-10-15",
      displayDate: "2026년 10월 15일",
      datePrecision: "day",
      title: "초대 중수청장 임명",
      summary:
        "출범 13일 만에 김지용 초대 중수청장이 임명됐다. 19일 임명장을 준 대통령은 “네 편과 내 편을 가리지 말고 원칙에 따라” 처리하라고 했다.",
      claimIds: ["claim-chief"],
    },
    {
      id: "pr-month",
      date: "2026-11-02",
      displayDate: "2026년 11월 2일",
      datePrecision: "day",
      title: "출범 한 달 — 송치 3건",
      summary:
        "10월 30일까지 공소청에 송치한 사건은 3건으로 모두 마약 사건이었다. 경찰이 통보한 사건 2,002건 가운데 중수청이 이첩을 요구한 것은 1건이었다(10월 20일 기준).",
      claimIds: ["claim-first-month"],
    },
  ],

  graph: {
    note:
      "한 기관이 쥐던 두 일이 어디로 갈라지는지를 그렸다. " +
      "연표에서 시점을 옮기면 그때까지 성립한 관계만 남는다.",
    entities: [
      { id: "assembly", name: "국회", kind: "government", isFocus: true,
        description: "중수청법·공소청법을 통과시킨 곳" },
      { id: "prosecution", name: "검찰청", kind: "government",
        description: "수사와 기소를 함께 맡아 온 기관. 2026년 10월 2일 폐지됐다" },
      { id: "investigation", name: "중대범죄수사청", kind: "government",
        description: "행정안전부 산하. 권력형 부패·대규모 경제범죄 수사. 정원 66.1%로 출범" },
      { id: "indictment", name: "공소청", kind: "government",
        description: "영장 청구와 기소, 공소유지를 맡는다" },
      { id: "prosecutors", name: "검사", kind: "group",
        description: "수사개시권을 잃는다. 현행 정원 2,292명" },
      { id: "citizens", name: "국민", kind: "group",
        description: "형사사법 절차의 상대편" },
    ],
    relations: [
      {
        id: "pr-r-both",
        fromId: "prosecution",
        toId: "citizens",
        label: "수사와 기소를 한 기관이 함께 맡아 왔다.",
        startDate: "2026-03",
        startPrecision: "month",
        assertionType: "FACT",
        claimIds: ["claim-law"],
      },
      {
        id: "pr-r-pass",
        fromId: "assembly",
        toId: "prosecution",
        label: "중수청법과 공소청법을 통과시켜 검찰청 폐지를 정했다.",
        startDate: "2026-03",
        startPrecision: "month",
        assertionType: "FACT",
        claimIds: ["claim-law"],
      },
      {
        id: "pr-r-inv",
        fromId: "investigation",
        toId: "citizens",
        label: "2026년 10월 2일부터 권력형 부패범죄와 대규모 경제범죄 수사를 맡는다.",
        startDate: "2026-10-02",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-agencies"],
      },
      {
        id: "pr-r-ind",
        fromId: "indictment",
        toId: "citizens",
        label: "2026년 10월 2일부터 영장 청구와 기소, 공소유지를 맡는다.",
        startDate: "2026-10-02",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-agencies"],
      },
      {
        id: "pr-r-lose",
        fromId: "prosecutors",
        toId: "investigation",
        label: "검사는 수사개시권을 잃는다.",
        startDate: "2026-10-02",
        startPrecision: "day",
        assertionType: "FACT",
        claimIds: ["claim-agencies"],
      },
    ],
  },

  counterpoints: [
    {
      id: "pr-cp-gap",
      question: "수사력에 공백이 생기지 않나?",
      response:
        "그 지적이 가장 크게 제기됐고, 출범 뒤 수치도 그 우려를 뒷받침한다. 중수청은 정원 2,874명 중 66.1%인 1,900명으로 출범했고 4급 171명, 5급 242명이 부족했다. 10월 30일까지 공소청에 송치한 사건은 3건이었고, 경찰이 통보한 2,002건 중 중수청이 이첩을 요구한 것은 1건이었다. 형사사법정보시스템이 덜 갖춰져 사건 기록을 종이로 받아야 했다. 다만 출범 몇 주의 수치로 수사력이 줄었다고 단정할 자료는 아직 없다.",
      claimIds: ["claim-staffing", "claim-launch", "claim-first-month", "claim-chief"],
    },
    {
      id: "pr-cp-rush",
      question: "너무 서둘러 밀어붙인 것 아닌가?",
      response:
        "숙의가 부족했다는 비판이 있었다. 2026년 3월 통과에서 10월 시행까지 약 일곱 달이고, 그 사이에 78년 된 기관을 해체하고 두 기관을 새로 세워야 했다. 이 위키는 어느 쪽이 옳은지 판단하지 않는다. 언제 무엇이 정해졌고 준비가 어디까지 왔는지만 적는다.",
      claimIds: ["claim-law", "claim-staffing"],
    },
    {
      id: "pr-cp-done",
      question: "그래서 검찰청은 없어졌나?",
      response:
        "그렇다. 2026년 10월 2일 법이 시행되면서 검찰청은 78년 만에 폐지됐고, 그날 중대범죄수사청과 공소청이 출범했다. 검사는 공소청에서 영장 청구·기소·공소유지를 맡는다. 다만 공소청은 12월 30일까지 기존에 인지한 사건을 직접 수사할 수 있다.",
      claimIds: ["claim-law", "claim-launch", "claim-first-month"],
    },
  ],

  claims: [
    {
      id: "claim-law",
      text:
        "2026년 3월 국회 본회의는 중대범죄수사청법과 공소청법을 통과시켰다. 두 법은 2026년 3월 24일 공포됐다(공소청법 법률 제21490호, 중대범죄수사청 조직 및 운영에 관한 법률 제21491호). 이에 따라 검찰청은 폐지되고 수사와 기소가 분리되며, 시행일은 2026년 10월 2일이었다.",
      assertionType: "FACT",
      sourceIds: ["src-law-prosecution", "src-law-sic", "src-seoul-pr-2026", "src-khan-pr-2026"],
      verified: true,
    },
    {
      id: "claim-agencies",
      text:
        "시행일부터 행정안전부 산하에 중대범죄수사청이, 별도로 공소청이 설치됐다. 중수청은 권력형 부패범죄와 대규모 경제범죄 등을 수사하고, 검사는 수사개시권을 잃고 영장 청구와 기소, 공소유지 업무를 맡는다.",
      assertionType: "FACT",
      sourceIds: ["src-seoul-pr-2026", "src-khan-pr-2026"],
      verified: true,
    },
    {
      id: "claim-staffing",
      text:
        "2026년 9월 16일 기준 중대범죄수사청 정원은 2,874명이고 지원자는 1,761명으로 정원의 61.3%였다. 현행 검사 정원은 2,292명이다.",
      assertionType: "FACT",
      sourceIds: ["src-seoul-pr-2026"],
      verified: true,
    },
    {
      id: "claim-launch",
      text:
        "2026년 10월 2일 중대범죄수사청과 공소청이 출범했다. 검찰청은 개정 형사소송법에 따라 전날 폐지됐다. 중수청은 정원 2,874명 중 66.1%인 1,900명(잠정)으로 출범했고, 본청 250명·서울중수청 750명이 이날 근무를 시작했다. 청장이 공석이라 전종민 차장이 직무를 대행했다. 형사사법정보시스템 구축이 끝나지 않아 고발장을 수기로 접수했고, 첫날 오후 4시까지 고소·고발 26건이 접수됐다.",
      assertionType: "FACT",
      sourceIds: ["src-aju-pr-1002", "src-newsis-pr-1002"],
      verified: true,
    },
    {
      id: "claim-ind-staff",
      text:
        "공소청은 검사 정원 2,292명의 약 80~85%(약 1,900명)로 출범했다. 법무부는 중수청 전직 등으로 생긴 결원을 충원하지 않고 정원 감축을 추진하며, 수사관 2,986명 가운데 2,048명(68.6%)의 정원을 줄이고 938명은 형사법무직으로 전환한다고 밝혔다.",
      assertionType: "FACT",
      sourceIds: ["src-aju-pr-1002", "src-hani-pr-0922"],
      verified: true,
    },
    {
      id: "claim-chief",
      text:
        "김지용 초대 중대범죄수사청장은 출범 13일 만인 10월 15일 임명됐다. 이재명 대통령은 19일 임명장을 주며 “네 편과 내 편을 가리지 말고 원칙에 따라 국민적 의구심이 있는 사안을 잘 처리해야 한다”고 말했다. 출범 당시 중수청은 4급 171명, 5급 242명이 부족했다.",
      assertionType: "FACT",
      sourceIds: ["src-fn-pr-1102", "src-dailian-pr-1019", "src-khan-pr-1018"],
      verified: true,
    },
    {
      id: "claim-first-month",
      text:
        "중수청이 출범 후 10월 30일까지 공소청에 송치한 사건은 3건으로 모두 서울중수청 마약 사건이었고, 지방중수청은 0건이었다. 경찰청에 따르면 10월 20일 기준 경찰이 중수청에 통보한 사건은 2,002건이었고 중수청의 이첩 요구는 1건이었다. 공소청은 인지·미제 사건 목록 200여 건을 중수청에 넘겼고, 12월 30일까지는 기존 인지 사건을 직접 수사할 수 있다. 송치 등 형사사법정보시스템 기능은 12월 보강될 예정이었다.",
      assertionType: "FACT",
      sourceIds: ["src-fn-pr-1102", "src-mt-pr-1018", "src-khan-pr-1018"],
      verified: true,
    },
  ],

  sources: [
    {
      id: "src-law-prosecution",
      title: "공소청법 [시행 2026. 10. 2.] [법률 제21490호, 2026. 3. 24., 제정]",
      url: "https://www.law.go.kr/lsInfoP.do?lsiSeq=285045&viewCls=lsRvsDocInfo",
      publisher: "법제처 국가법령정보센터",
      publishedAt: "2026-03-24",
      type: "legislative",
      license: "public",
    },
    {
      id: "src-law-sic",
      title: "중대범죄수사청 조직 및 운영에 관한 법률 [시행 2026. 10. 2.] [법률 제21491호, 2026. 3. 24., 제정]",
      url: "https://www.law.go.kr/lsInfoP.do?lsiSeq=285131&viewCls=lsRvsDocInfo",
      publisher: "법제처 국가법령정보센터",
      publishedAt: "2026-03-24",
      type: "legislative",
      license: "public",
    },
    {
      id: "src-seoul-pr-2026",
      title: "검찰청 해체 ‘D-16’…중수청·공소청 어디까지 준비됐나",
      url: "https://www.seoul.co.kr/news/plan/law-human-story/2026/09/16/20260916500056",
      publisher: "서울신문",
      publishedAt: "2026-09-16",
      type: "press",
      license: "quotable",
      quote:
        "다음 달 2일 중수청과 공소청이 출범한다. 중수청 정원은 2,874명이고 지원자는 " +
        "1,761명으로 정원의 61.3%다. 현행 검사 정원은 2,292명이다.",
    },
    {
      id: "src-hani-pr-0922",
      title: "공소청, 검사 정원 80% 수준으로 출범…결원 충원 없이 정원 감축 추진",
      url: "https://supple.kr/news/cmuc40jap003d10d60t1hsdzz",
      publisher: "한겨레",
      publishedAt: "2026-09-22",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-aju-pr-1002",
      title: "[종합] 우여곡절 속 공소청·중수청 공식 출범...첫날부터 고소·고발 10여건 접수",
      url: "https://www.ajunews.com/view/20261002130653835",
      publisher: "아주경제",
      publishedAt: "2026-10-02",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-pr-1002",
      title: "중수청·공소청 출범 첫날…민원실도 법정도 곳곳 '혼선·우려'(종합)",
      url: "https://mobile.newsis.com/view/NISX20261002_0003812766",
      publisher: "뉴시스",
      publishedAt: "2026-10-02",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mt-pr-1018",
      title: "이첩 사건 0건에 지연되는 중대사건…변호사들도 \"밀린 휴가 가자\"",
      url: "https://www.mt.co.kr/society/2026/10/18/2026101616403763009",
      publisher: "머니투데이",
      publishedAt: "2026-10-18",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-khan-pr-1018",
      title: "중수청 개청 2주 만에 출범한 ‘김지용호’...‘체계 정비·내부 감찰·1호 수사’ 과제",
      url: "https://www.khan.co.kr/article/202610181512001/",
      publisher: "경향신문",
      publishedAt: "2026-10-18",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-dailian-pr-1019",
      title: "李 \"네 편 내 편 가리지 말라\"…정치 사건 몰린 중수청 시험대",
      url: "https://www.dailian.co.kr/news/view/1703301/",
      publisher: "데일리안",
      publishedAt: "2026-10-19",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-fn-pr-1102",
      title: "檢수사권 넘겨받은 중수청…중립성 논란 속 중대범죄 '1호' 아직",
      url: "https://www.fnnews.com/news/202611020602042927",
      publisher: "파이낸셜뉴스(뉴스1)",
      publishedAt: "2026-11-02",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-khan-pr-2026",
      title: "검찰청 폐지·대법관 증원…이재명 정부 1년 ‘검찰·사법개혁’",
      url: "https://www.khan.co.kr/article/202605181748001/",
      publisher: "경향신문",
      publishedAt: "2026-05-18",
      type: "press",
      license: "quotable",
      quote:
        "공소청법이 시행되면 검사는 수사개시권을 완전히 잃고 영장 청구, 기소, " +
        "공소유지 업무만 맡게 된다. 검찰이 주로 수사해온 권력형 부패범죄와 " +
        "대규모 경제범죄 등은 신설되는 중대범죄수사청이 수사한다.",
    },
  ],
};

export const prosecutionReform = achievementSchema.parse(raw);
