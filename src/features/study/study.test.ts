/**
 * 잼공 — `pnpm study:test`. 설계는 docs/daily-study.md.
 * 다시 묻기 상자, 이어 가기(쉼표), 오늘의 한 판, 길(탭·칸), 문항 은행의 근거를 본다.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import { getPublishedAchievements } from "../../content/achievements";
import { POLICIES } from "../../content/policies";
import { SORT_ITEMS } from "../../content/study/sort";
import { DEBATE_ITEMS } from "../../content/study/debate";
import { WEAKNESS_ITEMS } from "../../content/study/weakness";
import { validateDebate, validateNumbers, validateSort, validateStudy, validateWeakness, validateWeigh } from "../../content/study/validate";
import { CHECK_ITEMS, WEIGHT_ITEMS } from "../../content/study/weigh";
import { STATEMENTS } from "../../content/words";
import { buildStudyBank, entryBank, rumorItems, SKELETON_OPTIONS, starterOf } from "./build";
import { allowedValues, approveInSource, approvedVerdict, isQuestion, validateVerdicts, VERDICTS, type Verdict } from "../../content/policies/verdicts";
import { ASSESS_SIZE, assessReady, assessSession, inviteFor, levelReady, pickLevelSession, sessionSize, SKIP_SIZE, skipSession, skipTargets, type LevelState } from "./levels";
import { navForLevel, STUDY_SEGMENTS, STUDY_TABS, studyNavOf, SOON, visibleSegments, visibleTabs } from "./nav";
import { SAY_PER_SESSION } from "./levels";
import { collection, shortRounds, tomorrowReview } from "./practice";
import { SPEECH_PARTS } from "../../content/study/speech";
import { validateSpeech } from "../../content/study/validate";
import { emptyStudy, normalizeStudy, type StudyData } from "./store";
import { answeredOn, mergeBox, mergeStudy, sameStudy } from "./sync";
import {
  addDays,
  courseUnits,
  currentUnit,
  withoutSkipped,
  grade,
  learned,
  pickSession,
  RESTS_PER_WEEK,
  SESSION_REVIEW_MAX,
  SESSION_SIZE,
  streakOf,
  unitOpen,
  unitStage,
  weekOf,
  type Box,
  unitSession,
} from "./rules";
import type { StepId, StudyBank, StudyItem } from "./types";

const item = (unit: string, n: number, answer = true, step: StepId = "know"): StudyItem => ({
  id: `${unit}/${step === "know" ? "ox" : step}${n}`, unit, step, skill: "A0", kind: "ox", statement: "s", answer, explain: "e", anchors: [`${unit}#c`], card: null,
});
const BANK: StudyBank = {
  units: ["a:one", "a:two", "a:three"].map((id) => ({ id, course: "achievement", era: "seongnam", eraLabel: "성남시장 시절", title: id, kicker: "", href: "/" })),
  items: ["a:one", "a:two", "a:three"].flatMap((u) => [1, 2, 3, 4].map((n) => item(u, n, n <= 2))),
  starter: [],
};

// ── 날짜 ─────────────────────────────────────────────────────────────

test("날짜 셈: 달·해를 넘기고, 주는 월요일에 시작한다", () => {
  assert.equal(addDays("2026-11-30", 1), "2026-12-01");
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
  assert.equal(weekOf("2026-11-28"), "2026-11-23", "토요일 → 그 주 월요일");
  assert.equal(weekOf("2026-11-29"), "2026-11-23", "일요일은 그 주의 끝");
  assert.equal(weekOf("2026-11-30"), "2026-11-30", "월요일은 새 주");
});

// ── 다시 묻기 ────────────────────────────────────────────────────────

test("상자: 새 문항은 1칸에서 시작해 맞히면 한 칸씩 오르고(3·7·16·35일), 틀리면 1칸(내일)으로", () => {
  let b: Box | undefined;
  const seen: Box[] = [];
  for (let k = 0; k < 5; k++) seen.push((b = grade(b, true, "2026-11-01")));
  assert.deepEqual(seen.map((x) => x[0]), [2, 3, 4, 5, 5], "처음 맞히면 2칸(익힘), 5칸이 끝");
  assert.deepEqual(seen.slice(0, 4).map((x) => x[1]), ["2026-11-04", "2026-11-08", "2026-11-17", "2026-12-06"]);
  assert.deepEqual(grade(undefined, false, "2026-11-01"), [1, "2026-11-02"], "처음 틀리면 1칸, 내일 다시");
  assert.deepEqual(grade([4, "2026-11-01"], false, "2026-11-01"), [1, "2026-11-02"], "틀리면 1칸으로");
  assert.ok(learned(grade(undefined, true, "2026-11-01")) && !learned(grade(undefined, false, "2026-11-01")), "맞힌 것만 익힌 것");
});

// ── 단원 ─────────────────────────────────────────────────────────────

test("단원 상태: 씨앗 → 새싹(알기 마침) → 꽃(두 번 넘게 맞힘). 다섯 단계 문항이 없으면 열매는 없다", () => {
  const items = BANK.items.filter((i) => i.unit === "a:one");
  assert.equal(unitStage(items, {}), "seed");
  const half: Record<string, Box> = { [items[0].id]: [2, "x"] };
  assert.equal(unitStage(items, half), "seed", "알기를 다 마치지 않았다");
  const two = Object.fromEntries(items.map((i) => [i.id, [2, "x"] as Box]));
  assert.equal(unitStage(items, two), "sprout");
  const three = Object.fromEntries(items.map((i) => [i.id, [5, "x"] as Box]));
  assert.equal(unitStage(items, three), "bloom", "반론·말하기 문항이 없으니 열매가 아니다");
});

test("단원 순서: 앞 단원을 한 번이라도 풀면 열리고, 오늘의 한 판은 열린 단원에서만 새 문항을 낸다", () => {
  assert.equal(currentUnit(BANK, {}), "a:one");
  assert.equal(unitOpen(BANK, {}, "a:one"), true);
  assert.equal(unitOpen(BANK, {}, "a:two"), false);
  assert.equal(unitOpen(BANK, { "a:one/ox1": [1, "x"] }, "a:two"), true, "앞 단원을 풀기 시작하면 다음이 열린다");
  assert.equal(unitOpen(BANK, {}, "a:three"), false);
  const one = Object.fromEntries(BANK.items.filter((i) => i.unit === "a:one").map((i) => [i.id, [2, "2099-01-01"] as Box]));
  assert.equal(currentUnit(BANK, one), "a:two");
  // 몇 판을 이어 풀어도, 한 판에 나온 새 문항의 단원은 풀고 나면 모두 열려 있다.
  let boxes: Record<string, Box> = {};
  for (let k = 0; k < 3; k++) {
    for (const id of pickSession(BANK, boxes, "2026-11-28")) boxes = { ...boxes, [id]: boxes[id] ?? [1, "2026-11-29"] };
    for (const u of new Set(Object.keys(boxes).map((id) => id.split("/")[0]))) assert.ok(unitOpen(BANK, boxes, u), `${u}는 열려 있다`);
  }
});

// ── 오늘의 한 판 ─────────────────────────────────────────────────────

test("오늘의 한 판: 처음이면 지금 단원부터 새 문항 8개", () => {
  const ids = pickSession(BANK, {}, "2026-11-28");
  assert.equal(ids.length, SESSION_SIZE);
  assert.deepEqual(ids.slice(0, 4), ["a:one/ox1", "a:one/ox2", "a:one/ox3", "a:one/ox4"]);
});

test("오늘의 한 판: 때가 된 복습이 먼저 들어가고(5개까지), 새 문항과 번갈아 놓인다", () => {
  const boxes: Record<string, Box> = {};
  BANK.items.filter((i) => i.unit !== "a:three").forEach((i, k) => (boxes[i.id] = [2, k < 6 ? "2026-11-27" : "2026-12-30"]));
  const ids = pickSession(BANK, boxes, "2026-11-28");
  const due = ids.filter((id) => boxes[id]);
  assert.equal(due.length, SESSION_REVIEW_MAX);
  assert.equal(ids.length, SESSION_SIZE);
  assert.ok(ids.filter((id) => !boxes[id]).every((id) => id.startsWith("a:three/")), "새 문항은 아직 안 푼 단원에서");
  assert.ok(!boxes[ids[0]] && boxes[ids[1]], "새 것과 복습이 번갈아");
  assert.equal(new Set(ids).size, ids.length, "겹치지 않는다");
});

test("오늘의 한 판: 다 익혔고 때가 안 됐으면 가까운 것부터 미리 복습", () => {
  const boxes = Object.fromEntries(BANK.items.map((i, k) => [i.id, [3, addDays("2026-12-01", k)] as Box]));
  const ids = pickSession(BANK, boxes, "2026-11-28");
  assert.equal(ids.length, SESSION_SIZE);
  assert.equal(ids[0], BANK.items[0].id);
});

// ── 이어 가기 ────────────────────────────────────────────────────────

test("이어 가기: 오늘 안 했으면 어제부터 세고, 빠진 날은 그 주 쉼표(2개)가 메운다", () => {
  // 2026-11-23(월)~11-28(토). 수요일 하루 빠짐.
  const days = { "2026-11-23": 1, "2026-11-24": 2, "2026-11-26": 1, "2026-11-27": 1 };
  const s = streakOf(days, "2026-11-28");
  assert.equal(s.count, 4, "쉼표로 메운 날은 세지 않는다");
  assert.deepEqual(s.rested, ["2026-11-25"]);
  assert.equal(s.restsLeft, RESTS_PER_WEEK - 1);
  assert.equal(s.today, 0);
  assert.equal(streakOf({ ...days, "2026-11-28": 1 }, "2026-11-28").count, 5, "오늘 하면 하나 는다");
});

test("이어 가기: 한 주에 셋 빠지면 끊긴다. 끊긴 너머의 쉼표는 남기지 않는다", () => {
  const days = { "2026-11-23": 1, "2026-11-27": 1 }; // 화·수·목 빠짐
  const s = streakOf(days, "2026-11-27");
  assert.equal(s.count, 1);
  assert.deepEqual(s.rested, []);
  assert.equal(s.restsLeft, 0);
});

test("이어 가기: 처음 공부한 날 앞으로는 쉼표를 쓰지 않는다. 기록이 없으면 0", () => {
  assert.deepEqual(streakOf({}, "2026-11-28"), { count: 0, rested: [], restsLeft: RESTS_PER_WEEK, today: 0 });
  const s = streakOf({ "2026-11-27": 1 }, "2026-11-28");
  assert.equal(s.count, 1);
  assert.equal(s.restsLeft, RESTS_PER_WEEK, "처음 공부한 날 앞의 빈 날은 빠진 날이 아니다");
});

test("이어 가기: 주가 바뀌면 쉼표가 다시 둘", () => {
  // 지난주 일요일 빠짐(쉼표), 이번 주 월요일 빠짐(쉼표) — 서로 다른 주라 둘 다 메운다.
  const days = { "2026-11-21": 1, "2026-11-24": 1 };
  const s = streakOf(days, "2026-11-24");
  assert.deepEqual(s.rested.sort(), ["2026-11-22", "2026-11-23"]);
  assert.equal(s.count, 2);
});

// ── 길 ───────────────────────────────────────────────────────────────

test("길: 탭 다섯, 칸 이름이 겹치지 않고, 자리 이름으로 탭·칸을 찾는다", () => {
  assert.equal(STUDY_TABS.length, 5);
  const segs = Object.values(STUDY_SEGMENTS).flat().map((s) => s.id);
  assert.equal(new Set(segs).size, segs.length);
  assert.deepEqual(studyNavOf("talk"), { tab: "talk", seg: "reply" });
  assert.deepEqual(studyNavOf("review"), { tab: "note", seg: "review" });
  assert.equal(studyNavOf("nope"), null);
  for (const id of Object.keys(SOON)) assert.ok(segs.includes(id as never), `준비 중 칸 ${id}이 실재한다`);
});

// ── 문항 은행 ────────────────────────────────────────────────────────

/** 앵커가 가리키는 것 — 업적 claim `<slug>#<id>`, 정책 claim `policy:<slug>#<id>`, 정책 `policy:<slug>`, 언행 `words:<slug>`. */
function claimAt(anchor: string) {
  const [head, claimId] = anchor.split("#");
  if (head.startsWith("policy:")) return POLICIES.find((p) => p.slug === head.slice(7))?.claims.find((c) => c.id === claimId);
  return getPublishedAchievements().find((a) => a.slug === head)?.claims.find((c) => c.id === claimId);
}
function anchorExists(anchor: string): boolean {
  if (anchor.startsWith("words:")) return (STATEMENTS as Array<{ slug: string }>).some((w) => w.slug === anchor.slice(6));
  if (anchor.startsWith("policy:") && !anchor.includes("#")) return POLICIES.some((p) => p.slug === anchor.slice(7));
  return Boolean(claimAt(anchor));
}

