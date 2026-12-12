"use client";

import { useId, type ReactNode } from "react";

import type { Species } from "../types";
import { FURNITURE_BY_ID } from "./catalog";
import { isoGeom } from "./IsoRoom";
import { itemName } from "./RoomArt";
import { ART_H, CELL, ItemArt, ROOM_COLORS as C, weatherAt } from "./RoomSvg";
import { HALL_SLOTS, hallAt, keyboardKeys, type HallItem, type RoomData } from "./rules";

/**
 * 복도 — 방과 방 사이의 작은 갤러리(방 늘리기). 한 점 투시로 그린다: 왼쪽 벽·막다른 벽·오른쪽 벽에 거는 자리 여덟(HALL_SLOTS).
 *
 * ★ 크기는 같은 넓이의 방(isoGeom)과 같다 — 방과 복도를 오가도 그림 높이가 출렁이지 않는다.
 * ★ 자리 at: 0–2 왼쪽 벽(앞 → 안), 3–4 막다른 벽(왼 → 오), 5–7 오른쪽 벽(안 → 앞). 화면 왼쪽에서 오른쪽으로 읽힌다.
 * ★ 옆벽의 그림은 정면 그림(ItemArt)을 벽면에 기울여 붙인다(아핀 근사). 자세히 보려면 눌러서 시트를 연다.
 * ★ 색은 방 그림처럼 그림 안의 색이다(밤 갤러리 — 어두운 벽에 따뜻한 조명). 테마를 따르지 않는다.
 */

/** 막다른 벽의 깊이(q). 1이 화면 끝(가장 가까운 단면)이고, 작을수록 멀다. */
const BACK = 0.34;
/** 옆벽의 칸 — 가까운 것부터 [앞 q, 안 q]. */
const BAYS: ReadonlyArray<readonly [number, number]> = [[0.97, 0.75], [0.69, 0.53], [0.48, 0.39]];
/** 옆벽에 거는 높이(벽 높이에 대한 비율, 0 바닥 → 1 천장). */
const BAND = { top: 0.7, bottom: 0.34 } as const;

const HALL = {
  wall: "#41385a",
  wallFar: "#2c2640",
  wainscot: "#2b2538",
  trim: "#c99a5b",
  ceiling: "#221d30",
  floor: "#8a5a35",
  floorFar: "#4a301d",
  board: "#6e4529",
  runner: "#8f3a3f",
  runnerEdge: "#d9b46a",
  glow: "#ffd98a",
  lamp: "#1a1626",
  plaque: "#e9d9b8",
} as const;

type Pt = [number, number];

export interface HallGeom {
  W: number;
  H: number;
  cx: number;
  cy: number;
  /** 옆벽의 점 — q(깊이), h(높이 비율). */
  side: (wall: "L" | "R", q: number, h: number) => Pt;
  /** 막다른 벽 [왼, 위, 오, 아래]. */
  back: { x0: number; y0: number; x1: number; y1: number };
}

export function hallGeom(size: number): HallGeom {
  const { W, H } = isoGeom(size);
  const cx = W / 2;
  const cy = H * 0.46;
  const side = (wall: "L" | "R", q: number, h: number): Pt => [wall === "L" ? cx - cx * q : cx + cx * q, cy + ((1 - h) * H - cy) * q];
  const [x0, y0] = side("L", BACK, 1);
  const [x1, y1] = side("R", BACK, 0);
  return { W, H, cx, cy, side, back: { x0, y0, x1, y1 } };
}

/** 자리 at가 어느 벽의 몇째 칸인가. */
function slotPlace(at: number): { wall: "L" | "R"; bay: number } | { wall: "B"; i: 0 | 1 } {
  if (at <= 2) return { wall: "L", bay: at };
  if (at <= 4) return { wall: "B", i: (at - 3) as 0 | 1 };
  return { wall: "R", bay: 7 - at };
}

/** 정면 그림의 칸 수(가구표 size). 전시품은 1. */
const cellsOf = (it: string) => FURNITURE_BY_ID.get(it)?.size ?? 1;

