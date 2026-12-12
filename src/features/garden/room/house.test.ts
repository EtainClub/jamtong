/**
 * 방 늘리기 — `pnpm garden:test`. 더 산 방(annex)·복도(hall)의 장부, 방 하나를 떼어 꾸미기(roomView),
 * 집 전체로 세는 보관함, 공개 문서 한 바퀴(publicRoom → toRoom → roomFromPublic), firestore.rules의 상한을 본다.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { toRoom } from "@/lib/firebase/gardens";

import type { Species } from "../types";
import { KEYBOARD_ID } from "./keyboard";
import {
  allPlaced,
  ANNEX_PRICES,
  buyAnnex,
  firstOpenSpot,
  freshRoom,
  HALL_SLOTS,
  hallAt,
  hang,
  hangable,
  nextAnnexPrice,
  normalizeRoom,
  place,
  PUBLIC_HALL_MAX,
  PUBLIC_PLACED_MAX,
  publicRoom,
  roomCount,
  roomFromPublic,
  roomView,
  stowedCount,
  unhang,
  upgradeRoom,
  validRoom,
  withRoomView,
  type RoomData,
} from "./rules";

const owning = (owned: Record<string, number>, over: Partial<RoomData> = {}): RoomData => ({ ...freshRoom("house"), owned, ...over });

/** 방 k에 it를 첫 빈자리에 놓는다(꾸미기와 같은 길 — 떼어 보고, 놓고, 되돌린다). */
function putIn(room: RoomData, k: number, it: string): RoomData {
  const view = roomView(room, k);
  const pos = firstOpenSpot(view, it);
  const next = pos && place(view, it, pos);
  assert.ok(next, `방 ${k + 1}에 ${it}`);
  return withRoomView(room, k, next);
}

test("방 늘리기: 둘째 방 100,000잼, 셋째 방 1,000,000잼, 그 뒤로는 없다", () => {
  assert.deepEqual([...ANNEX_PRICES], [100_000, 1_000_000]);
  const room = freshRoom();
  assert.equal(nextAnnexPrice(room), 100_000);
  assert.equal(buyAnnex(room, 99_999), null);
  const one = buyAnnex(room, 150_000)!;
  assert.equal(one.jam, 50_000);
  assert.equal(roomCount(one.room), 2);
  assert.deepEqual(one.room.hall, []);
  assert.equal(nextAnnexPrice(one.room), 1_000_000);
  const two = buyAnnex(one.room, 1_000_000)!;
  assert.equal(two.jam, 0);
  assert.equal(roomCount(two.room), 3);
  assert.equal(nextAnnexPrice(two.room), null);
  assert.equal(buyAnnex(two.room, 10_000_000), null);
  assert.ok(validRoom(two.room));
});

test("방 하나를 떼어 꾸민다 — 다른 방에 놓인 것은 보관함에서 빠지고, 가진 수를 넘지 못한다", () => {
  let room = buyAnnex(owning({ chair: 2 }), 100_000)!.room;
  room = putIn(room, 0, "chair");
  room = putIn(room, 1, "chair");
  assert.equal(room.placed.length, 1);
  assert.equal(room.annex![0].placed.length, 1);
  assert.equal(stowedCount(room, "chair"), 0, "집 전체로 센다");
  assert.equal(stowedCount(roomView(room, 1), "chair"), 0, "떼어 본 방도 집 전체로 센다");
  assert.ok(validRoom(room));
  // 셋째 의자는 놓을 수 없다.
  const view = roomView(room, 1);
  assert.equal(place(view, "chair", firstOpenSpot(view, "chair")!), null);
  // 손으로 만든 초안이 가진 수를 넘으면 받지 않는다.
  const over = { ...room, annex: [{ ...room.annex![0], placed: [...room.annex![0].placed, { it: "chair", pos: { x: 6, y: 6, dir: 0 as const } }] }] };
  assert.equal(validRoom(over), false);
});