test("문항 은행: id가 영구 꼴이고 겹치지 않으며, 앵커가 실재하는 것을 가리킨다", () => {
  const bank = buildStudyBank();
  assert.ok(bank.units.filter((u) => u.course === "achievement").length >= 20, "업적 단원이 스물 넘게");
  assert.equal(new Set(bank.items.map((i) => i.id)).size, bank.items.length);
  assert.equal(new Set(bank.units.map((u) => u.id)).size, bank.units.length, "단원 id가 겹치지 않는다");
  for (const i of bank.items) {
    assert.match(i.id, i.kind === "ox" ? /^[aps]:[a-z0-9-]+\/ox[0-9]+$/ : /^[apw]:[a-z0-9-]+\/([sndwkglhbt][0-9]+|[vrt]-[a-z0-9-]+)$/);
    assert.ok(bank.units.some((u) => u.id === i.unit), `${i.id}: 단원이 있다`);
    for (const anchor of i.anchors) assert.ok(anchorExists(anchor), `${i.id}: 없는 앵커 ${anchor}`);
  }
});

test("근거노트 카드: 참이고 확인된 것에서만, 주장(CLAIM)이면 누구의 주장인지 붙는다", () => {
  const bank = buildStudyBank();
  for (const i of bank.items) {
    if (i.kind === "ox" && !i.answer) assert.equal(i.card, null, `${i.id}: X 문항(헷갈리기 쉬운 문장)은 카드가 되지 않는다`);
    if (i.skill === "A2" && i.choice?.correct === 1) assert.equal(i.card, null, `${i.id}: 확인되지 않은 말은 카드가 되지 않는다`);
    if (i.kind === "debate" || i.skill === "A3" || i.skill === "B1" || i.skill === "B2") assert.equal(i.card, null, `${i.id}: 카드가 아니다`);
    if (!i.card) continue;
    assert.ok(i.anchors.every((x) => claimAt(x)?.verified), `${i.id}: 확인된 claim만`);
    if (i.card.type === "CLAIM") assert.ok(i.card.by, `${i.id}: 주장한 사람`);
  }
  for (const i of bank.items.filter((x) => (x.kind === "ox" && x.answer) || x.skill === "A1" || x.skill === "C3")) assert.ok(i.card, `${i.id}: 카드가 된다`);
});

test("업적의 길: 성남시장 → 경기도지사 → 이재명 정부, 문항이 있는 업적은 모두 시기가 정해져 있다", async () => {
  const { ACHIEVEMENT_ERA, ERAS } = await import("./eras");
  const { ACHIEVEMENT_OX } = await import("@/content/study/ox");
  const bank = buildStudyBank();
  const rank = (id: string) => ERAS.findIndex((e) => e.id === id);
  for (let i = 1; i < bank.units.length; i++) assert.ok(rank(bank.units[i - 1].era) <= rank(bank.units[i].era), `${bank.units[i].id}: 시기가 거꾸로`);
  assert.equal(bank.units[0].era, "seongnam");
  assert.equal(bank.units.at(-1)!.era, "government");
  for (const a of getPublishedAchievements()) if (ACHIEVEMENT_OX[a.slug]?.length) assert.ok(ACHIEVEMENT_ERA[a.slug], `${a.slug}: 시기를 정하지 않았다`);
  for (const slug of Object.keys(ACHIEVEMENT_ERA)) assert.ok(getPublishedAchievements().some((a) => a.slug === slug), `${slug}: 없는 업적`);
});

test("원본 페이지 확인 문제: 잼공 문항과 같은 id, 고른 업적의 것만, 정원 퀴즈의 문항 id도 잼공에 있다", async () => {
  const { pageQuizItems } = await import("./build");
  const { buildMemorial } = await import("@/features/garden/memorial/build");
  const bank = buildStudyBank();
  const ids = new Set(bank.items.map((i) => i.id));
  const slug = bank.units[0].id.slice(2);
  const q = pageQuizItems([slug, "no-such-thing"]);
  assert.ok(q.length > 0);
  for (const i of q) {
    assert.equal(i.slug, slug);
    assert.ok(ids.has(i.id), `${i.id}: 잼공 문항`);
    assert.equal(i.card, Boolean(bank.items.find((b) => b.id === i.id)!.card));
  }
  assert.deepEqual(pageQuizItems([]), []);
  // 정원의 잡초 퀴즈·퀴즈 찬스(memorial/ox.ts)가 잼공 상자에 적는 id
  for (const e of buildMemorial()) for (const o of e.ox) assert.ok(ids.has(`a:${e.slug}/${o.id}`), `${e.slug}/${o.id}: 정원 퀴즈 문항이 잼공에 없다`);
});

