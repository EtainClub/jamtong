"use client";

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";

import { firebaseDb } from "./client";

/**
 * 공개 정원과 놀러 가기. 설계는 docs/garden-game.md §3.10.
 *
 * gardens/{공개id}          주인이 켠 정원의 모습. 누구나 읽는다.
 *   └ waters/{방문자 uid}   그 정원에 물을 준 날(한국 날짜 번호)과 방문자의 정원 이름.
 *
 * ★ 공개는 주인이 직접 켠다. 끄면 문서를 지운다 — 1촌이 있는 방은 지우지 않고 가린다(hidden).
 *   가린 문서에는 주인과 hidden만 남는다(규칙의 hiddenGarden()). 읽는 쪽은 가린 문서를 없는 문서처럼 다룬다.
 * ★ 담는 것은 화면에 그릴 것뿐이다 — 정원 이름, 텃밭(품종 id와 시각), 도감 수.
 *   잼·씨앗·쪽지는 담지 않는다. 자랑할 것이 아니라 엿볼 것이 된다.
 */

/** 텃밭 한 칸. s=품종 id, p=심은 때, r=익는 때. 빈 칸은 null. */
export interface PublicBed {
  s: string;
  p: number;
  r: number;
}

export interface PublicGarden {
  nick: string;
  beds: Array<PublicBed | null>;
  dex: number;
  golden: number;
  rainbow: number;
  /** 칭호 단계(0~3). 이름은 보는 쪽이 features/garden/rules.ts의 TITLES에서 읽는다. 옛 문서에는 없다. */
  titles?: Partial<Record<"dex" | "storm" | "plaza" | "read" | "lib" | "rare", number>>;
  /** 내 방(docs/garden-miniroom.md §4.4). 옛 문서에는 없다. 안의 id는 보는 쪽이 표로 거른다. */
  room?: PublicRoom;
  /**
   * 1촌(docs/garden-miniroom.md §5.5). 옛 문서에는 없다.
   * news=소식(종류 번호·품종 id·때, 글이 아니다), accept=1촌 신청 받기, showIlchon=내 1촌 보이기,
   * guestbook=방명록 받기, ilchonList=보이기를 켰을 때만 싣는 1촌의 공개 id와 이름.
   */
  news?: Array<{ k: number; s: string; m?: string; t: number }>;
  accept?: boolean;
  showIlchon?: boolean;
  guestbook?: "all" | "ilchon" | "off";
  ilchonList?: Array<{ g: string; n: string }>;
}

/**
 * 방에 놓인 것 하나. a=칸, p=아이소 방의 자리(room/isoPlace.ts의 packPos — 옛 화면은 a만 읽는다). 가구는 i(가구 id), 전시품은 k(종류)·s(품종 id)·m(변이)·n(쪽지 id).
 * 글은 싣지 않는다 — 액자의 글은 보는 화면이 품종표에서 읽는다.
 * 피아노는 pn=건반 음 여덟 개, ps=15초 연주(누른 시각과 음 번호만). 진열장은 sv=기념품, cv=잼 병·화분·책(room/rules.ts의 packCase).
 */
export type PublicPlaced = { a: string; p?: string; i: string; kb?: number; pn?: number[]; ps?: Array<{ t: number; n: number }>; bm?: string[]; bd?: number; sv?: string; cv?: string } | { a: string; p?: string; k: string; s: string; m?: string[]; n?: string };

/** 복도에 건 것 하나. g=복도 번호, h=자리(room/rules.ts의 HallItem.at). 나머지는 PublicPlaced와 같다. */
export type PublicHallItem = { g: number; h: number; i: string } | { g: number; h: number; k: string; s: string; m?: string[]; n?: string };

