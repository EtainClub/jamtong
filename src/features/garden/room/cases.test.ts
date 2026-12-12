/**
 * 잼·화분·자서전 진열장 — `pnpm garden:test`. 보관함의 그 종류가 진열장 안에 들고, 놓인 것은 들지 않으며,
 * 손님 화면(publicRoom → toRoom → roomFromPublic)에도 같은 것이 든다.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import { toRoom } from "@/lib/firebase/gardens";

import type { Species } from "../types";
import { FURNITURE_BY_ID } from "./catalog";
import { ISO } from "./iso";
import {
  addShown,
  bookInRoom,
  buyAnnex,
  caseContents,
  DISPLAY_CASES,
  firstOpenSpot,
  freshRoom,
  inPlacedCase,
  isDisplayCase,
  onSale,
  place,
  publicRoom,
  roomFromPublic,
  roomView,
  stow,
  withRoomView,
  type RoomData,
} from "./rules";

const BOOK = "book-autobiography";

const species = (id: string): Species => ({ id, tier: "sprout", title: id, href: "/x", notes: [], seed: 1, region: "words", links: [] });

/** 잼 병 둘(하나는 황금)·화분 하나·책 하나를 보관함에 두고, 세 진열장을 방에 놓은 방. */
function stocked(): RoomData {
  let r: RoomData = { ...freshRoom("cases"), owned: { "jar-case": 1, "pot-case": 1, "book-case": 1, [BOOK]: 1 } };
  for (const shown of [
    { id: "j:1", kind: "jar" as const, species: "economy", mut: [] },
    { id: "j:2", kind: "jar" as const, species: "welfare", mut: ["golden" as const] },
    { id: "p:1", kind: "pot" as const, species: "w:pot", mut: ["sparkle" as const] },
  ]) {
    const added = addShown(r, shown)!;
    r = added.room;
    // addShown은 빈자리에 바로 놓는다 — 보관함으로 돌린다.
    const i = r.placed.findIndex((p) => p.it === shown.id);
    if (i >= 0) r = stow(r, i);
  }
  for (const it of ["jar-case", "pot-case", "book-case"]) r = place(r, it, firstOpenSpot(r, it)!)!;
  return r;
}

test("진열장 셋: 잼으로 사고, 방에 놓을 수 있다", () => {
  for (const id of Object.keys(DISPLAY_CASES)) {
    const f = FURNITURE_BY_ID.get(id);
    assert.ok(f && f.kind === "floor" && f.price > 0 && !f.cur, id);
    assert.ok(onSale(f, Date.now()), `${id}는 잼으로 산다`);
    assert.ok(ISO[id], `${id}의 아이소 크기`);
    assert.ok(isDisplayCase(id));
  }
  assert.equal(isDisplayCase("souvenir-case"), false, "기념품 진열장은 따로다");
});

test("보관함의 그 종류만 진열장에 든다 — 방에 놓인 것은 들지 않는다", () => {
  let r = stocked();
  assert.deepEqual(caseContents(r, "jar-case").map((x) => [x.species, x.mut]), [["economy", []], ["welfare", ["golden"]]]);
  assert.deepEqual(caseContents(r, "pot-case").map((x) => x.id), ["p:1"]);
  assert.deepEqual(caseContents(r, "book-case").map((x) => x.id), [BOOK]);
  assert.ok(inPlacedCase(r, "j:1") && bookInRoom(r, BOOK));
  // 잼 병 하나를 방에 꺼내 놓으면 진열장에서 빠진다.
  r = place(r, "j:1", firstOpenSpot(r, "j:1")!)!;
  assert.deepEqual(caseContents(r, "jar-case").map((x) => x.id), ["j:2"]);
  assert.equal(inPlacedCase(r, "j:1"), false);
  // 진열장을 보관함에 넣으면 책은 더는 방에 없다(책 씨앗).
  const noCase = stow(r, r.placed.findIndex((p) => p.it === "book-case"));
  assert.equal(bookInRoom(noCase, BOOK), false);
});

test("다른 방에 놓인 것은 진열장에 들지 않고, 다른 방의 진열장도 집 전체의 보관함을 담는다", () => {
  let r = buyAnnex(stocked(), 100_000)!.room;
  const view = roomView(r, 1);
  r = withRoomView(r, 1, place(view, "j:2", firstOpenSpot(view, "j:2")!)!);
  assert.deepEqual(caseContents(r, "jar-case").map((x) => x.id), ["j:1"]);
  assert.deepEqual(caseContents(roomView(r, 1), "jar-case").map((x) => x.id), ["j:1"], "떼어 본 방에서도 같다");
});

test("공개 문서 한 바퀴 — 손님의 진열장에도 같은 것이 들고, 표에 없는 것은 뺀다", () => {
  const owner = stocked();
  const pub = publicRoom(owner);
  const cv = (id: string) => pub.placed.find((p) => "i" in p && p.i === id) as { cv?: string } | undefined;
  assert.equal(cv("jar-case")?.cv, "economy,welfare~golden");
  assert.equal(cv("pot-case")?.cv, "w:pot~sparkle");
  assert.equal(cv("book-case")?.cv, BOOK);
  const byId = new Map([["w:pot", species("w:pot")]]);
  const visitor = roomFromPublic(toRoom(JSON.parse(JSON.stringify(pub)))!, byId);
  assert.deepEqual(caseContents(visitor, "jar-case").map((x) => [x.species, x.mut]), [["economy", []], ["welfare", ["golden"]]]);
  assert.deepEqual(caseContents(visitor, "pot-case").map((x) => [x.species, x.mut]), [["w:pot", ["sparkle"]]]);
  assert.deepEqual(caseContents(visitor, "book-case").map((x) => x.id), [BOOK]);
  // 손으로 만든 문서 — 모르는 분야·품종·책은 꺼내지 않는다.
  const forged = { ...pub, placed: pub.placed.map((p) => ("i" in p && p.i === "jar-case" ? { ...p, cv: "nope,economy~bogus" } : "i" in p && p.i === "pot-case" ? { ...p, cv: "w:gone" } : "i" in p && p.i === "book-case" ? { ...p, cv: "book-nope,chair" } : p)) };
  const bad = roomFromPublic(forged, byId);
  assert.deepEqual(caseContents(bad, "jar-case").map((x) => [x.species, x.mut]), [["economy", []]]);
  assert.deepEqual(caseContents(bad, "pot-case"), []);
  assert.deepEqual(caseContents(bad, "book-case"), []);
  assert.equal(bad.owned.chair, undefined);
});

test("빈 진열장은 공개 문서에 cv를 싣지 않는다", () => {
  let r: RoomData = { ...freshRoom("empty"), owned: { "jar-case": 1 } };
  r = place(r, "jar-case", firstOpenSpot(r, "jar-case")!)!;
  assert.equal("cv" in (publicRoom(r).placed[0] as object), false);
});