// ── 단계 (docs/jamgong-roadmap.md §3) ───────────────────────────────

const L1: LevelState = { level: 1, stay: false };
const cards = (n: number) => Array.from({ length: n }, (_, k) => `c${k}`);
const WITH_L2: StudyBank = { ...BANK, items: [...BANK.items, ...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => item("a:one", n, true, "understand"))] };

test("단계: 1단계 판은 5문제(가볍게), 그 위는 8문제", () => {
  assert.equal(sessionSize(1), 5);
  assert.equal(sessionSize(2), 8);
  assert.equal(pickLevelSession(BANK, {}, "2026-11-28", 1).length, 5);
});

test("단계 초대: 다음 단계 문항이 없으면 초대하지 않는다 — 지금은 알기 문항뿐이다", () => {
  assert.equal(levelReady(BANK, 2), false);
  assert.equal(inviteFor(BANK, L1, {}, cards(30), "2026-11-28"), null);
  const real = buildStudyBank();
  assert.equal(levelReady(real, 1), true);
  assert.equal(levelReady(real, 2), true, "R2: 가리기 문항이 있다");
  assert.equal(levelReady(real, 3), true, "R4: 따지기 문항이 있다");
  assert.equal(inviteFor(real, L1, {}, cards(10), "2026-11-28"), 2, "근거 카드 10장이면 2단계로 초대");
  assert.equal(inviteFor(real, { level: 2, stay: false }, {}, cards(99), "2026-11-28"), null, "가리기 문제를 아직 풀지 않았으면 초대하지 않는다");
});

test("단계 초대: 근거 카드 10장이면 2단계로 초대, 머물기·거절 14일·마지막 단계면 묻지 않는다", () => {
  assert.equal(inviteFor(WITH_L2, L1, {}, cards(9), "2026-11-28"), null);
  assert.equal(inviteFor(WITH_L2, L1, {}, cards(10), "2026-11-28"), 2);
  assert.equal(inviteFor(WITH_L2, { ...L1, stay: true }, {}, cards(10), "2026-11-28"), null, "머물기");
  assert.equal(inviteFor(WITH_L2, { ...L1, declinedOn: "2026-11-20" }, {}, cards(10), "2026-11-28"), null, "거절한 지 8일");
  assert.equal(inviteFor(WITH_L2, { ...L1, declinedOn: "2026-11-14" }, {}, cards(10), "2026-11-28"), 2, "거절한 지 14일");
  assert.equal(inviteFor(WITH_L2, { level: 5, stay: false }, {}, cards(99), "2026-11-28"), null);
});

test("단계 판: 1단계에는 위 단계 문항이 나오지 않고, 2단계는 가리기 문제가 많고 알기 복습이 섞인다", () => {
  const l1 = pickLevelSession(WITH_L2, {}, "2026-11-28", 1);
  assert.ok(l1.every((id) => id.includes("/ox")), "1단계 판은 알기 문항만");
  const l2 = pickLevelSession(WITH_L2, {}, "2026-11-28", 2);
  const cur = l2.filter((id) => id.includes("/understand"));
  assert.equal(l2.length, 8);
  assert.ok(cur.length > l2.length - cur.length, "지금 단계가 더 많다");
  assert.ok(cur.length < l2.length, "아래 단계 복습도 섞인다");
  assert.equal(new Set(l2).size, l2.length);
});

test("보이는 화면: 1단계 하단 탭은 넷(말하기 없음), 준비 중 칸은 그 단계에 닿아야 보인다", () => {
  assert.deepEqual(visibleTabs(1).map((t) => t.id), ["class", "road", "note", "me"]);
  assert.deepEqual(visibleSegments("class", 1).map((s) => s.id), ["today"]);
  assert.deepEqual(visibleSegments("note", 1).map((s) => s.id), ["cards", "review"]);
  assert.equal(visibleTabs(4).length, 5, "4단계부터 말하기 탭");
  for (const id of Object.keys(SOON)) {
    const seg = Object.values(STUDY_SEGMENTS).flat().find((s) => s.id === id)!;
    assert.ok(seg.minLevel > 1, `준비 중 칸 ${id}은 1단계 사람에게 보이지 않는다`);
  }
  assert.deepEqual(navForLevel(studyNavOf("reply"), 1), { tab: "class", seg: "today" }, "안 보이는 칸으로 온 링크는 교실로");
  assert.deepEqual(navForLevel(studyNavOf("review"), 1), { tab: "note", seg: "review" });
});

test("첫 3분 문제: 서로 다른 단원의 O 문항 셋, 근거 카드가 되는 것, 짧은 것부터", () => {
  const bank = buildStudyBank();
  assert.equal(bank.starter.length, 3);
  const items = bank.starter.map((id) => bank.items.find((i) => i.id === id)!);
  assert.ok(items.every((i) => i.answer && i.card), "맞히면 근거 카드를 받는 O 문항");
  assert.equal(new Set(items.map((i) => i.unit)).size, 3);
  assert.ok(items.every((i) => i.unit.startsWith("a:")), "업적에서 — 첫 화면 은행에 실리는 것");
  assert.deepEqual(starterOf(bank.items.filter((i) => i.unit.startsWith("a:"))), bank.starter, "빌드마다 같다");
});

// ── 기기 사이 합치기 ─────────────────────────────────────────────────

const rec = (over: Partial<StudyData>): StudyData => ({ ...emptyStudy(), ...over });

test("합치기: 상자는 더 늦게 답한 쪽, 같은 날이면 낮은 칸", () => {
  // [2, 12-01]은 11-28에 답함(3일), [3, 12-03]은 11-26에 답함(7일)
  assert.deepEqual(mergeBox([2, "2026-12-01"], [3, "2026-12-03"]), [2, "2026-12-01"]);
  assert.deepEqual(mergeBox([1, "2026-11-29"], [2, "2026-12-01"]), [1, "2026-11-29"], "같은 날(11-28)이면 낮은 칸");
  assert.deepEqual(mergeBox(undefined, [2, "x"]), [2, "x"]);
});

test("합치기: 두 기기에서 따로 공부해도 날·카드·상자가 모두 남고, 설정은 늦게 고친 쪽", () => {
  const phone = rec({ days: { "2026-11-27": 1 }, wallet: ["a", "b"], boxes: { a: [2, "2026-11-30"] }, goal: 2, updatedAt: 100, intro: true });
  const pc = rec({ days: { "2026-11-27": 2, "2026-11-28": 1 }, wallet: ["c", "a"], boxes: { c: [2, "2026-12-01"] }, goal: 3, updatedAt: 200, level: 2 });
  const m = mergeStudy(phone, pc);
  assert.deepEqual(m.days, { "2026-11-27": 2, "2026-11-28": 1 });
  assert.deepEqual(m.wallet, ["c", "a", "b"]);
  assert.deepEqual(Object.keys(m.boxes).sort(), ["a", "c"]);
  assert.equal(m.goal, 3, "늦게 고친 쪽");
  assert.equal(m.intro, true, "한쪽이라도 안내를 마쳤으면");
  assert.equal(m.level, 2, "단계는 내려가지 않는다");
  assert.deepEqual(mergeStudy(phone, null), phone, "계정에 기록이 없으면 이 기기 것 그대로");
});

test("옛 기록 읽기: 3.0에서 안내를 마친 사람은 목표를 이미 고른 것, 단계는 1", () => {
  const old = normalizeStudy({ v: 1, goal: 2, days: {}, boxes: {}, wallet: [], intro: true } as StudyData)!;
  assert.equal(old.goalAsked, true);
  assert.equal(old.level, 1);
  assert.equal(normalizeStudy({ v: 2 } as unknown as StudyData), null);
});

// ── 문항 검사 (pnpm validate) ─────────────────────────────────────────

