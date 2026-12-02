/**
 * 잼공 스페셜 배움길 「12·3 국민주권의 날」 — 설계는 docs/study-dec3.md.
 *
 * 2024년 12월 3일 밤의 비상계엄을 시민과 국회가 막아 낸 일, 그 뒤의 탄핵·파면·재판, 그리고 2026년 11월 24일
 * 매년 12월 3일이 「12·3 국민주권의 날」로 지정되기까지를 다섯 단원으로 걷는다. 단원을 마치면 정원에
 * 12·3 한정 가구(src/features/garden/room/night1203.ts의 NIGHT1203_FURNITURE)와 빛의 혁명 LED 응원봉
 * (room/lightsticks.ts)이 들어온다. 둘 다 잼으로 팔지 않는다 — 이 길이 받는 유일한 길이다.
 *
 * ★ 문항 규칙은 정책 O/X(policyOx.ts)와 같다. 근거는 앵커(`policy:<slug>#<claimId>`·`<업적slug>#<claimId>`)로 적고,
 *   모두 확인된 claim이다. O 문항의 근거가 주장(CLAIM)이면 주장한 쪽을 문장에 넣는다. 숫자는 근거 claim에 있는 그대로.
 *   X 문항은 근거 claim이 곧바로 바로잡는 문장이다. `pnpm validate`(validateSpecial)가 본다.
 * ★ 이 파일은 순수 데이터다 — 잼공(build.ts)과 정원(보상 지급)이 함께 읽는다. 문항 id는 바꾸지 않는다(기록이 붙는다).
 */

export interface SpecialOx {
  id: string;
  answer: boolean;
  statement: string;
  explain: string;
  /** 근거 앵커 — 위키 앵커 형식(AGENTS.md). */
  anchors: string[];
}

export interface SpecialUnit {
  /** 단원 slug. 잼공 단원 id는 `s:<slug>`. */
  slug: string;
  title: string;
  /** 단원 카드의 한 줄. */
  kicker: string;
  /** 원본 — 근거가 모인 위키 페이지. */
  href: string;
  items: SpecialOx[];
  /** 이 단원의 알기를 마치면 정원에 들어오는 가구 id(NIGHT1203_FURNITURE·LIGHTSTICK_FURNITURE). */
  rewards: string[];
}

export interface SpecialPath {
  id: string;
  title: string;
  icon: string;
  /** 배움길 카드의 소개 한 줄. */
  intro: string;
  units: SpecialUnit[];
  /** 모든 단원을 마치면 더 들어오는 가구 id. 없을 수 있다. */
  finale: string[];
}

const DAY = "policy:national-sovereignty-day";
const DAY_HREF = "/wiki/policy/national-sovereignty-day";