/** 막다른 벽의 자리 상자(정면). */
function backBox(g: HallGeom, i: 0 | 1, it?: string): { x: number; y: number; w: number; h: number } {
  const { x0, y0, x1, y1 } = g.back;
  const bw = x1 - x0;
  const bh = y1 - y0;
  const h = bh * 0.46;
  const w = Math.min(bw * 0.42, (h * (it ? cellsOf(it) : 1) * CELL) / ART_H);
  const cx = x0 + bw * (i === 0 ? 0.27 : 0.73);
  return { x: cx - w / 2, y: y0 + bh * 0.24, w, h };
}

/** 자리의 네 꼭짓점(화면 위 왼쪽부터 시계 방향). 옆벽은 투시로 기운 사다리꼴. */
export function slotQuad(g: HallGeom, at: number, it?: string): Pt[] {
  const s = slotPlace(at);
  if (s.wall === "B") {
    const b = backBox(g, s.i, it);
    return [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]];
  }
  const [qn, qf] = BAYS[s.bay];
  const near = (h: number) => g.side(s.wall, qn, h);
  const far = (h: number) => g.side(s.wall, qf, h);
  return s.wall === "L"
    ? [near(BAND.top), far(BAND.top), far(BAND.bottom), near(BAND.bottom)]
    : [far(BAND.top), near(BAND.top), near(BAND.bottom), far(BAND.bottom)];
}