test("떼어 보기 → 되돌리기는 장부를 그대로 둔다. 둘째 방부터는 꼬마가 없고 첫 방의 꼬마는 남는다", () => {
  let room = buyAnnex(owning({ bed: 1, sofa: 1, "wp-stripe": 1 }), 100_000)!.room;
  room = putIn(room, 0, "bed");
  room = putIn(room, 1, "sofa");
  for (const k of [0, 1]) assert.deepEqual(withRoomView(room, k, roomView(room, k)), room, `방 ${k + 1}`);
  const view = roomView(room, 1);
  assert.equal(view.avatar, undefined);
  assert.ok(roomView(room, 0).avatar);
  // 벽지는 방마다.
  const back = withRoomView(room, 1, { ...view, wall: "wp-stripe" });
  assert.equal(back.annex![0].wall, "wp-stripe");
  assert.equal(back.wall, room.wall);
  assert.deepEqual(back.avatar, room.avatar);
  assert.equal("away" in back, false, "away는 저장하지 않는다");
  assert.ok(validRoom(back));
});

test("키보드·피아노 번호는 집 전체에서 하나씩이다", () => {
  let room = buyAnnex(owning({ [KEYBOARD_ID]: 2, piano: 2 }), 100_000)!.room;
  room = putIn(room, 0, KEYBOARD_ID);
  room = putIn(room, 1, KEYBOARD_ID);
  room = putIn(room, 0, "piano");
  room = putIn(room, 1, "piano");
  const kbs = allPlaced(room).filter((p) => p.it === KEYBOARD_ID).map((p) => p.kb);
  const pns = allPlaced(room).filter((p) => p.it === "piano").map((p) => p.kb);
  assert.deepEqual(kbs.sort(), [0, 1]);
  assert.deepEqual(pns.sort(), [0, 1]);
  assert.ok(room.keyboards?.[1], "둘째 키보드는 제 키를 갖는다");
  assert.ok(validRoom(room));
  // 겹치는 번호는 normalizeRoom이 바로잡는다.
  const clash = { ...room, annex: [{ ...room.annex![0], placed: room.annex![0].placed.map((p) => ({ ...p, kb: 0 })) }] };
  assert.equal(validRoom(clash), false);
  const fixed = normalizeRoom(JSON.parse(JSON.stringify(clash)));
  assert.ok(validRoom(fixed));
});

test("복도: 벽에 거는 것만, 한 자리에 하나, 바꿔 걸면 앞의 것은 보관함으로", () => {
  let room = buyAnnex(owning({ clock: 1, painting: 1, chair: 1 }), 100_000)!.room;
  assert.ok(hangable("clock", room.shown));
  assert.equal(hangable("chair", room.shown), false);
  assert.equal(hang(room, 0, 0, "chair"), null, "바닥 가구");
  assert.equal(hang(room, 1, 0, "clock"), null, "없는 복도");
  assert.equal(hang(room, 0, HALL_SLOTS, "clock"), null, "자리 밖");
  room = hang(room, 0, 2, "clock")!;
  assert.equal(stowedCount(room, "clock"), 0);
  assert.equal(hang(room, 0, 3, "clock"), null, "하나뿐인 시계");
  room = hang(room, 0, 2, "painting")!;
  assert.equal(hallAt(room, 0, 2)?.it, "painting");
  assert.equal(stowedCount(room, "clock"), 1, "바꿔 건 시계는 보관함에");
  assert.ok(validRoom(room));
  room = unhang(room, 0, 2);
  assert.equal(stowedCount(room, "painting"), 1);
  // 방에 건 것과 같은 수로 센다 — 복도에 건 시계는 방에 놓지 못한다.
  room = hang(room, 0, 0, "clock")!;
  const view = roomView(room, 0);
  assert.equal(firstOpenSpot(view, "clock") && place(view, "clock", firstOpenSpot(view, "clock")!), null);
  // 손으로 만든 장부는 받지 않는다.
  assert.equal(validRoom({ ...room, hall: [{ g: 0, at: 0, it: "clock" }, { g: 0, at: 0, it: "painting" }] }), false);
  assert.equal(validRoom({ ...room, hall: [{ g: 0, at: 0, it: "chair" }] }), false);
});