test("문항 검사: 지금 문항은 통과하고, 주장을 사실처럼·해석을 O로·없는 앵커·확인 전 근거를 잡는다", () => {
  const achievements = getPublishedAchievements();
  assert.deepEqual(validateStudy(achievements), []);
  const a = achievements.find((x) => x.claims.some((c) => c.assertionType === "CLAIM" && c.assertedBy))!;
  const claim = a.claims.find((c) => c.assertionType === "CLAIM" && c.assertedBy)!;
  const fact = a.claims.find((c) => c.assertionType === "FACT")!;
  const bad = (statement: string, claimIds: string[], answer = true) => ({ id: "ox9", statement, answer, explain: "풀이를 열 자 넘게 적는다.", claimIds });
  const run = (q: ReturnType<typeof bad>) => validateStudy(achievements, { [a.slug]: [q] });
  assert.equal(run(bad("누가 했는지 빼고 주장만 적은 문장이다.", [claim.id])).length, 1, "주장한 사람이 없다");
  assert.deepEqual(run(bad(`${claim.assertedBy}은 그렇게 밝혔다고 적은 문장이다.`, [claim.id])), []);
  assert.equal(run(bad("없는 앵커를 가리키는 문장이다.", ["nope"])).length, 1);
  assert.deepEqual(run(bad("누가 했는지 빼고 주장만 적은 문장이다.", [claim.id], false)), [], "X 문항은 오해라 귀속을 묻지 않는다");
  assert.deepEqual(run(bad("사실만 근거로 쓴 문장이다.", [fact.id])), []);
  const interp = achievements.flatMap((x) => x.claims.map((c) => ({ x, c }))).find(({ c }) => c.assertionType === "INTERPRETATION");
  if (interp) {
    const r = validateStudy(achievements, { [interp.x.slug]: [bad("해석을 사실처럼 외우게 하는 문장이다.", [interp.c.id])] });
    assert.equal(r.length, 1, "해석뿐인 O 문항");
  }
});

// ── 2단계 「가리기」 (R2) ─────────────────────────────────────────────

test("가리기 문항: 은행에 들어오고, 정답은 원본 claim의 층이며, 정책 단원은 위키 정책 페이지로 간다", () => {
  const bank = buildStudyBank();
  const sort = bank.items.filter((i) => i.skill === "A1");
  const nums = bank.items.filter((i) => i.skill === "A3");
  assert.equal(sort.length, SORT_ITEMS.length, "가리기 문항이 모두 실린다");
  assert.ok(nums.length >= 20);
  for (const i of [...sort, ...nums]) {
    assert.equal(i.step, "understand");
    assert.equal(i.kind, "choice");
    assert.ok(i.choice && i.choice.correct >= 0 && i.choice.correct < i.choice.options.length, `${i.id}: 정답 번호`);
  }
  for (const i of sort) {
    const q = SORT_ITEMS.find((x) => `${x.unit}/${x.id}` === i.id)!;
    assert.equal(i.card?.type, q.type, `${i.id}: 카드 층 = 원본 층`);
    const label = i.choice!.options[i.choice!.correct].label;
    if (q.type === "CLAIM") assert.equal(label, `${q.by}의 주장`, `${i.id}: 주장한 쪽이 보기에 나온다`);
  }
  const policyUnits = bank.units.filter((u) => u.course === "policy");
  assert.ok(policyUnits.length > 10);
  for (const u of policyUnits) assert.match(u.href, /^\/wiki\/policy\/[a-z0-9-]+$/);
  assert.ok(bank.items.filter((i) => i.unit.startsWith("p:")).every((i) => i.anchors[0].startsWith("policy:")), "정책 앵커 꼴");
  assert.ok(bank.starter.every((id) => bank.items.find((i) => i.id === id)?.kind === "ox"), "첫 3분은 O/X만");
});

test("가리기 문항은 1단계 판과 1단계 단원 판에 나오지 않는다", () => {
  const bank = buildStudyBank();
  const l1 = pickLevelSession(bank, {}, "2026-11-28", 1);
  assert.ok(l1.every((id) => bank.items.find((i) => i.id === id)?.kind === "ox"));
  const unit = bank.items.find((i) => i.skill === "A3")!.unit;
  assert.ok(unitSession(bank, {}, unit, 1).every((id) => bank.items.find((i) => i.id === id)?.step === "know"));
  assert.ok(unitSession(bank, {}, unit, 2).some((id) => bank.items.find((i) => i.id === id)?.step === "understand"));
});

test("가리기 검사: 지금 문항은 통과하고, 층 바꾸기·귀속 남기기·답 새기·숫자 성격 어긋남을 잡는다", () => {
  const achievements = getPublishedAchievements();
  assert.deepEqual(validateSort(achievements, POLICIES), []);
  assert.deepEqual(validateNumbers(achievements), []);
  const base = SORT_ITEMS.find((q) => q.type === "CLAIM")!;
  const run = (over: Partial<typeof base>) => validateSort(achievements, POLICIES, [{ ...base, ...over }]);
  assert.equal(run({ type: "FACT" }).length >= 1, true, "원본 층과 다른 정답");
  assert.equal(run({ core: `${base.by}는 그렇게 밝혔다고 하는 문장이다.` }).length, 1, "core에 귀속이 남았다");
  assert.equal(run({ from: "정부 주장 자료" }).length, 1, "from에 답이 샌다");
  assert.equal(run({ by: "다른 기관" }).length, 1, "주장한 쪽이 원본과 다르다");
  const a = achievements.find((x) => x.slug === "export-surplus")!;
  const imf = a.keyNumbers.find((k) => a.claims.find((c) => c.id === k.claimId)?.text.includes("전망치"));
  if (imf) {
    const bad = validateNumbers(achievements, [{ id: "n1", unit: "a:export-surplus", keyNumberId: imf.id, claimId: imf.claimId, kind: "actual", question: "이 숫자는 어떤 숫자일까요? 열다섯 자 넘게.", clue: "열 자 넘는 단서 문장." }]);
    assert.ok(bad.some((e) => e.includes("실적이라는데")), "전망을 실적이라 하면 잡는다");
  }
});

// ── 4단계 「답하기」와 건너뛰기 (R3) ─────────────────────────────────

const WITH_L4: StudyBank = {
  ...WITH_L2,
  items: [...WITH_L2.items, ...[1, 2, 3, 4, 5, 6, 7].map((n) => item(["a:one", "a:two", "a:three"][n % 3], n, true, "counter"))],
};

test("초대: 비어 있는 단계(3단계)는 건너뛰어 4단계로 초대한다. 조건은 지금 단계에서 해 본 것", () => {
  const l2: LevelState = { level: 2, stay: false };
  const answered = Object.fromEntries(WITH_L4.items.filter((i) => i.step === "understand").map((i) => [i.id, [2, "x"] as Box]));
  assert.equal(inviteFor(WITH_L4, l2, {}, cards(99), "2026-11-28"), null, "가리기 문제를 아직 20개 풀지 않았다");
  const twenty = { ...answered, ...Object.fromEntries(Array.from({ length: 12 }, (_, k) => [`x${k}`, [2, "x"] as Box])) };
  // 가리기 문항은 8개뿐이라 20개 조건을 채울 수 없다 — 문항이 늘면 열린다. 조건 자체를 본다.
  assert.equal(inviteFor(WITH_L4, l2, twenty, cards(99), "2026-11-28"), null);
  const many: StudyBank = { ...WITH_L4, items: [...WITH_L4.items, ...Array.from({ length: 20 }, (_, k) => item("a:two", 100 + k, true, "understand"))] };
  const all = Object.fromEntries(many.items.filter((i) => i.step === "understand").map((i) => [i.id, [2, "x"] as Box]));
  assert.equal(inviteFor(many, l2, all, cards(99), "2026-11-28"), 4, "3단계가 비어 있으니 4단계로");
});

test("건너뛰기 점검: 4단계가 있어야 켜지고, 그 단계 문제 6개를 단원이 겹치지 않게 낸다", () => {
  assert.deepEqual(skipTargets(WITH_L2, 1), [], "4단계 문항이 없으면 점검도 없다(운영자 결정)");
  assert.deepEqual(skipTargets(WITH_L4, 1), [2, 4]);
  assert.deepEqual(skipTargets(WITH_L4, 2), [4]);
  const ids = skipSession(WITH_L4, {}, 4);
  assert.equal(ids.length, SKIP_SIZE);
  assert.ok(ids.every((id) => WITH_L4.items.find((i) => i.id === id)?.step === "counter"));
  assert.equal(new Set(ids.slice(0, 3).map((id) => id.split("/")[0])).size, 3, "앞의 셋은 서로 다른 단원");
  assert.equal(sessionSize(4), 6, "답하기 판은 문제가 무거워 6개");
});