export interface PublicRoom {
  /**
   * 더 산 방(room/rules.ts의 ANNEX_PRICES) — 방마다 벽지·바닥재·놓인 것. 크기·기분·음악은 첫 방과 같다. 옛 문서에는 없다.
   * 복도는 hall에. 옛 화면은 둘 다 읽지 않고 첫 방만 그린다.
   */
  annex?: Array<{ wall: string; floor: string; placed: PublicPlaced[] }>;
  hall?: PublicHallItem[];
  /** 추가 키보드의 키 넷을 압축한 그림·소리·판 문자열. */
  keyboards?: Record<string, string>;
  size: number;
  wall: string;
  floor: string;
  mood: string;
  /** 방 음악 id. 보는 화면이 곡표에 있는 것만 튼다. 예전 문서에는 없다. */
  bgm?: string;
  /** 방 한마디. 사람이 쓴 글 — 보는 화면이 다시 거른다(room/rules.ts의 cleanMotto). */
  motto?: string;
  placed: PublicPlaced[];
  /**
   * 내 키보드의 키 넷(docs/garden-miniroom.md §4.5). 키보드가 방에 놓였을 때만. f=그림(144자), s=소리 id, v=녹음 판.
   * 보는 화면이 features/garden/room/keyboard.ts의 keysFromPublic으로 모양을 다시 본다.
   */
  keys?: Array<{ f: string; s: string; v?: number }>;
  /**
   * 꼬마(docs/garden-avatar.md §6.2). 판;칸;돌아다니기;피부;머리색;부위 id… 문자열 하나. 글이 들어갈 자리가 없다.
   * 보는 화면이 features/garden/avatar/rules.ts의 avatarFromPublic으로 다시 본다. 세우지 않았으면 없다.
   */
  avatar?: string;
  /** 사진첩 — 업적 품종 id(a:<slug>)를 쉼표로 이은 글자 하나(room/rules.ts의 packAlbum). 사진과 글은 보는 화면이 기념관 자료에서 읽는다. */
  album?: string;
}

export async function publishGarden(gid: string, uid: string, garden: PublicGarden): Promise<void> {
  const db = firebaseDb();
  if (!db) return;
  await setDoc(doc(db, "gardens", gid), { ownerUid: uid, ...garden, updatedAt: serverTimestamp() });
}

/**
 * 공개를 끈다. 1촌이 있으면 문서를 지우지 않고 가린다 — 다시 켜면 1촌이 그대로다(§5.5).
 * 가릴 때는 방·텃밭을 문서에서 걷어 낸다. 규칙은 누구나 읽는 문서의 칸을 숨기지 못한다.
 * 없는 문서는 그대로 둔다(규칙이 resource.data를 읽다 거절한다).
 */
export async function unpublishGarden(gid: string, uid: string): Promise<"hidden" | "deleted" | "none"> {
  const db = firebaseDb();
  if (!db) return "none";
  const ref = doc(db, "gardens", gid);
  if (!(await getDoc(ref)).exists()) return "none";
  const friends = await getDocs(query(collection(db, "gardens", gid, "ilchon"), limit(1)));
  if (friends.empty) {
    await deleteDoc(ref);
    return "deleted";
  }
  await setDoc(ref, { ownerUid: uid, hidden: true, updatedAt: serverTimestamp() });
  return "hidden";
}

/** 이 공개 id의 문서가 남의 것인가. 계정이 바뀐 기기가 옛 계정의 공개 id를 들고 있을 때(share.ts). */
export async function gardenOwnedByOther(gid: string, uid: string): Promise<boolean> {
  const db = firebaseDb();
  if (!db) return false;
  const snap = await getDoc(doc(db, "gardens", gid));
  return snap.exists() && snap.get("ownerUid") !== uid;
}

/** 가린 문서는 없는 문서와 같다. */
function isLive(d: Record<string, unknown> | undefined): d is Record<string, unknown> {
  return Boolean(d) && d!.hidden !== true;
}

/** 공개 정원을 읽는다. 없거나 공개를 끈 정원이면 null. mine은 내 정원인지. */
export async function loadPublicGarden(
  gid: string,
  uid: string | null,
): Promise<{ garden: PublicGarden; mine: boolean; wateredToday: boolean; ownerUid: string } | null> {
  const db = firebaseDb();
  if (!db) return null;
  const snap = await getDoc(doc(db, "gardens", gid));
  const d = snap.data();
  if (!isLive(d)) return null;
  const garden = toPublic(d);
  const mine = Boolean(uid && d.ownerUid === uid);
  let wateredToday = false;
  if (uid && !mine) {
    const w = await getDoc(doc(db, "gardens", gid, "waters", uid));
    wateredToday = w.exists() && w.get("day") === todayNumber();
  }
  // ownerUid는 이미 공개 문서에 있다(규칙이 주인을 보려고 둔다). 키보드 녹음의 경로(roomKeys/{uid}/…)를 찾는 데 쓴다.
  return { garden, mine, wateredToday, ownerUid: String(d.ownerUid ?? "") };
}