export const DEC3_PATH: SpecialPath = {
  id: "dec3",
  title: "12·3 국민주권의 날",
  icon: "🕯️",
  intro: "2024년 12월 3일 밤, 시민과 국회가 비상계엄을 막아 낸 날을 근거로 걸어요. 단원을 마칠 때마다 정원에 12·3 한정 가구가 들어와요.",
  units: [
    {
      slug: "dec3-night",
      title: "내란의 밤",
      kicker: "비상계엄 선포와 포고령",
      href: DAY_HREF,
      rewards: ["n1203-assembly", "led-blue"],
      items: [
        {
          id: "ox1",
          answer: true,
          statement: "12월 3일 밤의 비상계엄 선포 계획은 대통령실 참모 대다수도 미리 알지 못한 것으로 알려졌다.",
          explain: "예고 없던 긴급 대국민담화였어요. 출입기자단은 물론 대통령실 참모 대다수도 선포 계획을 사전에 알지 못했던 것으로 알려졌어요.",
          anchors: [`${DAY}#claim-declare`],
        },
        {
          id: "ox2",
          answer: true,
          statement: "계엄사령부 포고령 1호는 국회와 정당의 활동을 포함한 일체의 정치활동을 금지했다.",
          explain: "포고령 1호는 국회와 지방의회, 정당의 활동과 정치적 결사, 집회, 시위 등 일체의 정치활동을 금지했어요.",
          anchors: [`${DAY}#claim-decree`],
        },
        {
          id: "ox3",
          answer: false,
          statement: "포고령 1호는 국회의 활동만큼은 금지 대상에서 뺐다.",
          explain: "포고령 1호가 금지한 정치활동의 첫머리가 국회와 지방의회, 정당의 활동이었어요.",
          anchors: [`${DAY}#claim-decree`],
        },
        {
          id: "ox4",
          answer: false,
          statement: "포고령이 발효된 뒤에도 계엄군은 국회 안으로는 들어가지 않았다.",
          explain: "포고령 발효 40여 분 뒤 계엄군이 헬기 등을 이용해 국회에 진입했어요.",
          anchors: [`${DAY}#claim-decree`],
        },
      ],
    },
    {
      slug: "dec3-assembly",
      title: "국회가 막은 밤",
      kicker: "190명 전원 찬성과 헌법 제77조",
      href: DAY_HREF,
      rewards: ["n1203-light-tray", "led-heart"],
      items: [
        {
          id: "ox1",
          answer: true,
          statement: "국회는 비상계엄 해제 요구 결의안을 재석 의원 190명 전원 찬성으로 가결했다.",
          explain: "12월 4일 새벽 본회의에서 재석 190명이 모두 찬성했어요. 계엄 선포 2시간 30분 만이었어요.",
          anchors: [`${DAY}#claim-lift`],
        },
        {
          id: "ox2",
          answer: true,
          statement: "헌법은 국회가 재적 의원 과반수 찬성으로 계엄 해제를 요구하면 대통령이 해제해야 한다고 정한다.",
          explain: "헌법 제77조 제5항이에요. 국회가 해제를 요구하자 대통령은 새벽에 계엄을 해제하겠다고 밝혔어요.",
          anchors: [`${DAY}#claim-art77`, `${DAY}#claim-cabinet`],
        },
        {
          id: "ox3",
          answer: false,
          statement: "계엄 해제 요구 결의안에는 국민의힘 의원이 한 명도 함께하지 않았다.",
          explain: "더불어민주당·조국혁신당 등 야당 외에 국민의힘 일부 의원도 결의안에 함께했어요.",
          anchors: [`${DAY}#claim-lift`],
        },
        {
          id: "ox4",
          answer: false,
          statement: "우원식 국회의장은 경찰이 길을 터 줘 정문으로 본청에 들어갔다.",
          explain: "경찰이 국회를 통제하자 우원식 국회의장은 담을 넘어 본청으로 향했어요.",
          anchors: [`${DAY}#claim-wall`],
        },
      ],
    },
    {
      slug: "dec3-square",
      title: "광장의 시민들",
      kicker: "국회 앞·선결제·남태령·은박 담요",
      href: DAY_HREF,
      rewards: ["n1203-prepaid", "n1203-tractor", "n1203-kisses", "led-flower", "led-wave"],
      items: [
        {
          id: "ox1",
          answer: true,
          statement: "계엄의 밤 국회로 달려온 시민들은 해제 결의안 가결 뒤에도 동이 틀 때까지 국회 앞을 지켰다.",
          explain: "MBC는 시민들이 계엄군의 국회 진입에 저항했고, 결의안이 가결된 뒤에도 동이 틀 때까지 국회 앞을 지켰다고 보도했어요.",
          anchors: [`${DAY}#claim-citizens`],
        },
        {
          id: "ox2",
          answer: true,
          statement: "탄핵소추안 표결을 앞두고 일부 시민들은 집회 참가자를 위해 카페에 음료를 선결제해 두었다.",
          explain: "여의도 국회 앞에 전국에서 시민들이 모였고, 일부 시민들은 카페에 음료를 선결제해 둔 뒤 무료로 나눴어요.",
          anchors: [`${DAY}#claim-prepaid`],
        },
        {
          id: "ox3",
          answer: true,
          statement: "남태령에서 농민들의 트랙터가 경찰에 막히자 응원봉을 든 시민들이 모여 집회를 이어 갔다.",
          explain: "전봉준 투쟁단의 트랙터가 남태령 일대에서 막혀 밤새 대치하자, 다음 날 탄핵 응원봉을 든 시민들이 남태령에 모였어요.",
          anchors: [`${DAY}#claim-namtae`],
        },
        {
          id: "ox4",
          answer: false,
          statement: "한남동 관저 인근 집회 참가자들은 눈발이 날리자 자리를 비우고 흩어졌다.",
          explain: "참가자들은 은박 담요를 두르고 눈발 속에서 자리를 지켰어요. 그 모습 때문에 '키세스단'으로 불렸어요.",
          anchors: [`${DAY}#claim-kisses`],
        },
      ],
    },
    {
      slug: "dec3-justice",
      title: "탄핵과 파면, 그리고 재판",
      kicker: "헌법재판소와 내란 재판, 계엄법 개정",
      href: DAY_HREF,
      rewards: ["n1203-candle", "n1203-clock", "led-star"],
      items: [
        {
          id: "ox1",
          answer: true,
          statement: "국회는 첫 탄핵소추안이 폐기된 뒤 두 번째 탄핵소추안을 찬성 204표로 가결했다.",
          explain: "첫 탄핵소추안은 국민의힘 의원 대부분이 표결에 불참해 폐기됐어요. 12월 14일 두 번째 탄핵소추안은 찬성 204표로 가결됐어요.",
          anchors: [`${DAY}#claim-first-vote`, `${DAY}#claim-impeach`],
        },
        {
          id: "ox2",
          answer: false,
          statement: "헌법재판소 재판관들은 의견이 갈렸고 다수 의견으로 윤석열 대통령을 파면했다.",
          explain: "헌법재판소는 재판관 8명 전원일치 의견으로 윤석열 대통령을 파면했어요.",
          anchors: [`${DAY}#claim-removal`],
        },
        {
          id: "ox3",
          answer: true,
          statement: "헌법재판소는 국회와 중앙선거관리위원회에 군을 투입한 행위를 위헌·위법 행위로 봤다.",
          explain: "헌재는 비상계엄 선포, 국회와 선관위 군 투입, 법조인 위치 확인 시도 등이 파면할 만큼 중대한 위헌·위법 행위라고 봤어요.",
          anchors: [`${DAY}#claim-removal-reason`],
        },
        {
          id: "ox4",
          answer: false,
          statement: "윤석열 전 대통령은 내란 우두머리 혐의 1심에서 무죄를 선고받았다.",
          explain: "1심 재판부는 무기징역을 선고했어요. 항소심 선고는 2027년 1월 26일로 잡혀 있어요.",
          anchors: [`${DAY}#claim-trial`, `${DAY}#claim-appeal`],
        },
        {
          id: "ox5",
          answer: false,
          statement: "개정 계엄법도 계엄 중 군인·경찰의 국회 출입은 따로 제한하지 않는다.",
          explain: "개정 계엄법은 계엄사령관의 지휘를 받는 군인·경찰 등의 국회 경내 출입을 제한했어요. 국회의장이 요청하거나 허가한 경우만 예외예요.",
          anchors: ["martial-law-control#ml-entry"],
        },
      ],
    },
    {
      slug: "dec3-day",
      title: "12·3 국민주권의 날",
      kicker: "국가기념일이 된 날",
      href: DAY_HREF,
      rewards: ["n1203-flag", "led-rainbow"],
      items: [
        {
          id: "ox1",
          answer: true,
          statement: "정부는 국무회의에서 매년 12월 3일을 '12·3 국민주권의 날'로 지정했다.",
          explain: "2026년 11월 24일 국무회의에서 '각종 기념일 등에 관한 규정' 일부개정령안이 의결됐어요.",
          anchors: [`${DAY}#claim-day`],
        },
        {
          id: "ox2",
          answer: false,
          statement: "'12·3 국민주권의 날'은 공휴일이라 이날은 관공서가 쉰다.",
          explain: "이번 지정은 정부기념일 신설이에요. 12월 3일을 공휴일로 정하는 내용은 아니에요.",
          anchors: [`${DAY}#claim-day-holiday`],
        },
        {
          id: "ox3",
          answer: true,
          statement: "'국민주권의 날'이라는 이름은 국민생각함 설문에서 가장 많은 사람이 고른 이름이다.",
          explain: "설문 참여자 1194명 가운데 445명(37.3%)이 '국민주권의 날'을 골랐어요. 가장 많았어요.",
          anchors: [`${DAY}#claim-day-name`],
        },
        {
          id: "ox4",
          answer: true,
          statement: "청와대는 이 기념일이 비상계엄을 저지한 국민의 용기와 행동을 기념하는 취지라고 설명했다.",
          explain: "청와대는 국민의 용기와 행동을 기념하고 헌법과 민주주의 수호 정신을 계승하자는 취지라고 설명했어요.",
          anchors: [`${DAY}#claim-day-purpose`],
        },
      ],
    },
  ],
  finale: [],
};

