/**
 * 같이 공부하기 — 혼자 풀고 끝나지 않게, 다른 사람이 함께 있다는 것을 보여 준다. 설계는 docs/study-together.md.
 * 순수 함수만 둔다(study.test.ts). Firestore는 src/lib/firebase/studyTogether.ts.
 *
 * ★ 경쟁은 들이지 않는다(docs/daily-study.md §1). 순위·개인 점수 비교·"앞질렀어요"는 없다.
 *   보이는 것은 "다 같이 한 것"(오늘 함께 공부한 사람, 이번 주 함께 푼 판)과 "어디서 많이들 헷갈렸나"뿐이다.
 * ★ 사람을 되짚을 수 있는 것은 싣지 않는다. 숫자와 고른 답만 있고 이름·uid는 화면에 없다.
 */
import { addDays, weekOf } from "./rules";
import type { StudyItem } from "./types";

/** 문항 하나를 함께 푼 사람이 이만큼은 돼야 비율을 보여 준다 — 적으면 한두 사람의 답이 비율로 드러난다. */
export const CROWD_MIN = 5;

/** 한 사람이 하루에 함께 판에 보탤 수 있는 판 수(firestore.rules와 같다). 넘으면 세지 않는다 — 기록판이 한 사람 몫으로 부풀지 않게. */
export const DAY_ROUNDS_MAX = 12;

/** 이번 주 함께 목표의 바닥. 지난주가 조용했어도 이만큼은 걸어 둔다. */
export const WEEK_GOAL_MIN = 50;

/** 같이 풀기 한 판에 싣는 문항 수. */
export const DUO_MIN = 3;
export const DUO_MAX = 8;

/** 문항 id(`a:slug/ox1`)를 Firestore 문서 id로 — 문서 id에 `/`를 쓸 수 없다. */
export function itemKey(itemId: string): string {
  return itemId.replace("/", "~");
}

/** 함께 푼 사람들의 첫 답 — n명이 처음 풀었고 그 가운데 r명이 맞혔다. 적으면 null(보여 주지 않는다). */
export function crowdLine(n: number, r: number): { pct: number; text: string; tricky: boolean } | null {
  if (!Number.isFinite(n) || n < CROWD_MIN) return null;
  const pct = Math.round((Math.max(0, Math.min(r, n)) / n) * 100);
  const tricky = pct < 60;
  const text = tricky
    ? `함께 푼 ${n.toLocaleString("ko-KR")}명 가운데 ${pct}%만 처음에 맞혔어요. 많이들 헷갈리는 문제예요.`
    : `함께 푼 ${n.toLocaleString("ko-KR")}명 가운데 ${pct}%가 처음에 맞혔어요.`;
  return { pct, text, tricky };
}

/** 이번 주(월요일부터)와 지난주의 첫날. 함께 목표를 셀 때 읽을 날짜 범위다. */
export function weekRange(today: string): { thisMonday: string; lastMonday: string } {
  const thisMonday = weekOf(today);
  return { thisMonday, lastMonday: addDays(thisMonday, -7) };
}

/** 날마다의 판 수(studyDays)를 이번 주·지난주로 나눠 더한다. */
export function weekTotals(days: Record<string, number>, today: string): { thisWeek: number; lastWeek: number } {
  const { thisMonday, lastMonday } = weekRange(today);
  let thisWeek = 0;
  let lastWeek = 0;
  for (const [day, rounds] of Object.entries(days)) {
    if (day > today) continue;
    if (day >= thisMonday) thisWeek += rounds;
    else if (day >= lastMonday) lastWeek += rounds;
  }
  return { thisWeek, lastWeek };
}

/** 이번 주 함께 목표 — 지난주보다 조금 더(10%), 10판 단위로 올린다. 바닥은 WEEK_GOAL_MIN. */
export function weekGoal(lastWeek: number): number {
  return Math.max(WEEK_GOAL_MIN, Math.ceil((lastWeek * 11) / 100) * 10);
}

// ── 같이 풀기 ──────────────────────────────────────────────────────

/** 같이 풀기에 실을 수 있는 문항 — 답이 하나로 정해지는 O/X와 보기 문항. 쟁점·말하기는 답을 견줄 수 없다. */
export function duoable(item: StudyItem | undefined): item is StudyItem {
  return Boolean(item && (item.kind === "ox" || (item.kind === "choice" && item.choice)));
}

/** 고른 답을 숫자 하나로 — O=1, X=0, 보기는 번호, 「잘 모르겠어요」는 -1. */
export function pickNumber(picked: boolean | number | null): number | null {
  if (picked === null) return null;
  if (typeof picked === "boolean") return picked ? 1 : 0;
  return picked;
}

/** 고른 답의 이름 — 「⭕」「❌」, 보기 이름, 「잘 모르겠어요」. */
export function pickLabel(item: StudyItem, pick: number): string {
  if (pick === -1) return "잘 모르겠어요";
  if (item.kind === "ox") return pick === 1 ? "⭕" : "❌";
  return item.choice?.options[pick]?.label ?? "?";
}

/** 문항의 정답을 같은 숫자로. */
export function rightPick(item: StudyItem): number {
  return item.kind === "ox" ? (item.answer ? 1 : 0) : (item.choice?.correct ?? 0);
}

/** 같이 풀기 코드 — 소문자·숫자 10자. rand는 [0, 1)을 내는 함수(테스트에서 고정한다). */
export function duoCode(rand: () => number = Math.random): string {
  const abc = "abcdefghijkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += abc[Math.floor(rand() * abc.length) % abc.length];
  return s;
}

export const DUO_CODE = /^[a-z0-9]{10}$/;

export interface DuoRow {
  id: string;
  /** 나(이 화면을 보는 사람)의 답. 아직 안 풀었으면 null. */
  mine: number | null;
  /** 보낸 사람의 답. */
  host: number;
  /** 같이 푼 사람들(보낸 사람·나 빼고)의 답. */
  others: number[];
}

/**
 * 같이 푼 결과를 문항마다 — 몇 명이 나와 같은 답이었고, 답이 갈렸나.
 * ★ 누가 몇 개 맞혔는지는 세지 않는다. "답이 갈린 문제"를 같이 보는 것이 목적이다.
 */
export function duoRows(ids: string[], host: number[], mine: number[] | null, others: number[][]): DuoRow[] {
  return ids.map((id, k) => ({
    id,
    mine: mine ? (mine[k] ?? null) : null,
    host: host[k],
    others: others.map((o) => o[k]).filter((x): x is number => typeof x === "number"),
  }));
}

/** 이 문항에서 모두의 답이 같았나(나·보낸 사람·같이 푼 사람). */
export function rowAgreed(row: DuoRow): boolean {
  const all = [row.host, ...(row.mine === null ? [] : [row.mine]), ...row.others];
  return all.every((p) => p === all[0]);
}

/** 같이 풀기 링크. */
export function duoUrl(origin: string, code: string): string {
  return `${origin}/study?with=${code}`;
}

/** 링크와 함께 보내는 한 줄. 점수는 싣지 않는다. */
export function duoShareText(count: number): string {
  return `잼공 한 판 같이 풀어요 — ${count}문제, 끝나면 답이 갈린 문제를 근거와 함께 봐요.`;
}