/**
 * 공개 정원 여럿을 읽는다 — 이웃 탭의 친구 정원 비교. 없거나 공개를 끈 정원은 null.
 * 물 표식은 읽지 않는다(비교에는 필요 없다).
 */
export async function loadPublicGardens(gids: string[]): Promise<Map<string, PublicGarden | null>> {
  const db = firebaseDb();
  const out = new Map<string, PublicGarden | null>();
  if (!db) return out;
  const snaps = await Promise.all(gids.map((gid) => getDoc(doc(db, "gardens", gid))));
  snaps.forEach((snap, i) => {
    const d = snap.data();
    out.set(gids[i], isLive(d) ? toPublic(d) : null);
  });
  return out;
}

/**
 * 마실 "아무 방이나"의 후보. 최근에 고쳐진 공개 문서 30개(가린 것 포함 — 가린 문서를 걸러 내는
 * where를 붙이면 복합 색인이 든다. updatedAt 하나로 줄 세우는 것은 자동 색인으로 된다).
 */
export async function loadRecentRooms(): Promise<Array<{ gid: string; hidden: boolean; ownerUid: string }>> {
  const db = firebaseDb();
  if (!db) return [];
  const snap = await getDocs(query(collection(db, "gardens"), orderBy("updatedAt", "desc"), limit(30)));
  return snap.docs.map((d) => ({ gid: d.id, hidden: d.get("hidden") === true, ownerUid: String(d.get("ownerUid") ?? "") }));
}

/**
 * 꽃밭 정원지기의 방. 명패에는 uid만 있어 공개 문서를 ownerUid로 하나 찾는다(등호 하나라 자동 색인).
 * 누를 때만 읽는다. 없거나 가렸으면 null.
 */
export async function findRoomOf(ownerUid: string): Promise<string | null> {
  const db = firebaseDb();
  if (!db) return null;
  const snap = await getDocs(query(collection(db, "gardens"), where("ownerUid", "==", ownerUid), limit(1)));
  const d = snap.docs[0];
  return d && d.get("hidden") !== true ? d.id : null;
}

/** 아무 값이나 담길 수 있는 문서다. 모양이 맞는 값만 받는다. */
function toPublic(d: Record<string, unknown>): PublicGarden {
  return {
    nick: typeof d.nick === "string" ? d.nick : "",
    beds: Array.isArray(d.beds) ? d.beds.map(toBed) : [],
    dex: Number(d.dex) || 0,
    golden: Number(d.golden) || 0,
    rainbow: Number(d.rainbow) || 0,
    titles: toTitles(d.titles),
    room: toRoom(d.room),
    news: Array.isArray(d.news) ? (d.news as PublicGarden["news"]) : undefined,
    accept: d.accept !== false,
    showIlchon: d.showIlchon === true,
    guestbook: d.guestbook === "ilchon" || d.guestbook === "off" ? d.guestbook : "all",
    ilchonList: d.showIlchon === true ? toIlchonList(d.ilchonList) : undefined,
  };
}

/** 모양만 본다. 공개 id 모양과 이름 길이가 맞는 것만. */
function toIlchonList(raw: unknown): PublicGarden["ilchonList"] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 50)
    .filter((x): x is { g: string; n: string } => Boolean(x) && typeof x.g === "string" && /^g[0-9a-z]{8,12}$/.test(x.g) && typeof x.n === "string")
    .map((x) => ({ g: x.g, n: x.n.slice(0, 12) }));
}