export const SPECIAL_PATHS: SpecialPath[] = [DEC3_PATH];

/** 잼공 단원 id. */
export function specialUnitId(unit: SpecialUnit): string {
  return `s:${unit.slug}`;
}

/** 잼공 문항 id — 기록(상자)이 이 id에 붙는다. */
export function specialItemId(unit: SpecialUnit, item: SpecialOx): string {
  return `${specialUnitId(unit)}/${item.id}`;
}

type Boxes = Readonly<Record<string, readonly [number, string]>>;

/**
 * 단원을 마쳤나 — 단원의 모든 문항을 한 번 이상 풀었다(맞혔든 틀렸든). 판 안에서 틀린 문항은 풀이를 보고 한 번 더 풀었다.
 * ★ 처음에는 「모든 문항을 익혔다(상자 2칸)」였다. 그러면 한 문제만 틀려도 그 문제가 며칠 뒤 복습에서 맞을 때까지 가구가
 *   들어오지 않아, 「다음 단원을 풀어도 아이템을 안 준다」가 됐다(2026-12-02 사용자 제보). 익히기는 복습이 맡는다.
 */
export function specialUnitDone(unit: SpecialUnit, boxes: Boxes): boolean {
  return unit.items.length > 0 && unit.items.every((q) => Boolean(boxes[specialItemId(unit, q)]));
}