test("normalizeRoom: 방·복도를 되살리고 어긋난 것을 뺀다. 방이 하나면 annex·hall 칸이 없다(Firestore는 undefined를 받지 않는다)", () => {
  const plain = normalizeRoom(JSON.parse(JSON.stringify(freshRoom())));
  assert.equal("annex" in plain, false);
  assert.equal("hall" in plain, false);
  let room = buyAnnex(owning({ bed: 1, clock: 1 }), 100_000)!.room;
  room = putIn(room, 1, "bed");
  room = hang(room, 0, 4, "clock")!;
  const raw = JSON.parse(JSON.stringify({
    ...room,
    annex: [...room.annex!, { wall: "wp-cream", floor: "fl-wood", placed: [] }, { wall: "x", floor: "y", placed: [] }],
    hall: [...room.hall!, { g: 5, at: 0, it: "clock" }, { g: 0, at: 4, it: "clock" }, { g: 0, at: 1, it: "bed" }, { g: 0, at: 99, it: "clock" }],
  }));
  const back = normalizeRoom(raw);
  assert.equal(back.annex!.length, ANNEX_PRICES.length, "셋째 방까지");
  assert.deepEqual(back.annex![0], room.annex![0]);
  assert.deepEqual(back.hall, [{ g: 0, at: 4, it: "clock" }]);
});

test("방 넓히기는 모든 방을 함께 넓힌다 — 놓인 것은 그대로", () => {
  let room = buyAnnex(owning({ bed: 1 }), 100_000)!.room;
  room = putIn(room, 1, "bed");
  const wider = upgradeRoom(room, 1_500)!.room;
  assert.equal(wider.size, 1);
  assert.deepEqual(wider.annex, room.annex);
  assert.ok(validRoom(wider));
});

test("공개 문서 한 바퀴 — 손님 화면에도 둘째·셋째 방과 복도가 그대로 있다", () => {
  const byId = new Map<string, Species>();
  let room = buyAnnex(owning({ bed: 1, sofa: 1, clock: 1, painting: 1, [KEYBOARD_ID]: 2, "fl-tile": 1 }), 100_000)!.room;
  room = buyAnnex(room, 1_000_000)!.room;
  room = putIn(room, 0, KEYBOARD_ID);
  room = putIn(room, 1, "bed");
  room = putIn(room, 1, KEYBOARD_ID);
  room = putIn(room, 2, "sofa");
  room = withRoomView(room, 2, { ...roomView(room, 2), floor: "fl-tile" });
  room = hang(room, 0, 0, "clock")!;
  room = hang(room, 1, 7, "painting")!;
  const pub = publicRoom(room);
  assert.equal(pub.annex?.length, 2);
  assert.equal(pub.hall?.length, 2);
  const visitor = roomFromPublic(toRoom(JSON.parse(JSON.stringify(pub)))!, byId);
  assert.equal(roomCount(visitor), 3);
  assert.deepEqual(visitor.annex!.map((a) => a.placed.map((p) => p.it)), [["bed", KEYBOARD_ID], ["sofa"]]);
  assert.equal(visitor.annex![1].floor, "fl-tile");
  assert.deepEqual(visitor.hall, [{ g: 0, at: 0, it: "clock" }, { g: 1, at: 7, it: "painting" }]);
  assert.ok(visitor.keyboards?.[visitor.annex![0].placed[1].kb!], "둘째 방 키보드의 키");
  assert.ok(validRoom({ ...visitor, owned: { ...visitor.owned, "fl-tile": 1 } }));
  // 방이 하나뿐이면 옛 모양 그대로 — annex·hall 키가 없다.
  const single = publicRoom(owning({ bed: 1 }));
  assert.equal("annex" in single, false);
  assert.equal("hall" in single, false);
});

test("firestore.rules의 publicRoom()이 방 늘리기의 상한을 쓴다", () => {
  const rules = readFileSync("firestore.rules", "utf8");
  const fn = rules.slice(rules.indexOf("function publicRoom("), rules.indexOf("function publicKeyboards("));
  assert.match(fn, /'annex', 'hall'\]\)/);
  assert.match(fn, new RegExp(`r\\.annex\\.size\\(\\) <= ${ANNEX_PRICES.length}`));
  assert.match(fn, new RegExp(`r\\.hall\\.size\\(\\) <= ${PUBLIC_HALL_MAX}`));
  const annex = rules.slice(rules.indexOf("function publicAnnex("));
  assert.match(annex, new RegExp(`a\\.placed\\.size\\(\\) <= ${PUBLIC_PLACED_MAX}`));
  // 더 산 방 하나하나를 본다 — 방 수만큼 publicAnnex를 부른다.
  for (let i = 0; i < ANNEX_PRICES.length; i++) assert.match(fn, new RegExp(`publicAnnex\\(r\\.annex\\[${i}\\]\\)`));
});