/**
 * 모양만 본다. 표에 있는 id인지, 값이 맞는지는 그리는 쪽(features/garden/room/rules.ts의 roomFromPublic)이 본다.
 * ★ 공개 문서에 새 키를 실으면 여기서도 옮겨야 한다. 빠뜨리면 주인 화면은 멀쩡한데 손님 화면에서만 사라진다
 *   (2026-11-15: 피아노 연주 pn·ps, 키보드 번호 kb·keyboards, 꼬마 avatar가 여기서 떨어져 손님에게 보이지 않았다).
 *   gardens.test.ts가 publicRoom → 이 함수 → roomFromPublic을 한 바퀴 돌려 본다.
 */
export function toRoom(raw: unknown): PublicRoom | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const r = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const placed = toPlacedList(r.placed);
  // 더 산 방과 복도(room/rules.ts의 ANNEX_PRICES·HALL_SLOTS). 셋째 방까지라 둘, 복도는 둘 × 여덟 자리.
  const annex = (Array.isArray(r.annex) ? r.annex : []).slice(0, 2).flatMap((a: unknown) => {
    if (!a || typeof a !== "object") return [];
    const x = a as Record<string, unknown>;
    return [{ wall: str(x.wall), floor: str(x.floor), placed: toPlacedList(x.placed) }];
  });
  const hall: PublicHallItem[] = (Array.isArray(r.hall) ? r.hall : []).slice(0, 16).flatMap((h: unknown) => {
    if (!h || typeof h !== "object") return [];
    const x = h as Record<string, unknown>;
    const body = toBody(x);
    return typeof x.g === "number" && typeof x.h === "number" && body ? [{ g: x.g, h: x.h, ...body } as PublicHallItem] : [];
  });
  const keys = Array.isArray(r.keys)
    ? r.keys.slice(0, 4).map((k) => {
        const x = (k && typeof k === "object" ? k : {}) as Record<string, unknown>;
        return { f: str(x.f), s: str(x.s), ...(typeof x.v === "number" ? { v: x.v } : {}) };
      })
    : undefined;
  const keyboards = r.keyboards && typeof r.keyboards === "object" && !Array.isArray(r.keyboards)
    ? Object.fromEntries(Object.entries(r.keyboards as Record<string, unknown>).filter((e): e is [string, string] => typeof e[1] === "string"))
    : undefined;
  return {
    size: Number(r.size) || 0, wall: str(r.wall), floor: str(r.floor), mood: str(r.mood), bgm: str(r.bgm), motto: str(r.motto), placed,
    ...(keys ? { keys } : {}),
    ...(keyboards && Object.keys(keyboards).length ? { keyboards } : {}),
    ...(typeof r.avatar === "string" ? { avatar: r.avatar } : {}),
    // 사진첩. 2026-11-21까지 여기서 떨어져 손님에게 사진첩이 보이지 않았다.
    ...(typeof r.album === "string" ? { album: r.album } : {}),
    ...(annex.length ? { annex, ...(hall.length ? { hall } : {}) } : {}),
  };
}

/** 놓인 것 목록 하나. a(칸)가 없는 것은 뺀다. */
function toPlacedList(raw: unknown): PublicPlaced[] {
  const placed: PublicPlaced[] = [];
  for (const item of Array.isArray(raw) ? raw : []) {
    if (!item || typeof item !== "object") continue;
    const p = item as Record<string, unknown>;
    if (typeof p.a !== "string") continue;
    // 아이소 방의 자리 — 모양은 보는 쪽(room/isoPlace.ts의 unpackPos)이 다시 본다.
    const pos = typeof p.p === "string" && p.p.length <= 12 ? { p: p.p } : {};
    const body = toBody(p);
    if (body) placed.push({ a: p.a, ...pos, ...body } as PublicPlaced);
  }
  return placed;
}