/** 자리의 화면 상자(누름 단추). */
export function slotBox(g: HallGeom, at: number, it?: string): { x: number; y: number; w: number; h: number } {
  const q = slotQuad(g, at, it);
  const xs = q.map((p) => p[0]);
  const ys = q.map((p) => p[1]);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

/** 정면 그림(w0 × ART_H)을 자리에 붙이는 행렬. 옆벽은 위 변을 따라 기울이고 높이는 앞·안의 가운데로 맞춘다. */
function artMatrix(g: HallGeom, at: number, it: string): string {
  const w0 = cellsOf(it) * CELL;
  const [tl, tr, br, bl] = slotQuad(g, at, it);
  const a = (tr[0] - tl[0]) / w0;
  const b = (tr[1] - tl[1]) / w0;
  const d = ((bl[1] - tl[1]) + (br[1] - tr[1])) / 2 / ART_H;
  const f = (n: number) => n.toFixed(3);
  return `matrix(${f(a)} ${f(b)} 0 ${f(d)} ${f(tl[0])} ${f(tl[1] + ((bl[1] - tl[1]) - d * ART_H) / 2)})`;
}

const pts = (list: Pt[]) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function HallSvg({
  room,
  g: hall,
  byId,
  now,
  label,
  selected,
  editing,
}: {
  room: RoomData;
  g: number;
  byId: ReadonlyMap<string, Species>;
  now: number;
  label: string;
  /** 꾸미기: 고른 자리. */
  selected?: number | null;
  /** 꾸미기: 빈자리를 점선으로. */
  editing?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const g = hallGeom(room.size);
  const { W, H, side, back } = g;
  const weather = weatherAt(now);
  const L = (q: number, h: number) => side("L", q, h);
  const R = (q: number, h: number) => side("R", q, h);

  // 바닥 판자 — 막다른 벽 아래 변에서 화면 아래 변으로 모이는 선.
  const boards: ReactNode[] = [];
  for (let i = 1; i < 10; i++) {
    const t = i / 10;
    boards.push(<line key={`b${i}`} x1={back.x0 + (back.x1 - back.x0) * t} y1={back.y1} x2={W * t} y2={H} />);
  }
  for (const q of [0.42, 0.52, 0.66, 0.86]) {
    const [x0, y] = L(q, 0);
    boards.push(<line key={`q${q}`} x1={x0} y1={y} x2={R(q, 0)[0]} y2={y} />);
  }
  // 가운데 깔개 — 폭은 복도의 0.42.
  const runner = (q: number): [Pt, Pt] => [lerp(L(q, 0), R(q, 0), 0.29), lerp(L(q, 0), R(q, 0), 0.71)];
  const [rn0, rn1] = runner(1);
  const [rf0, rf1] = runner(BACK);

  const lights: ReactNode[] = [];
  const items: ReactNode[] = [];
  const empties: ReactNode[] = [];
  for (let at = 0; at < HALL_SLOTS; at++) {
    const h = hallAt(room, hall, at);
    const q = slotQuad(g, at, h?.it);
    const top = lerp(q[0], q[1], 0.5);
    const width = Math.abs(q[1][0] - q[0][0]);
    const height = (q[3][1] - q[0][1] + q[2][1] - q[1][1]) / 2;
    if (h) {
      // 그림 위의 조명 — 벽에 번지는 빛과 천장의 작은 등.
      lights.push(
        <g key={`l${at}`}>
          <ellipse cx={top[0]} cy={top[1] + height * 0.15} rx={Math.max(width * 0.95, 8)} ry={height * 0.8} fill={`url(#${uid}-glow)`} />
          <rect x={top[0] - Math.max(width * 0.18, 2)} y={top[1] - height * 0.42} width={Math.max(width * 0.36, 4)} height={Math.max(height * 0.07, 2)} rx="1" fill={HALL.lamp} />
        </g>,
      );
      const bottom = lerp(q[3], q[2], 0.5);
      items.push(
        <g key={`i${at}`}>
          <g transform={artMatrix(g, at, h.it)}>
            <ItemArt it={h.it} shown={room.shown} keys={keyboardKeys(room)} byId={byId} w={cellsOf(h.it) * CELL} h={ART_H} weather={weather} rainbow={`url(#${uid}-rainbow)`} />
          </g>
          {/* 이름표 자리 — 글은 HTML(화면 읽기)에 있다. */}
          <rect x={bottom[0] - width * 0.2} y={bottom[1] + height * 0.08} width={width * 0.4} height={Math.max(height * 0.05, 1.5)} fill={HALL.plaque} opacity=".7" />
        </g>,
      );
    } else if (editing) {
      empties.push(
        <g key={`e${at}`}>
          <polygon points={pts(q)} fill="#ffffff10" stroke="#ffffffa0" strokeWidth="1.2" strokeDasharray="4 3" />
          <text x={(q[0][0] + q[2][0]) / 2} y={(q[0][1] + q[2][1]) / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffffc0">+</text>
        </g>,
      );
    }
  }
  const pick = selected !== null && selected !== undefined ? slotQuad(g, selected, hallAt(room, hall, selected)?.it) : null;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="garden-room-art">
      <defs>
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0" stopColor={HALL.glow} stopOpacity=".55" />
          <stop offset=".6" stopColor={HALL.glow} stopOpacity=".16" />
          <stop offset="1" stopColor={HALL.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wall-l`} x1="0" x2="1">
          <stop offset="0" stopColor={HALL.wall} />
          <stop offset="1" stopColor={HALL.wallFar} />
        </linearGradient>
        <linearGradient id={`${uid}-wall-r`} x1="1" x2="0">
          <stop offset="0" stopColor={HALL.wall} />
          <stop offset="1" stopColor={HALL.wallFar} />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={HALL.floor} />
          <stop offset="1" stopColor={HALL.floorFar} />
        </linearGradient>
        <linearGradient id={`${uid}-rainbow`} x1="0" x2="1">
          {[C.red, C.orange, C.yellow, C.green, C.skyD, C.purple].map((c, i) => <stop key={c} offset={i / 5} stopColor={c} />)}
        </linearGradient>
      </defs>
      <g stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round">
        <polygon points={pts([[0, 0], [W, 0], [back.x1, back.y0], [back.x0, back.y0]])} fill={HALL.ceiling} />
        <polygon points={pts([L(1, 0), L(1, 1), L(BACK, 1), L(BACK, 0)])} fill={`url(#${uid}-wall-l)`} />
        <polygon points={pts([R(1, 0), R(1, 1), R(BACK, 1), R(BACK, 0)])} fill={`url(#${uid}-wall-r)`} />
        <polygon points={pts([L(1, 0), R(1, 0), R(BACK, 0), L(BACK, 0)])} fill={`url(#${uid}-floor)`} />
        <rect x={back.x0} y={back.y0} width={back.x1 - back.x0} height={back.y1 - back.y0} fill={HALL.wallFar} />
        {/* 징두리 — 벽 아래 띠와 몰딩. */}
        <polygon points={pts([L(1, 0), L(1, 0.2), L(BACK, 0.2), L(BACK, 0)])} fill={HALL.wainscot} />
        <polygon points={pts([R(1, 0), R(1, 0.2), R(BACK, 0.2), R(BACK, 0)])} fill={HALL.wainscot} />
        <rect x={back.x0} y={back.y1 - (back.y1 - back.y0) * 0.2} width={back.x1 - back.x0} height={(back.y1 - back.y0) * 0.2} fill={HALL.wainscot} />
      </g>
      <g stroke={HALL.trim} strokeWidth="1.2" fill="none" opacity=".8">
        <polyline points={pts([L(1, 0.2), L(BACK, 0.2), R(BACK, 0.2), R(1, 0.2)])} />
        <polyline points={pts([L(1, 0.94), L(BACK, 0.94), R(BACK, 0.94), R(1, 0.94)])} />
      </g>
      <g stroke={HALL.board} strokeWidth="1" opacity=".7">{boards}</g>
      <polygon points={pts([rn0, rn1, rf1, rf0])} fill={HALL.runner} stroke={HALL.runnerEdge} strokeWidth="1.2" />
      {lights}
      {items}
      {empties}
      {pick && <polygon points={pts(pick)} fill={C.orange} fillOpacity=".18" stroke={C.orange} strokeWidth="2" strokeDasharray="5 3" pointerEvents="none" />}
    </svg>
  );
}

/** 방 장부의 놓인 것 모양으로 — 방 물건 시트(RoomItemSheet)가 복도에 건 것도 그대로 연다. */
export function hallPlaced(h: HallItem) {
  return { it: h.it, pos: { wall: "R" as const, a: 0, z: 0 } };
}

/**
 * 복도 화면 — 그림과 누름 단추. 보기에서는 건 것만 눌리고, 꾸미기(onSlot)에서는 여덟 자리가 모두 눌린다.
 * overlay는 그림 위에 겹치는 것(방을 오가는 화살표).
 */
export function HallScene({
  room,
  g,
  byId,
  now,
  label,
  onItem,
  isItemActive,
  selected,
  onSlot,
  overlay,
  emptyText,
}: {
  room: RoomData;
  g: number;
  byId: ReadonlyMap<string, Species>;
  now: number;
  label: string;
  onItem?: (h: HallItem) => void;
  isItemActive?: (h: HallItem) => boolean;
  selected?: number | null;
  onSlot?: (at: number) => void;
  overlay?: ReactNode;
  /** 아무것도 걸리지 않은 복도의 한 줄. */
  emptyText?: string;
}) {
  const geom = hallGeom(room.size);
  const { W, H } = geom;
  const editing = Boolean(onSlot);
  const pct = (b: { x: number; y: number; w: number; h: number }) => {
    const w = Math.max(b.w, 24);
    const h = Math.max(b.h, 28);
    return { left: `${((b.x - (w - b.w) / 2) / W) * 100}%`, top: `${((b.y - (h - b.h) / 2) / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` };
  };
  const hung = (room.hall ?? []).filter((h) => h.g === g);
  return (
    <div className="garden-room-scroll">
      <div className={`garden-room garden-hall ${editing ? "is-editing" : ""}`} style={{ aspectRatio: `${W} / ${H}` }}>
        <HallSvg room={room} g={g} byId={byId} now={now} label={label} selected={selected} editing={editing} />
        {editing
          ? Array.from({ length: HALL_SLOTS }, (_, at) => {
              const h = hallAt(room, g, at);
              return (
                <button
                  key={`slot-${at}`}
                  type="button"
                  onClick={() => onSlot!(at)}
                  aria-pressed={selected === at}
                  aria-label={`복도 자리 ${at + 1}${h ? ` · ${itemName(h.it, room, byId)}` : " · 비었어요"}`}
                  className={`garden-room-item ${selected === at ? "is-picked" : ""}`}
                  style={pct(slotBox(geom, at, h?.it))}
                />
              );
            })
          : onItem &&
            hung
              .filter((h) => (isItemActive ? isItemActive(h) : true))
              .map((h) => (
                <button
                  key={`hit-${h.at}-${h.it}`}
                  type="button"
                  onClick={() => onItem(h)}
                  aria-label={`${itemName(h.it, room, byId)} · 복도 ${h.at <= 2 ? "왼쪽 벽" : h.at <= 4 ? "막다른 벽" : "오른쪽 벽"} · 눌러서 자세히 보기`}
                  className="garden-room-item"
                  style={pct(slotBox(geom, h.at, h.it))}
                />
              ))}
        {!editing && hung.length === 0 && emptyText && <p className="garden-hall-empty">{emptyText}</p>}
        {overlay}
      </div>
    </div>
  );
}