test("답하기 문항: 쟁점·약점이 은행에 들어오고, 화제 돌리기는 늘 오답이며, 정답 자리가 한곳에 몰리지 않는다", () => {
  const bank = buildStudyBank();
  const debates = bank.items.filter((i) => i.kind === "debate" && i.skill !== "C2");
  const rumorReplies = bank.items.filter((i) => i.kind === "debate" && i.skill === "C2");
  const weak = bank.items.filter((i) => i.skill === "C3");
  for (const i of rumorReplies) {
    assert.equal(i.step, "counter");
    assert.notEqual(i.debate!.skeleton.correct, SKELETON_OPTIONS.findIndex((o) => o.id === "dodge"), `${i.id}: 화제 돌리기는 정답이 아니다`);
    assert.equal(i.debate!.evidence.options.length, 3);
    assert.match(i.debate!.href, /^\/wiki\/policy\/[a-z0-9-]+$/);
  }
  assert.equal(debates.length, DEBATE_ITEMS.length);
  assert.equal(weak.length, WEAKNESS_ITEMS.length);
  const dodge = SKELETON_OPTIONS.findIndex((o) => o.id === "dodge");
  for (const i of debates) {
    assert.equal(i.step, "counter");
    assert.notEqual(i.debate!.skeleton.correct, dodge, `${i.id}: 화제 돌리기는 정답이 아니다`);
    assert.equal(i.debate!.evidence.options.length, 3);
    assert.ok(i.debate!.response.length > 20, `${i.id}: 모범 답변`);
    assert.match(i.debate!.href, /^\/achievement\/[a-z0-9-]+#counterpoint$/);
  }
  const spots = new Set(debates.map((i) => i.debate!.evidence.correct));
  assert.ok(spots.size >= 2, "근거 정답 자리가 섞인다");
  for (const i of weak) assert.ok(i.card && i.anchors[0].startsWith("policy:"), `${i.id}: 약점 카드`);
  assert.ok(levelReady(bank, 4));
  assert.equal(inviteFor(bank, { level: 2, stay: false }, Object.fromEntries(bank.items.filter((i) => i.step === "understand").slice(0, 20).map((i) => [i.id, [2, "x"] as Box])), cards(10), "2026-11-28"), 3, "가리기 20개를 풀면 3단계 따지기로(R4부터 3단계가 있다)");
});

test("답하기 검사: 지금 문항은 통과하고, 반론의 근거를 오답으로 쓰거나 비판을 오답으로 쓰면 잡는다", () => {
  const achievements = getPublishedAchievements();
  assert.deepEqual(validateDebate(achievements), []);
  assert.deepEqual(validateWeakness(POLICIES), []);
  const q = DEBATE_ITEMS[0];
  const bad = validateDebate(achievements, [{ ...q, decoys: [{ ...q.evidence, label: "같은 근거를 오답으로 쓴 보기" }, q.decoys[1]] }]);
  assert.ok(bad.some((e) => e.includes("정답이 둘")));
  const w = WEAKNESS_ITEMS[0];
  const policy = POLICIES.find((p) => p.slug === w.unit.slice(2))!;
  const other = policy.critiqueIds.find((id) => id !== w.critique.claimId);
  if (other) assert.ok(validateWeakness(POLICIES, [{ ...w, decoys: [{ claimId: other, label: "다른 비판을 오답으로 쓴 보기" }, w.decoys[1]] }]).some((e) => e.includes("정답이 둘")));
});

// ── 3단계 「따지기」와 실력 점검 (R4) ─────────────────────────────────

test("따지기 문항: 네 갈래가 은행에 들어오고, 단계는 3(source), 언행 단원은 /words로 간다", () => {
  const bank = buildStudyBank();
  const l3 = bank.items.filter((i) => i.step === "source");
  for (const skill of ["A2", "A4", "B1", "B2"]) assert.ok(l3.some((i) => i.skill === skill), `${skill} 문항이 있다`);
  for (const i of l3) assert.ok(i.choice && i.choice.correct >= 0 && i.choice.correct < i.choice.options.length, `${i.id}: 정답 번호`);
  assert.ok(l3.filter((i) => i.skill === "B2").every((i) => i.choice?.evidence), "제목과 근거 문항은 근거 문장을 함께 보인다");
  assert.ok(l3.filter((i) => i.skill === "A4").every((i) => i.choice!.options[i.choice!.correct].label !== "언론 기사"), "언론 기사는 늘 오답 보기");
  const words = bank.units.filter((u) => u.course === "words");
  assert.ok(words.length > 5);
  for (const u of words) assert.match(u.href, /^\/words\/[a-z0-9-]+$/);
  assert.ok(bank.items.filter((i) => i.unit.startsWith("w:")).every((i) => i.anchors[0].startsWith("words:")));
});

test("따지기 검사: 지금 문항은 통과하고, 확인 수준을 거꾸로 하거나 출처에 없는 자료를 답으로 하면 잡는다", () => {
  const achievements = getPublishedAchievements();
  assert.deepEqual(validateWeigh(achievements, POLICIES, STATEMENTS as never), []);
  const v = CHECK_ITEMS.find((q) => q.kind === "verified")!;
  assert.equal(validateWeigh(achievements, POLICIES, STATEMENTS as never, { check: [{ ...v, answer: "unconfirmed" }] }).length, 1, "확인된 claim을 확인 안 됨으로");
  const g = CHECK_ITEMS.find((q) => q.kind === "gap")!;
  assert.equal(validateWeigh(achievements, POLICIES, STATEMENTS as never, { check: [{ ...g, gapIndex: 999 }] }).length, 1, "없는 gap");
  const w = WEIGHT_ITEMS.find((q) => q.answer === "legislative")!;
  const other = (["statistics", "judicial", "official"] as const).find((t) => {
    const unit = w.unit;
    const c = (unit.startsWith("a:") ? achievements.find((a) => a.slug === unit.slice(2))?.claims : POLICIES.find((p) => p.slug === unit.slice(2))?.claims)?.find((x) => x.id === w.claimId);
    const srcs = unit.startsWith("a:") ? achievements.find((a) => a.slug === unit.slice(2))?.sources : POLICIES.find((p) => p.slug === unit.slice(2))?.sources;
    return !c?.sourceIds.some((id) => srcs?.find((x) => x.id === id)?.type === t);
  });
  if (other) assert.equal(validateWeigh(achievements, POLICIES, STATEMENTS as never, { weight: [{ ...w, answer: other }] }).length, 1, "출처 종류에 없는 답");
});

test("실력 점검: 3단계부터, 28일마다, 처음 보는 문장만, 기술을 고루 12개", () => {
  const bank = buildStudyBank();
  assert.equal(assessReady(2, [], "2026-11-28"), false, "2단계는 아직");
  assert.equal(assessReady(3, [], "2026-11-28"), true);
  assert.equal(assessReady(3, [{ day: "2026-11-10" }], "2026-11-28"), false, "18일 전에 봤다");
  assert.equal(assessReady(3, [{ day: "2026-10-31" }], "2026-11-28"), true, "28일 지났다");
  const seen = Object.fromEntries(bank.items.slice(0, 40).map((i) => [i.id, [2, "x"] as Box]));
  const checked = bank.items.slice(40, 60).map((i) => i.id);
  const ids = pickAssess(bank, seen, checked);
  assert.equal(ids.length, ASSESS_SIZE);
  assert.ok(ids.every((id) => !seen[id] && !checked.includes(id)), "푼 적도, 점검에 낸 적도 없는 문항");
  const skills = new Set(ids.map((id) => bank.items.find((i) => i.id === id)!.skill));
  assert.ok(skills.size >= 4, "기술이 고루 섞인다");
  assert.ok(ids.every((id) => (bank.items.find((i) => i.id === id)!.step as string) !== "counter"), "3단계 사람에게 4단계 문항을 내지 않는다");
});

function pickAssess(bank: StudyBank, boxes: Record<string, Box>, checked: string[]) {
  return assessSession(bank, boxes, checked, 3);
}

test("도는 말 판정: 근거보다 세게 말하지 않고, 승인 전에는 아무 데도 나가지 않는다", () => {
  assert.deepEqual(validateVerdicts(POLICIES), [], "초안이 규칙을 지킨다");
  assert.ok(Object.values(VERDICTS).every((v) => !v.approved || v.approved >= v.drafted));
  // 부처 해명(CLAIM)뿐인 도는 말을 하나 찾아 「사실과 다름」이라 하면 걸린다.
  const officialOnly = POLICIES.flatMap((p) => p.rumors.map((r) => ({ p, r, claims: r.claimIds.map((id) => p.claims.find((c) => c.id === id)!) })))
    .find(({ claims }) => allowedValues(claims).join() === "official-only,unknown");
  assert.ok(officialOnly, "부처 해명뿐인 도는 말이 있다");
  const key = `${officialOnly.p.slug}#${officialOnly.r.id}`;
  const tooStrong: Record<string, Verdict> = { [key]: { value: "false", note: "부처가 사실이 아니라고 설명했다.", drafted: "2026-11-28" } };
  assert.equal(validateVerdicts(POLICIES, tooStrong).length, 1, "해명만으로 「사실과 다름」은 안 된다");
  // 승인 전에는 보이지 않고 문항도 없다.
  const draft: Record<string, Verdict> = { [key]: { value: "official-only", note: "부처가 사실이 아니라고 설명했지만 따로 확인된 것은 아니다.", drafted: "2026-11-28" } };
  assert.equal(approvedVerdict(officialOnly.p.slug, officialOnly.r.id, draft), null);
  assert.equal(rumorItems(draft, []).items.length, 0, "승인 전에는 문항이 생기지 않는다");
  // 승인하면 3단계 「맞을까?」가 생기고, 뼈대는 「모른다」다.
  const approved = { [key]: { ...draft[key], approved: "2026-11-28" } };
  const { items } = rumorItems(approved, []);
  const pick = items.find((i) => i.kind === "choice")!;
  assert.equal(pick.step, "source");
  assert.equal(pick.skill, "C2");
  assert.equal(pick.choice!.options[pick.choice!.correct].label, "정부 해명만 있어요");
  assert.equal(pick.explain, draft[key].note);
  const reply = items.find((i) => i.kind === "debate");
  if (reply) {
    assert.equal(reply.step, "counter");
    assert.equal(SKELETON_OPTIONS[reply.debate!.skeleton.correct].id, "unknown");
  }
  // 문항 은행 전체도 승인된 판정만 쓴다.
  const bank = buildStudyBank();
  const rumorIds = bank.items.filter((i) => /\/[vr]-/.test(i.id)).map((i) => i.id);
  const approvedCount = Object.values(VERDICTS).filter((v) => v.approved).length;
  assert.ok(approvedCount > 0 || rumorIds.length === 0, "승인된 판정이 없으면 도는 말 문항도 없다");
});

test("도는 말 판정: 승인 스크립트는 그 판정의 줄에만 날짜를 적고, 질문 꼴은 문항으로 내지 않는다", () => {
  const src = readFileSync(join(process.cwd(), "src/content/policies/verdicts.ts"), "utf8");
  const draft = Object.entries(VERDICTS).find(([, x]) => !x.approved);
  if (!draft) return; // 모두 승인됐으면 볼 줄이 없다
  const [key, v] = draft;
  const out = approveInSource(src, key, "2026-12-01")!;
  assert.ok(out, "줄을 찾는다");
  const changed = out.split("\n").filter((l, i) => l !== src.split("\n")[i]);
  assert.equal(changed.length, 1, "한 줄만 바뀐다");
  assert.ok(changed[0].includes(`${JSON.stringify(key)}:`) && changed[0].endsWith(`drafted: "${v.drafted}", approved: "2026-12-01" },`));
  assert.equal(approveInSource(out, key, "2026-12-02"), null, "이미 승인된 줄은 다시 적지 않는다");
  assert.equal(approveInSource(src, "없는#열쇠", "2026-12-01"), null);
  assert.ok(isQuestion("무기징역을 받은 범죄자를 가석방한다는 소식이 사실인가"));
  assert.ok(!isQuestion("전 국민이 똑같이 받는다"));
});

test("5단계 말하기: 내 말로 답하기는 4단계 쟁점을 잇고, 말의 뼈대는 원문 그대로, 한 판에 직접 답하기는 둘까지", () => {
  const bank = buildStudyBank();
  const says = bank.items.filter((i) => i.kind === "say");
  const parts = bank.items.filter((i) => i.kind === "parts");
  assert.ok(levelReady(bank, 5), "5단계 문항이 있다");
  assert.ok(says.length > 0 && parts.length === SPEECH_PARTS.length);
  for (const i of says) {
    assert.equal(i.step, "speak");
    assert.equal(i.skill, "C4");
    const from = bank.items.find((d) => d.kind === "debate" && d.id === i.id.replace(/\/t([0-9]+)$/, "/d$1").replace(/\/t-/, "/r-"));
    assert.ok(from, `${i.id}: 이어지는 4단계 문항이 있다`);
    assert.equal(i.say!.response, from!.debate!.response, "모범 답은 4단계와 같다");
  }
  for (const i of parts) {
    assert.equal(i.skill, "B3");
    assert.ok(i.parts!.sentences.some((x) => x.role === "claim"));
    assert.match(i.parts!.href, /^\/words\/[a-z0-9-]+$/);
  }
  // 한 판 — 직접 답하기는 둘까지.
  const boxes: Record<string, Box> = {};
  for (let d = 1; d <= 10; d++) {
    const ids = pickLevelSession(bank, boxes, `2026-12-${String(d).padStart(2, "0")}`, 5);
    assert.ok(ids.filter((id) => bank.items.find((i) => i.id === id)!.kind === "say").length <= SAY_PER_SESSION);
    for (const id of ids) boxes[id] = [2, "2099-01-01"];
  }
  // 4단계에서 답하기 10번이면 5단계로 초대.
  const ten = Object.fromEntries(bank.items.filter((i) => i.step === "counter").slice(0, 10).map((i) => [i.id, [2, "x"] as Box]));
  assert.equal(inviteFor(bank, { level: 4, stay: false }, ten, cards(10), "2026-11-28"), 5);
  assert.ok(assessSession(bank, {}, [], 5).every((id) => bank.items.find((i) => i.id === id)!.kind !== "say"), "실력 점검에 직접 답하기는 넣지 않는다");
  // 칸 — 도는 말과 30초 설명은 이제 준비 중이 아니다.
  assert.ok(!("rumors" in SOON) && !("explain" in SOON));
});

test("말의 뼈대 검사: 원문에 없는 문장, 순서가 바뀐 문장, 주장 없는 토막을 잡는다", () => {
  assert.deepEqual(validateSpeech(STATEMENTS), []);
  const q = SPEECH_PARTS[0];
  const swapped = { ...q, parts: [q.parts[1], q.parts[0], ...q.parts.slice(2)] };
  assert.ok(validateSpeech(STATEMENTS, [swapped]).some((e) => e.includes("이어지지 않는다")));
  const made = { ...q, parts: q.parts.map((x, k) => (k === 0 ? { ...x, text: x.text + " 지어낸 말." } : x)) };
  assert.ok(validateSpeech(STATEMENTS, [made]).some((e) => e.includes("원문에 없는")));
  const noClaim = { ...q, parts: q.parts.map((x) => ({ ...x, role: "reason" as const })) };
  assert.ok(validateSpeech(STATEMENTS, [noClaim]).some((e) => e.includes("주장이 없다")));
});

test("점검·개선(2026-11-28): 빈 단원 숨기기, 첫 화면 은행, 열매, 확신 착각 합치기, 직접 답하기 미리 당기지 않기", () => {
  const bank = buildStudyBank();
  // 길에는 내 단계까지 풀 문항이 있는 단원만 보인다.
  for (const level of [1, 2, 3, 4, 5]) {
    for (const course of ["achievement", "policy", "words"]) {
      for (const u of courseUnits(bank, course, level)) {
        assert.ok(unitSession(bank, {}, u.id, level).length > 0, `L${level} ${u.id}: 누르면 빈 판이 열리지 않는다`);
      }
    }
  }
  assert.ok(courseUnits(bank, "policy", 2).length < bank.units.filter((u) => u.course === "policy").length, "2단계에서는 위 단계 문항만 있는 정책 단원이 숨는다");

  // 첫 화면 은행 — 1단계 문항과 그 단원만, 첫 3분 문제는 그 안에.
  const entry = entryBank(bank);
  assert.ok(entry.items.every((i) => i.step === "know"));
  assert.ok(entry.items.every((i) => entry.units.some((u) => u.id === i.unit)));
  assert.ok(entry.starter.every((id) => entry.items.some((i) => i.id === id)));
  assert.ok(JSON.stringify(entry).length * 5 < JSON.stringify(bank).length, "전체보다 훨씬 가볍다");

  // 열매 — 그 단원에 있는 단계를 모두 마치면(알기 말고 하나 더 있어야).
  const unit = bank.units.find((u) => new Set(bank.items.filter((i) => i.unit === u.id).map((i) => i.step)).size >= 2)!;
  const items = bank.items.filter((i) => i.unit === unit.id);
  const all = Object.fromEntries(items.map((i) => [i.id, [3, "2099-01-01"] as Box]));
  assert.equal(unitStage(items, all), "fruit");
  const knowOnly = bank.items.filter((i) => i.unit === bank.units.find((u) => bank.items.filter((x) => x.unit === u.id).every((x) => x.step === "know"))?.id);
  if (knowOnly.length) assert.notEqual(unitStage(knowOnly, Object.fromEntries(knowOnly.map((i) => [i.id, [3, "2099-01-01"] as Box]))), "fruit", "알기뿐인 단원은 꽃까지");

  // 「확신했는데 틀림」 — 한 기기에서 맞혀 지운 것을 다른 기기의 옛 표시가 되살리지 않는다.
  const id = "a:x/ox1";
  const missed = { ...emptyStudy(), boxes: { [id]: [1, "2026-11-21"] as Box }, sureMisses: { [id]: "2026-11-20" }, updatedAt: 1 };
  const fixed = { ...emptyStudy(), boxes: { [id]: [2, addDays("2026-11-22", 3)] as Box }, sureMisses: {}, updatedAt: 2 };
  assert.equal(answeredOn(fixed.boxes[id]), "2026-11-22");
  assert.deepEqual(mergeStudy(fixed, missed).sureMisses, {}, "나중에 맞혔으면 지운다");
  assert.deepEqual(mergeStudy(missed, { ...missed, sureMisses: {} }).sureMisses, { [id]: "2026-11-20" }, "아직 틀린 채면 남는다");
  // 칸 순서만 다른 기록은 같다 — 다시 쓰지 않는다.
  const a = { ...emptyStudy(), goal: 2 as const, level: 3 as const };
  const b = Object.fromEntries(Object.entries(a).reverse()) as typeof a;
  assert.ok(sameStudy(a, b));
  assert.ok(!sameStudy(a, { ...a, goal: 1 }));

  // 5단계 — 다 익혀 때가 안 된 직접 답하기는 미리 당겨 내지 않는다.
  const says = Object.fromEntries(bank.items.filter((i) => i.kind === "say").map((i) => [i.id, [3, "2099-01-01"] as Box]));
  const ids = pickLevelSession(bank, says, "2026-12-01", 5);
  assert.ok(ids.every((x) => bank.items.find((i) => i.id === x)!.kind !== "say"));
  assert.ok(ids.length > 0, "말의 뼈대와 복습으로 채운다");
});

test("시기 건너뛰기: 이재명 정부부터 걸으면 그 첫 단원이 지금 단원이고, 성남·경기 문항은 한 판에 나오지 않는다", () => {
  const bank = buildStudyBank();
  const gov = withoutSkipped(bank, ["seongnam", "gyeonggi"]);
  const eraOf = (unit: string) => bank.units.find((u) => u.id === unit)!;
  const cur = currentUnit(gov, {});
  assert.ok(cur && eraOf(cur).era === "government", "지금 단원은 이재명 정부의 첫 단원");
  assert.ok(unitOpen(gov, {}, cur!), "그 단원은 열려 있다");
  for (const level of [1, 3] as const) {
    const ids = pickLevelSession(gov, {}, "2026-12-01", level);
    assert.ok(ids.length > 0);
    assert.ok(ids.every((id) => { const u = eraOf(id.split("/")[0]); return u.course !== "achievement" || u.era === "government"; }), `L${level}: 건너뛴 시기의 업적이 없다`);
  }
  assert.equal(gov.units.filter((u) => u.course === "policy").length, bank.units.filter((u) => u.course === "policy").length, "정책 단원은 시기와 상관없이 남는다");
  assert.equal(withoutSkipped(bank, []), bank, "건너뛰지 않으면 그대로");
  // 합칠 때 늦게 고친 쪽의 선택을 따르고, 물었다는 표시는 어느 쪽이든 남는다.
  const a = { ...emptyStudy(), skipEras: ["seongnam"], eraAsked: true, updatedAt: 1 };
  const b = { ...emptyStudy(), skipEras: ["seongnam", "gyeonggi"], eraAsked: false, updatedAt: 2 };
  assert.deepEqual(mergeStudy(a, b).skipEras, ["seongnam", "gyeonggi"]);
  assert.equal(mergeStudy(a, b).eraAsked, true);
});

test("정책 팩트 알기: 이재명 정부부터 걸으면 업적 14건을 다 익힌 뒤에도 정책 단원의 새 O/X가 이어진다", () => {
  const bank = buildStudyBank();
  const gov = withoutSkipped(bank, ["seongnam", "gyeonggi"]);
  const policyOx = bank.items.filter((i) => i.kind === "ox" && i.unit.startsWith("p:"));
  assert.ok(policyOx.length >= 300, "정책 알기 문항이 수백 개");
  assert.ok(policyOx.every((i) => i.step === "know" && i.anchors.every((a) => a.startsWith("policy:"))));
  const done = Object.fromEntries(gov.items.filter((i) => i.unit.startsWith("a:")).map((i) => [i.id, [3, "2099-01-01"] as Box]));
  const ids = pickLevelSession(gov, done, "2026-12-01", 1);
  assert.ok(ids.length > 0 && ids.every((id) => id.startsWith("p:")), "다음은 정책 단원");
  assert.ok(courseUnits(bank, "policy", 1).length >= 150, "1단계에서도 정책 팩트의 길이 열린다");
});

// ── 같이 공부하기(docs/study-together.md) ──────────────────────────
import {
  crowdLine,
  CROWD_MIN,
  duoable,
  duoCode,
  DUO_CODE,
  duoRows,
  itemKey,
  pickLabel,
  pickNumber,
  rightPick,
  rowAgreed,
  weekGoal,
  weekTotals,
  WEEK_GOAL_MIN,
} from "./together";

test("같이 공부하기 — 문항 키는 Firestore 문서 id가 되고 규칙의 모양과 맞다", () => {
  const rule = /^[apwcs]:[a-z0-9-]{1,60}~[a-z0-9-]{1,40}$/;
  for (const i of buildStudyBank().items) {
    const key = itemKey(i.id);
    assert.ok(!key.includes("/"), key);
    assert.ok(rule.test(key), `firestore.rules studyItems 모양: ${key}`);
  }
});

test("같이 공부하기 — 함께 푼 사람이 적으면 비율을 보이지 않는다", () => {
  assert.equal(crowdLine(CROWD_MIN - 1, 2), null);
  assert.equal(crowdLine(NaN, 0), null);
  const easy = crowdLine(20, 17)!;
  assert.equal(easy.pct, 85);
  assert.equal(easy.tricky, false);
  const hard = crowdLine(10, 4)!;
  assert.equal(hard.tricky, true);
  assert.match(hard.text, /헷갈리는/);
  assert.equal(crowdLine(5, 9)!.pct, 100, "r이 n보다 커도 100%를 넘지 않는다");
});

test("같이 공부하기 — 이번 주 함께 목표는 지난주보다 조금 더, 바닥이 있다", () => {
  // 2026-12-01은 화요일. 이번 주 월요일 11-30, 지난주 월요일 11-23.
  const t = weekTotals({ "2026-11-22": 99, "2026-11-23": 10, "2026-11-29": 30, "2026-11-30": 5, "2026-12-01": 7, "2026-12-02": 100 }, "2026-12-01");
  assert.deepEqual(t, { thisWeek: 12, lastWeek: 40 });
  assert.equal(weekGoal(0), WEEK_GOAL_MIN);
  assert.equal(weekGoal(200), 220);
  assert.equal(weekGoal(201), 230);
});

test("같이 공부하기 — 같이 풀기는 답을 견줄 수 있는 문항만, 답은 숫자 하나로", () => {
  const bank = buildStudyBank();
  for (const i of bank.items) assert.equal(duoable(i), i.kind === "ox" || i.kind === "choice", i.id);
  assert.equal(pickNumber(true), 1);
  assert.equal(pickNumber(false), 0);
  assert.equal(pickNumber(2), 2);
  assert.equal(pickNumber(-1), -1);
  assert.equal(pickNumber(null), null);
  const ox = bank.items.find((i) => i.kind === "ox")!;
  assert.equal(pickLabel(ox, rightPick(ox)), ox.answer ? "⭕" : "❌");
  assert.equal(pickLabel(ox, -1), "잘 모르겠어요");
  const choice = bank.items.find((i) => i.kind === "choice")!;
  assert.equal(pickLabel(choice, rightPick(choice)), choice.choice!.options[choice.choice!.correct].label);
});

test("같이 공부하기 — 코드 모양, 답이 갈린 문제", () => {
  let k = 0;
  const code = duoCode(() => (k++ % 7) / 7);
  assert.ok(DUO_CODE.test(code), code);
  assert.ok(DUO_CODE.test(duoCode()));
  const rows = duoRows(["a", "b", "c"], [1, 0, 1], [1, 1, 1], [[1, 0, 0]]);
  assert.deepEqual(rows.map(rowAgreed), [true, false, false]);
  assert.deepEqual(rows[1], { id: "b", mine: 1, host: 0, others: [0] });
  assert.equal(rowAgreed(duoRows(["a"], [1], null, [])[0]), true, "혼자면 갈린 것이 없다");
});

// ── 스페셜 배움길 「12·3 국민주권의 날」(docs/study-dec3.md) ─────────────
import { DEC3_PATH, isSpecialDay, specialDayKey, specialDayUnits, specialEarned, specialItemId, specialRewardHref, specialRewards, specialUnitId } from "../../content/study/dec3";
import { BOX_DAYS } from "./rules";
import { FURNITURE_BY_ID } from "../garden/room/catalog";

test("스페셜 배움길 — 모든 문항이 은행에 실리고, 1단계 첫 화면 은행에도 실린다", () => {
  const bank = buildStudyBank();
  const want = DEC3_PATH.units.flatMap((u) => u.items.map((q) => specialItemId(u, q)));
  const ids = new Set(bank.items.map((i) => i.id));
  for (const id of want) assert.ok(ids.has(id), `은행에 없다: ${id}`);
  const units = bank.units.filter((u) => u.course === "special");
  assert.deepEqual(units.map((u) => u.id), DEC3_PATH.units.map(specialUnitId));
  assert.ok(units.every((u) => u.special === "dec3"));
  const entry = entryBank(bank);
  for (const id of want) assert.ok(entry.items.some((i) => i.id === id), `첫 화면 은행에 없다: ${id}`);
  // 오늘의 한 판은 스페셜 단원으로 시작하지 않는다 — 은행의 맨 뒤에 있다.
  assert.equal(bank.units.at(-1)?.course, "special");
});

test("스페셜 배움길 — 단원을 마친 만큼 보상을 셈한다", () => {
  const box = (n: number) => [n, "2099-01-01"] as [number, string];
  assert.deepEqual(specialEarned(DEC3_PATH, {}), []);
  const first = DEC3_PATH.units[0];
  const half: Record<string, [number, string]> = Object.fromEntries(first.items.slice(1).map((q) => [specialItemId(first, q), box(2)]));
  assert.deepEqual(specialEarned(DEC3_PATH, half), [], "한 문항이라도 안 풀었으면 없다");
  // 틀린 문항(1칸)이 있어도 모두 풀었으면 마친 것이다 — 복습에서 맞힐 때까지 가구를 미루지 않는다.
  const done = Object.fromEntries(first.items.map((q, k) => [specialItemId(first, q), box(k === 0 ? 1 : 2)]));
  assert.deepEqual(specialEarned(DEC3_PATH, done), first.rewards);
  const all = Object.fromEntries(DEC3_PATH.units.flatMap((u) => u.items.map((q) => [specialItemId(u, q), box(3)])));
  assert.deepEqual(specialEarned(DEC3_PATH, all), specialRewards(DEC3_PATH));
});

test("스페셜 배움길 — 보상은 정원 품목표의 12·3 한정 가구와 빛의 혁명 응원봉이고, 모두 이 길에서만 받는다", () => {
  const ids = specialRewards(DEC3_PATH);
  for (const id of ids) {
    const f = FURNITURE_BY_ID.get(id);
    assert.ok(f, `정원 품목표에 없는 가구: ${id} (room/night1203.ts·room/lightsticks.ts)`);
    assert.ok(["night1203", "lights"].includes((f as { collection?: string }).collection ?? ""), `${id}: 12·3 가구나 응원봉이 아니다`);
  }
  // 응원봉 여섯은 모두 이 길의 보상이다 — 잼으로 팔지 않으므로 빠지면 받을 길이 없다.
  for (const id of ["led-blue", "led-heart", "led-star", "led-rainbow", "led-flower", "led-wave"]) assert.ok(ids.includes(id), `보상에 없는 응원봉: ${id}`);
});

test("스페셜 배움길 — 가구마다 그 가구를 주는 단원으로 가는 주소", () => {
  assert.equal(specialRewardHref("n1203-tractor"), "/study?unit=s%3Adec3-square");
  assert.equal(specialRewardHref("n1203-clock"), "/study?unit=s%3Adec3-justice");
  assert.equal(specialRewardHref("없는-가구"), "/study?tab=path");
});

test("스페셜 배움길 — 12월 3일에 그날 모든 문항을 푼 단원은 기념 선물(해마다·단원마다 한 번)", () => {
  assert.equal(isSpecialDay("2026-12-03"), true);
  assert.equal(isSpecialDay("2026-12-02"), false);
  const [u1, u2] = DEC3_PATH.units;
  // 12월 3일에 푼 문항: 맞힌 것(2칸)과 틀린 것(1칸) — 둘 다 그날 푼 것이다.
  const on3 = (k: number) => grade(undefined, k !== 0, "2026-12-03");
  const boxes: Record<string, [number, string]> = Object.fromEntries(u1.items.map((q, k) => [specialItemId(u1, q), on3(k)]));
  // 단원 2는 전날 풀었다 — 기념 선물은 아니다(가구는 이미 받을 수 있다).
  for (const q of u2.items) boxes[specialItemId(u2, q)] = grade(undefined, true, "2026-12-02");
  assert.deepEqual(specialDayUnits(DEC3_PATH, boxes, "2026-12-03", BOX_DAYS).map((u) => u.slug), [u1.slug]);
  assert.deepEqual(specialDayUnits(DEC3_PATH, boxes, "2026-12-04", BOX_DAYS), [], "12월 3일이 아니면 없다");
  // 전날 푼 단원도 12월 3일에 다시 풀면 받는다.
  for (const q of u2.items) boxes[specialItemId(u2, q)] = grade(boxes[specialItemId(u2, q)], true, "2026-12-03");
  assert.deepEqual(specialDayUnits(DEC3_PATH, boxes, "2026-12-03", BOX_DAYS).map((u) => u.slug), [u1.slug, u2.slug]);
  assert.equal(specialDayKey(DEC3_PATH, u1, "2026-12-03"), "dec3:2026:dec3-night");
});

test("월간 잼은 하루 한 번, 쉬어도 누적하고 월이 바뀌면 새로 시작한다", () => {
  const days = { "2026-11-30": 1, "2026-12-01": 4, "2026-12-02": 0, "2026-12-05": 2, "2026-12-08": 3 };
  const result = collection(days, "2026-12-05");
  assert.equal(result.count, 2);
  assert.equal(result.earned?.name, "귤");
  assert.equal(result.next?.day, 3);
  assert.equal(result.jars[0].date, "2026-12-01");
  assert.equal(collection(days, "2026-12-06").earned, undefined);
  assert.equal(collection(days, "2027-01-01").count, 0);
  assert.equal(collection(Object.fromEntries(Array.from({ length: 14 }, (_, k) => [addDays("2026-12-01", k), 1])), "2026-12-14").next, undefined);
});

test("짧은 OX는 새 문항을 단원마다 고르고, 같은 날엔 구성이 같다", () => {
  const today = "2026-12-13";
  const rounds = shortRounds(BANK, {}, today);
  assert.deepEqual(rounds, shortRounds(BANK, {}, today));
  assert.notDeepEqual(rounds, shortRounds(BANK, {}, addDays(today, 1)));
  assert.equal(rounds.length, 2);
  assert.equal(new Set(rounds.flatMap(r => r.ids)).size, 6);
  const items = rounds[0].ids.map(id => BANK.items.find(i => i.id === id)!);
  assert.equal(new Set(items.map(i => i.unit)).size, 3);
  assert.equal(new Set(items.map(i => i.answer)).size, 2);
  assert.deepEqual(shortRounds(withoutSkipped(BANK, ["seongnam"]), {}, today), []);
});

test("짧은 복습은 틀린 것부터, 내일 문제와 상위 단계는 빼고 빈 자리는 새 문제로", () => {
  const today = "2026-12-13";
  const boxes: Record<string, Box> = {
    "a:one/ox1": [2, "2026-12-10"], "a:one/ox2": [1, today], "a:one/ox3": [1, "2026-12-14"],
  };
  const bank = { ...BANK, items: [...BANK.items, item("a:one", 9, true, "source")] };
  const rounds = shortRounds(bank, boxes, today);
  assert.deepEqual(rounds[0].ids, ["a:one/ox2", "a:one/ox1", "a:one/ox4"]);
  assert.equal(rounds[0].review, 2);
  assert.ok(rounds.flatMap(r => r.ids).every(id => !id.includes("source") && id !== "a:one/ox3"));
  assert.deepEqual(tomorrowReview(bank, boxes, today), { count: 1, title: "a:one" });
  assert.equal(shortRounds({ ...BANK, items: BANK.items.slice(0, 1) }, boxes, today)[0].ids.length, 1);
});
