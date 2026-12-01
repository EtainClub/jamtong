"use client";

import {
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";

import { DAY_ROUNDS_MAX, itemKey } from "@/features/study/together";

import { firebaseDb } from "./client";

/**
 * 잼공 같이 공부하기 — 설계는 docs/study-together.md. 규칙은 firestore.rules의 studyItems·studyDays·studyDuos.
 *
 * studyItems/{문항}          함께 푼 사람의 첫 답 {n: 푼 사람, r: 처음에 맞힌 사람}. 누구나 읽는다.
 *   └ voters/{uid}           한 사람의 첫 답 {ok}. 본인만 읽는다. 한 사람이 문항 하나에 한 번.
 * studyDays/{YYYY-MM-DD}     그날 함께 {learners: 공부한 사람, rounds: 판}. 누구나 읽는다.
 *   └ learners/{uid}         그날 내가 보탠 판 {n}. 본인만. 하루 DAY_ROUNDS_MAX판까지 센다.
 * studyDuos/{코드}            같이 풀기 한 판 {ids, picks: 보낸 사람의 답}. 코드를 아는 사람만 닿는다.
 *   └ mates/{uid}            같이 푼 사람의 답 {picks}. 한 사람 한 번. 코드를 아는 사람은 누구나 읽는다.
 *
 * ★ 이름·uid는 화면에 내보내지 않는다. 문서에도 사람을 되짚을 것을 적지 않는다(같이 풀기 문서에 보낸 사람 uid가 없다).
 * ★ 실패해도 공부는 계속된다. 여기 쓰는 것은 덤이다 — 오류는 콘솔에 남기고 화면은 그 줄만 빼고 그린다.
 */

export interface ItemCrowd {
  n: number;
  r: number;
}

/**
 * 처음 푼 문항의 답을 보탠다(한 사람 한 번). 보탠 뒤(또는 이미 보탰으면 지금)의 숫자를 돌려준다.
 * first=false면 쓰지 않고 읽기만 한다 — 상자에 이미 있던 문항(복습)은 첫 답이 아니다.
 */
export async function crowdAnswer(uid: string | null, itemId: string, ok: boolean, first: boolean): Promise<ItemCrowd | null> {
  const db = firebaseDb();
  if (!db) return null;
  const ref = doc(db, "studyItems", itemKey(itemId));
  try {
    if (!first || !uid) {
      const snap = await getDoc(ref);
      return { n: Number(snap.get("n")) || 0, r: Number(snap.get("r")) || 0 };
    }
    const voterRef = doc(db, "studyItems", itemKey(itemId), "voters", uid);
    return await runTransaction(db, async (tx) => {
      const [item, voter] = await Promise.all([tx.get(ref), tx.get(voterRef)]);
      const n = Number(item.get("n")) || 0;
      const r = Number(item.get("r")) || 0;
      if (voter.exists()) return { n, r };
      tx.set(voterRef, { ok, at: serverTimestamp() });
      tx.set(ref, { n: n + 1, r: r + (ok ? 1 : 0), at: serverTimestamp() });
      return { n: n + 1, r: r + (ok ? 1 : 0) };
    });
  } catch (error) {
    console.error("[study] 함께 푼 답을 보태지 못했다", error);
    return null;
  }
}

export interface StudyDay {
  learners: number;
  rounds: number;
}

/** 오늘 판 하나를 마쳤다 — 오늘 함께 공부한 사람·판에 보탠다. 보탠 뒤의 그날 숫자를 돌려준다. */
export async function addRound(uid: string, day: string): Promise<StudyDay | null> {
  const db = firebaseDb();
  if (!db) return null;
  const dayRef = doc(db, "studyDays", day);
  const meRef = doc(db, "studyDays", day, "learners", uid);
  try {
    return await runTransaction(db, async (tx) => {
      const [d, me] = await Promise.all([tx.get(dayRef), tx.get(meRef)]);
      const learners = Number(d.get("learners")) || 0;
      const rounds = Number(d.get("rounds")) || 0;
      const mine = me.exists() ? Number(me.get("n")) || 0 : 0;
      if (mine >= DAY_ROUNDS_MAX) return { learners, rounds };
      const next = { learners: learners + (me.exists() ? 0 : 1), rounds: rounds + 1 };
      tx.set(meRef, { n: mine + 1, at: serverTimestamp() });
      tx.set(dayRef, next);
      return next;
    });
  } catch (error) {
    console.error("[study] 오늘 함께 공부한 판에 보태지 못했다", error);
    return null;
  }
}

/** 오늘 함께 — 바뀌면 다시 부른다. 끄는 함수를 돌려준다. */
export function watchStudyDay(day: string, on: (d: StudyDay) => void): () => void {
  const db = firebaseDb();
  if (!db) return () => {};
  return onSnapshot(
    doc(db, "studyDays", day),
    (snap) => on({ learners: Number(snap.get("learners")) || 0, rounds: Number(snap.get("rounds")) || 0 }),
    (error) => console.error("[study] 오늘 함께 공부한 숫자를 읽지 못했다", error),
  );
}

/** since(YYYY-MM-DD)부터의 날마다 판 수. 이번 주 함께 목표를 셀 때 한 번 읽는다(많아야 14문서). */
export async function loadStudyDays(since: string): Promise<Record<string, number> | null> {
  const db = firebaseDb();
  if (!db) return null;
  try {
    const snap = await getDocs(query(collection(db, "studyDays"), where(documentId(), ">=", since), limit(16)));
    const out: Record<string, number> = {};
    snap.forEach((d) => {
      out[d.id] = Number(d.get("rounds")) || 0;
    });
    return out;
  } catch (error) {
    console.error("[study] 이번 주 함께 푼 판을 읽지 못했다", error);
    return null;
  }
}

/** 내가 그날들에 보탠 판(learners/{uid}의 n) — 본인만 읽는다. 많아야 7문서. */
export async function loadMyRounds(uid: string, days: string[]): Promise<number | null> {
  const db = firebaseDb();
  if (!db) return null;
  try {
    const snaps = await Promise.all(days.map((d) => getDoc(doc(db, "studyDays", d, "learners", uid))));
    return snaps.reduce((sum, snap) => sum + (Number(snap.get("n")) || 0), 0);
  } catch (error) {
    console.error("[study] 내가 보탠 판을 읽지 못했다", error);
    return null;
  }
}

// ── 같이 풀기 ──────────────────────────────────────────────────────

export interface Duo {
  ids: string[];
  picks: number[];
}

/** 같이 풀기 한 판을 연다. 보낸 사람의 uid는 적지 않는다. */
export async function createDuo(code: string, duo: Duo): Promise<boolean> {
  const db = firebaseDb();
  if (!db) return false;
  try {
    await setDoc(doc(db, "studyDuos", code), { ids: duo.ids, picks: duo.picks, at: serverTimestamp() });
    return true;
  } catch (error) {
    console.error("[study] 같이 풀기 한 판을 열지 못했다", error);
    return false;
  }
}

export async function loadDuo(code: string): Promise<Duo | null> {
  const db = firebaseDb();
  if (!db) return null;
  try {
    const snap = await getDoc(doc(db, "studyDuos", code));
    if (!snap.exists()) return null;
    const ids = snap.get("ids");
    const picks = snap.get("picks");
    return Array.isArray(ids) && Array.isArray(picks) ? { ids: ids.map(String), picks: picks.map(Number) } : null;
  } catch (error) {
    console.error("[study] 같이 풀기 한 판을 읽지 못했다", error);
    return null;
  }
}

/** 같이 푼 답을 남긴다(한 사람 한 번 — 이미 남겼으면 그대로 둔다). */
export async function joinDuo(uid: string, code: string, picks: number[]): Promise<boolean> {
  const db = firebaseDb();
  if (!db) return false;
  const ref = doc(db, "studyDuos", code, "mates", uid);
  try {
    return await runTransaction(db, async (tx) => {
      const mine = await tx.get(ref);
      if (mine.exists()) return true;
      tx.set(ref, { picks, at: serverTimestamp() });
      return true;
    });
  } catch (error) {
    console.error("[study] 같이 푼 답을 남기지 못했다", error);
    return false;
  }
}

/** 같이 푼 사람들의 답. 나(uid)는 따로 돌려준다. 많아야 50명. */
export async function loadMates(code: string, uid: string | null): Promise<{ mine: number[] | null; others: number[][] } | null> {
  const db = firebaseDb();
  if (!db) return null;
  try {
    const snap = await getDocs(query(collection(db, "studyDuos", code, "mates"), limit(50)));
    let mine: number[] | null = null;
    const others: number[][] = [];
    snap.forEach((d) => {
      const picks = d.get("picks");
      if (!Array.isArray(picks)) return;
      if (d.id === uid) mine = picks.map(Number);
      else others.push(picks.map(Number));
    });
    return { mine, others };
  } catch (error) {
    console.error("[study] 같이 푼 사람들의 답을 읽지 못했다", error);
    return null;
  }
}