/**
 * 받을 수 있는 보상 — 마친 단원의 가구와, 모든 단원을 마쳤으면 마지막 가구. 이미 받은 것도 들어 있다(정원이 걸러 낸다).
 * 정원은 주소의 값이 아니라 잼공 기록(boxes)으로 이것을 셈한다 — 주소만 바꿔서 받지 못하게.
 */
export function specialEarned(path: SpecialPath, boxes: Boxes): string[] {
  const done = path.units.filter((u) => specialUnitDone(u, boxes));
  const out = done.flatMap((u) => u.rewards);
  if (done.length === path.units.length) out.push(...path.finale);
  return out;
}

// ── 12월 3일 기념 선물 ──────────────────────────────────────────────

/** 기념일(월-일). 매년. */
export const SPECIAL_DAY = "12-03";
/** 기념일에 단원을 마치면 더 받는 잼 — 12·3. */
export const SPECIAL_DAY_JAM = 123;

/** 오늘(한국 날짜 YYYY-MM-DD)이 12·3 국민주권의 날인가. */
export function isSpecialDay(today: string): boolean {
  return today.slice(5) === SPECIAL_DAY;
}

/** 이 상자의 문항을 마지막으로 푼 날 — 다음에 물을 날에서 그 칸의 간격을 뺀다(잼공 sync.ts answeredOn과 같다). */
function answeredOnDay(box: readonly [number, string], gaps: readonly number[]): string {
  const gap = gaps[Math.max(1, Math.min(gaps.length, box[0])) - 1];
  const d = new Date(`${box[1]}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - gap);
  return d.toISOString().slice(0, 10);
}

/**
 * 12월 3일 기념 선물을 받을 단원 — 오늘이 12월 3일이고, 그 단원의 모든 문항을 오늘 풀었다.
 * 이미 마친 단원도 오늘 다시 풀면 받는다. gaps는 잼공 상자 간격(rules.ts BOX_DAYS) — 정원이 넘겨준다.
 */
export function specialDayUnits(path: SpecialPath, boxes: Boxes, today: string, gaps: readonly number[]): SpecialUnit[] {
  if (!isSpecialDay(today)) return [];
  return path.units.filter((u) => u.items.length > 0 && u.items.every((q) => {
    const box = boxes[specialItemId(u, q)];
    return Boolean(box) && answeredOnDay(box!, gaps) === today;
  }));
}

/** 기념 선물 장부의 열쇠 — 해마다, 단원마다 한 번. */
export function specialDayKey(path: SpecialPath, unit: SpecialUnit, today: string): string {
  return `${path.id}:${today.slice(0, 4)}:${unit.slug}`;
}

/** 이 배움길의 모든 보상 id(순서대로). */
export function specialRewards(path: SpecialPath): string[] {
  return [...path.units.flatMap((u) => u.rewards), ...path.finale];
}

/**
 * 이 가구를 주는 단원으로 가는 잼공 주소 — 정원 상점의 「잼공에서 받아요」가 쓴다. 단원 시트가 바로 열린다(StudyApp ?unit=).
 * 마지막 보상(finale)이거나 모르는 id면 스페셜 배움길이 있는 배움길로.
 */
export function specialRewardHref(furnitureId: string, path: SpecialPath = DEC3_PATH): string {
  const unit = path.units.find((u) => u.rewards.includes(furnitureId));
  return unit ? `/study?unit=${encodeURIComponent(specialUnitId(unit))}` : "/study?tab=path";
}