/** 물건 하나(자리 빼고) — 가구(i)나 전시품(k·s). 모양이 틀리면 null. */
function toBody(p: Record<string, unknown>): Record<string, unknown> | null {
  if (typeof p.i === "string") {
    return {
      i: p.i,
      ...(typeof p.kb === "number" ? { kb: p.kb } : {}),
      ...(Array.isArray(p.pn) ? { pn: p.pn.filter((n): n is number => typeof n === "number") } : {}),
      ...(Array.isArray(p.ps)
        ? {
            ps: p.ps
              .filter((e): e is { t: number; n: number } => Boolean(e) && typeof e === "object" && typeof (e as { t?: unknown }).t === "number" && typeof (e as { n?: unknown }).n === "number")
              .map(({ t, n }) => ({ t, n })),
          }
        : {}),
      // 특별한 책(room/library.ts) — 펼쳐 둔 문장 id와 들인 날.
      ...(Array.isArray(p.bm) ? { bm: p.bm.filter((x): x is string => typeof x === "string").slice(0, 3) } : {}),
      ...(typeof p.bd === "number" ? { bd: p.bd } : {}),
      // 기념품 진열장에 담긴 기념품(업적 품종 id를 쉼표로). 2026-11-21까지 여기서 떨어져 손님에게 진열장이 비어 보였다.
      ...(typeof p.sv === "string" ? { sv: p.sv } : {}),
      // 잼·화분·자서전 진열장 안(room/rules.ts의 packCase).
      ...(typeof p.cv === "string" ? { cv: p.cv } : {}),
    };
  }
  if (typeof p.k === "string" && typeof p.s === "string") {
    return {
      k: p.k,
      s: p.s,
      m: Array.isArray(p.m) ? p.m.filter((m): m is string => typeof m === "string") : undefined,
      n: typeof p.n === "string" ? p.n : undefined,
    };
  }
  return null;
}

function toTitles(raw: unknown): PublicGarden["titles"] {
  if (!raw || typeof raw !== "object") return {};
  const t = raw as Record<string, unknown>;
  const out: NonNullable<PublicGarden["titles"]> = {};
  for (const k of ["dex", "storm", "plaza", "read", "lib", "rare"] as const) {
    const v = t[k];
    if (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 3) out[k] = v;
  }
  return out;
}

/** 아무 값이나 담길 수 있는 문서다. 모양이 맞는 칸만 받는다. */
function toBed(raw: unknown): PublicBed | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  if (typeof b.s !== "string" || typeof b.p !== "number" || typeof b.r !== "number") return null;
  return { s: b.s, p: b.p, r: b.r };
}

function todayNumber(): number {
  return Math.floor((Date.now() + 9 * 3_600_000) / 86_400_000);
}

export type WaterResult = "ok" | "already" | "gone" | "error";

/**
 * 남의 정원에 물을 준다. 한 정원에 하루 한 번(규칙).
 * ilchon이면 1촌의 물(il: true)로 적는다 — 규칙이 정말 1촌인지 보고(gardens/{gid}/ilchon/{내 uid}),
 * 받는 쪽은 그 표시를 믿고 더 줄인다(rules.ts의 waterBeds, ilchon/rules.ts의 WATER_CUT_ILCHON).
 */
export async function waterGarden(gid: string, uid: string, nick: string, ilchon = false): Promise<WaterResult> {
  const db = firebaseDb();
  if (!db) return "error";
  const ref = doc(db, "gardens", gid, "waters", uid);
  try {
    return await runTransaction(db, async (tx): Promise<WaterResult> => {
      const [garden, mine] = await Promise.all([tx.get(doc(db, "gardens", gid)), tx.get(ref)]);
      if (!isLive(garden.data())) return "gone";
      if (mine.exists() && mine.get("day") === todayNumber()) return "already";
      tx.set(ref, { day: todayNumber(), at: serverTimestamp(), nick, ...(ilchon ? { il: true } : {}) });
      return "ok";
    });
  } catch (error) {
    console.error("[gardens] 물을 주지 못했다", error);
    return "error";
  }
}

export interface Visitor {
  uid: string;
  nick: string;
  /** 1촌이 준 물인가. 규칙이 1촌인지 보고 받아들인 표시다. */
  il: boolean;
}

/** 오늘 내 정원에 물을 준 사람들. 주인만 읽을 수 있다. */
export function watchWaters(gid: string, day: number, onChange: (visitors: Visitor[]) => void): () => void {
  const db = firebaseDb();
  if (!db) return () => {};
  return onSnapshot(
    query(collection(db, "gardens", gid, "waters"), where("day", "==", day)),
    (snap) => onChange(snap.docs.map((d) => ({ uid: d.id, nick: (d.get("nick") as string) || "이웃", il: d.get("il") === true }))),
    (error) => console.error("[gardens] 받은 물을 읽지 못했다", error),
  );
}
