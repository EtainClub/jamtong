"use client";

import { useEffect, useId, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";

import type { Species } from "../types";
import { josa } from "../rules";
import { FURNITURE_BY_ID } from "./catalog";
import { isoGeom } from "./IsoRoom";
import { itemName } from "./RoomArt";
import { ART_H, CELL, ItemArt, ROOM_COLORS as C, weatherAt } from "./RoomSvg";
import { HALL_SLOTS, hallAt, keyboardKeys, type HallItem, type RoomData } from "./rules";

/**
 * 복도 — 방과 방 사이의 둥근 갤러리(방 늘리기). CSS 3D로 짓고, 옆으로 밀거나 스크롤해서 벽을 따라 걷는다.
 *
 * ★ 둥근 방의 벽(반지름 R) 안쪽, 벽 가까이에 서서 벽을 따라 앞을 본다. 벽이 오목해서 왼쪽 앞의 그림은 크게 기울고,
 *   멀어질수록 작게 마주 보인다. 걷기 = 세계를 둥근 방 한가운데로 돌리기 — 한 프레임에 세계 상자 하나의 transform만 바꾼다.
 *   처음에는 굽은 복도(양쪽 벽)로 지었는데, 안쪽 벽이 볼록해서 그 벽의 그림이 옆으로 눕다시피 보였다(2026-12-12).
 * ★ 벽 위의 차례(벽 각도, 도): 들어온 문(0°) · 그림 여덟(20°–160°) · 다음 방 문(180°). 나머지 벽은 비어 있다.
 * ★ 길이는 모두 cqw(복도 그림 너비의 1/100) — 화면 폭이 달라도 같은 그림이다. 원근도 cqw.
 * ★ 걸음은 목표(target)로 미끄러진다 — 끌기·스크롤·화살표 키가 목표를 옮기고, 손을 떼면 던진 속도만큼 더 간다.
 *   끝에서 더 밀거나 문을 누르면 옆 방으로 간다(onLeave). 움직임 줄이기 설정이면 미끄러지지 않고 바로 간다.
 * ★ 카메라 뒤로 넘어간 판은 감춘다 — 원근의 뒤쪽에 놓인 판은 브라우저마다 다르게 그린다.
 * ★ 그림은 정면 그림(ItemArt)을 액자 안에 그대로 넣는다. 기울임은 CSS 3D가 한다.
 */

/** 원근(카메라와 화면 사이). */
const P = 70;
/** 둥근 방의 반지름. 카메라는 한가운데에서 CAM만큼, 벽을 따라 보는 방향보다 GAZE만큼 안쪽을 본다. */
const R = 100;
const CAM = 78;
const GAZE = 0.45;
/** 카메라에서 본 둥근 방 한가운데 — 오른쪽(CX)과 앞(CF). */
const CX = CAM * Math.cos(GAZE);
const CF = CAM * Math.sin(GAZE);
/** 천장·바닥의 높이(눈높이 0, 아래가 +). */
const CEIL = -40;
const FLOOR = 28;
/** 그림의 크기와 가운데 높이. */
const FW = 22;
const FH = 28;
const FY = -5;
/** 벽 위의 자리(도) — 들어온 문, 그림 여덟, 다음 방 문. */
const DOOR_IN = 0;
const SLOT_DEG = Array.from({ length: HALL_SLOTS }, (_, at) => 20 * (at + 1));
const DOOR_OUT = 180;
/** 걸음(도) — 벽 각도 a는 화면에서 walk − a에 보인다. 화면 한가운데가 약 126°. */
const WALK_MIN = 192;
const WALK_MAX = 306;
/** 벽 조각의 폭(도)과 지을 범위. */
const PIECE = 6;
const WALL_FROM = -24;
const WALL_TO = 264;
/** 끝에서 이만큼(도) 더 밀면 옆 방으로 간다. */
const LEAVE_PUSH = 36;

const RAD = Math.PI / 180;

/** 자리 이름(화면 읽기·꾸미기). */
export function hallSlotName(at: number): string {
  return `${at + 1}번 자리`;
}

const u = (n: number) => `${n.toFixed(3)}cqw`;

/** 둥근 방 한가운데에서 r만큼, 벽 각도 a에 판을 세운다. face는 판이 보는 쪽. 판의 가운데가 그 점이다. */
function placeAt(a: number, r: number, y: number, face: string): string {
  return `translate3d(${u(CX)}, ${u(y)}, ${u(P - CF)}) rotateY(${(-a).toFixed(3)}deg) translate3d(${u(r)}, 0, 0) ${face} translate(-50%, -50%)`;
}

/** 세계를 돌린다 — 걸음 walk(도). bob은 걸음의 끄덕임. */
function worldAt(walk: number, bob: number): string {
  return `translate3d(${u(CX)}, ${u(bob)}, ${u(P - CF)}) rotateY(${walk.toFixed(3)}deg) translate3d(${u(-CX)}, 0, ${u(CF - P)})`;
}

/** 벽 각도 a의 점이 카메라 앞으로 얼마나 떨어져 있나 — 음수면 카메라 뒤. */
function ahead(a: number, walk: number): number {
  return CF + R * Math.sin((walk - a) * RAD);
}

interface Piece {
  key: string;
  /** 벽 위의 각도(도). 바닥·천장은 null(늘 보인다). */
  a: number | null;
  className: string;
  style: CSSProperties;
  body?: ReactNode;
}

const FACE_IN = "rotateY(-90deg)";

/** 벽·바닥·천장. 벽은 PIECE도씩 자르고, 바닥·천장은 둥근 판 하나. */
function shellPieces(): Piece[] {
  const out: Piece[] = [];
  const width = 2 * R * Math.sin((PIECE / 2) * RAD) + 0.6;
  for (let a = WALL_FROM; a < WALL_TO; a += PIECE) {
    out.push({ key: `w${a}`, a: a + PIECE / 2, className: "garden-hall-piece garden-hall-wall", style: { width: u(width), height: u(FLOOR - CEIL), transform: placeAt(a + PIECE / 2, R, (FLOOR + CEIL) / 2, FACE_IN) } });
  }
  const disk = (y: number) => `translate3d(${u(CX)}, ${u(y)}, ${u(P - CF)}) rotateX(90deg) translate(-50%, -50%)`;
  out.push(
    { key: "floor", a: null, className: "garden-hall-piece garden-hall-floor", style: { width: u(2 * R), height: u(2 * R), transform: disk(FLOOR) } },
    { key: "ceiling", a: null, className: "garden-hall-piece garden-hall-ceiling", style: { width: u(2 * R), height: u(2 * R), transform: disk(CEIL) } },
  );
  return out;
}

const SHELL = shellPieces();

/** 정면 그림의 칸 수(가구표 size). 전시품은 1. */
const cellsOf = (it: string) => FURNITURE_BY_ID.get(it)?.size ?? 1;

/** 방 그림과 같은 가로세로 비 — 방과 복도를 오가도 높이가 출렁이지 않는다. */
function hallAspect(size: number): string {
  const { W, H } = isoGeom(size);
  return `${W} / ${H}`;
}

function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** 방 장부의 놓인 것 모양으로 — 방 물건 시트(RoomItemSheet)가 복도에 건 것도 그대로 연다. */
export function hallPlaced(h: HallItem) {
  return { it: h.it, pos: { wall: "R" as const, a: 0, z: 0 } };
}

const clampWalk = (w: number) => Math.max(WALK_MIN, Math.min(WALK_MAX, w));

/** 이 자리를 보기 좋은 걸음 — 그림이 화면 가운데보다 조금 왼쪽에. */
function viewWalk(at: number): number {
  return clampWalk(SLOT_DEG[at] + 132);
}

/**
 * 복도 화면 — 걸어 다니는 3D 갤러리와 누름 단추(그림이 곧 단추다).
 * 보기에서는 건 것만 눌리고, 꾸미기(onSlot)에서는 여덟 자리가 모두 눌린다. 고른 자리(selected)가 바뀌면 그 앞으로 걸어간다.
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
  enter = "start",
  onLeave,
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
  /** 어느 문으로 들어왔나 — start면 들어온 문에서, end면 다음 방 문 앞에서 걷기 시작한다. */
  enter?: "start" | "end";
  /** 끝에서 더 밀었거나 문을 눌렀다 — 1이면 다음 방, -1이면 앞 방. */
  onLeave?: (dir: 1 | -1) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const editing = Boolean(onSlot);
  const weather = weatherAt(now);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const pieces = useRef<Array<HTMLElement | null>>([]);
  const angles = useRef<Array<number | null>>([]);
  const leave = useRef(onLeave);
  useEffect(() => {
    leave.current = onLeave;
  });
  /** 걸음 — 지금(at), 목표(target), 끝에서 더 민 만큼(push). 문으로 들어서며 시작한다. */
  const walk = useRef({
    at: enter === "end" ? WALK_MAX + 24 : WALK_MIN - 24,
    target: enter === "end" ? WALK_MAX - 6 : WALK_MIN + 6,
    push: 0,
    raf: 0,
    last: 0,
    shown: [] as boolean[],
  });

  const hung = (room.hall ?? []).filter((h) => h.g === g);

  /** 지금 걸음대로 세계를 돌리고, 카메라 뒤로 넘어간 판을 감춘다(바뀐 것만 만진다). */
  const paint = (bob: number) => {
    const w = walk.current;
    if (world.current) world.current.style.transform = worldAt(w.at, bob);
    angles.current.forEach((a, i) => {
      const show = a === null || ahead(a, w.at) > 5;
      if (w.shown[i] === show) return;
      w.shown[i] = show;
      const el = pieces.current[i];
      if (el) el.style.visibility = show ? "visible" : "hidden";
    });
  };
  // 그리기 — 목표에 닿을 때까지만 돈다(멈춰 있으면 쉰다).
  const frame = useRef<(t: number) => void>(() => {});
  useEffect(() => {
    frame.current = (t: number) => {
      const w = walk.current;
      const dt = w.last ? Math.min(64, t - w.last) : 16;
      w.last = t;
      const before = w.at;
      w.at += (w.target - w.at) * (1 - Math.exp(-dt / 160));
      if (Math.abs(w.target - w.at) < 0.02) w.at = w.target;
      const speed = Math.abs(w.at - before) / dt;
      paint(Math.sin(w.at * 0.5) * Math.min(1, speed * 8) * 0.45);
      w.raf = w.at === w.target ? 0 : requestAnimationFrame(frame.current);
      if (!w.raf) w.last = 0;
    };
  });
  const kick = () => {
    const w = walk.current;
    if (reducedMotion()) w.at = w.target;
    if (!w.raf) w.raf = requestAnimationFrame((t) => frame.current(t));
  };
  const go = (to: number) => {
    walk.current.target = clampWalk(to);
    kick();
  };
  /** 걸음을 dv(도)만큼 — 끝에서 더 밀면 쌓였다가 옆 방으로 간다. */
  const step = (dv: number) => {
    const w = walk.current;
    const to = w.target + dv;
    if ((to > WALK_MAX && dv > 0) || (to < WALK_MIN && dv < 0)) {
      w.push += Math.abs(dv);
      if (w.push > LEAVE_PUSH && leave.current) {
        w.push = 0;
        leave.current(dv > 0 ? 1 : -1);
        return;
      }
    } else w.push = 0;
    go(to);
  };

  // 처음 — 문으로 걸어 들어온다.
  useEffect(() => {
    kick();
    const w = walk.current;
    return () => {
      cancelAnimationFrame(w.raf);
      // 개발 모드는 효과를 두 번 붙인다 — 번호를 비워야 다시 붙일 때 걸음이 돈다.
      w.raf = 0;
      w.last = 0;
    };
  }, []);

  // 고른 자리 앞으로 걸어간다(꾸미기의 자리 표).
  useEffect(() => {
    if (selected !== null && selected !== undefined) go(viewWalk(selected));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  // 스크롤로 걷는다 — 끝에 닿으면 놓아서 화면이 넘어가게(세로 스크롤만). 가로 스크롤은 늘 걷는다.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const d = (horizontal ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 16 : 1) * 0.06;
      const w = walk.current;
      if (!horizontal && ((d > 0 && w.target >= WALK_MAX) || (d < 0 && w.target <= WALK_MIN))) return;
      e.preventDefault();
      step(d);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 끌기 — 왼쪽으로 끌면 앞으로. 조금이라도 끌었으면 뒤따르는 누르기(그림 열기)는 버린다.
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean; v: number; t: number } | null>(null);
  const dragged = useRef(false);
  /** 화면 폭만큼 끌면 걷는 각(도). */
  const perPx = () => 80 / Math.max(1, stage.current?.clientWidth ?? 360);

  const frames: Piece[] = [];
  for (let at = 0; at < HALL_SLOTS; at++) {
    const h = hallAt(room, g, at);
    if (!h && !editing) continue;
    const a = SLOT_DEG[at];
    const active = h && onItem && (isItemActive ? isItemActive(h) : true);
    const name = h ? itemName(h.it, room, byId) : "";
    const w0 = h ? cellsOf(h.it) * CELL : CELL;
    const art = h ? (
      <svg viewBox={`0 0 ${w0} ${ART_H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true" className="garden-hall-art">
        <defs>
          <linearGradient id={`${uid}-rb${at}`} x1="0" x2="1">
            {[C.red, C.orange, C.yellow, C.green, C.skyD, C.purple].map((c, i) => <stop key={c} offset={i / 5} stopColor={c} />)}
          </linearGradient>
        </defs>
        <ItemArt it={h.it} shown={room.shown} keys={keyboardKeys(room)} byId={byId} w={w0} h={ART_H} weather={weather} rainbow={`url(#${uid}-rb${at})`} />
      </svg>
    ) : (
      <span aria-hidden="true" className="garden-hall-plus">+</span>
    );
    const canvasClass = `garden-hall-canvas${h ? "" : " is-empty"}${selected === at ? " is-picked" : ""}`;
    frames.push({
      key: `slot${at}`,
      a,
      className: "garden-hall-piece garden-hall-frame",
      style: { width: u(FW), height: u(FH), transform: placeAt(a, R - 0.6, FY, FACE_IN) },
      body: (
        <>
          {h && <span aria-hidden="true" className="garden-hall-glow" />}
          {h && <span aria-hidden="true" className="garden-hall-lamp" />}
          {editing ? (
            <button type="button" className={canvasClass} aria-pressed={selected === at} aria-label={`복도 ${hallSlotName(at)}${h ? ` · ${name}` : " · 비었어요"}`} onClick={() => onSlot!(at)}>
              {art}
            </button>
          ) : active ? (
            <button type="button" className={canvasClass} aria-label={`${name} · 복도 ${hallSlotName(at)} · 눌러서 자세히 보기`} onClick={() => onItem!(h!)}>
              {art}
            </button>
          ) : (
            <span className={canvasClass} role="img" aria-label={`${name} · 복도 ${hallSlotName(at)}`}>{art}</span>
          )}
          <span aria-hidden="true" className="garden-hall-label">{h ? name : hallSlotName(at)}</span>
        </>
      ),
    });
  }
  const door = (a: number, dir: 1 | -1, to: string): Piece => ({
    key: `door${dir}`,
    a,
    className: "garden-hall-piece garden-hall-doorway",
    style: { width: u(26), height: u(44), transform: placeAt(a, R - 0.4, FLOOR - 22, FACE_IN) },
    body: (
      <button type="button" className="garden-hall-door" tabIndex={onLeave ? 0 : -1} onClick={() => onLeave?.(dir)} aria-label={`${josa(to, "으로")} 들어가기`}>
        <span aria-hidden="true">{dir > 0 ? `${to} →` : `← ${to}`}</span>
      </button>
    ),
  });
  const all = [...SHELL, door(DOOR_IN, -1, `방 ${g + 1}`), ...frames, door(DOOR_OUT, 1, `방 ${g + 2}`)];
  const angleList = all.map((p) => p.a);
  // 그린 뒤 칠하기 전에 — 판 목록이 바뀌었을 수 있다(꾸미기에서 그림을 걸었다). 감춤을 처음부터 다시 맞춘다.
  useLayoutEffect(() => {
    angles.current = angleList;
    walk.current.shown = [];
    paint(0);
  });

  return (
    <div className="garden-room-scroll">
      <div className={`garden-room garden-hall ${editing ? "is-editing" : ""}`} style={{ aspectRatio: hallAspect(room.size) }}>
        <div
          ref={stage}
          className="garden-hall-stage"
          role="group"
          tabIndex={0}
          aria-label={`${label} — 옆으로 밀거나 스크롤하거나 화살표 키로 걸어요`}
          onKeyDown={(e) => {
            const d = { ArrowRight: 14, ArrowUp: 14, ArrowLeft: -14, ArrowDown: -14 }[e.key];
            if (d === undefined || e.target !== e.currentTarget) return;
            e.preventDefault();
            step(d);
          }}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            dragged.current = false;
            drag.current = { id: e.pointerId, x: e.clientX, from: walk.current.target, moved: false, v: 0, t: performance.now() };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || d.id !== e.pointerId) return;
            const dx = e.clientX - d.x;
            if (!d.moved) {
              if (Math.abs(dx) < 6) return;
              d.moved = true;
              dragged.current = true;
              // 잡아 두면 손가락이 그림 밖으로 나가도 따라간다. 이미 떼어진 포인터면 브라우저가 거절한다 — 잡지 않아도 걷기는 된다.
              if (e.currentTarget.hasPointerCapture(e.pointerId) === false) {
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch (error) {
                  console.warn("[hall] 포인터를 잡지 못했다", error);
                }
              }
              e.currentTarget.classList.add("is-dragging");
            }
            const t = performance.now();
            const dv = d.from - dx * perPx() - walk.current.target;
            d.v = dv / Math.max(1, t - d.t);
            d.t = t;
            step(dv);
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            e.currentTarget.classList.remove("is-dragging");
            if (d?.moved) go(walk.current.target + Math.max(-30, Math.min(30, d.v * 240)));
            // 끌기 뒤의 누르기는 바로 이어서 온다. 오지 않는 브라우저(긴 터치 끌기)도 있어 한 바퀴 뒤에 지운다 — 남아 있으면 다음 누르기를 삼킨다.
            window.setTimeout(() => { dragged.current = false; }, 0);
          }}
          onPointerCancel={(e) => {
            drag.current = null;
            e.currentTarget.classList.remove("is-dragging");
          }}
          onClickCapture={(e) => {
            if (!dragged.current) return;
            dragged.current = false;
            e.stopPropagation();
            e.preventDefault();
          }}
        >
          <div ref={world} className="garden-hall-world">
            {all.map((p, i) => (
              <div key={p.key} ref={(el) => { pieces.current[i] = el; }} className={p.className} style={p.style}>
                {p.body}
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="garden-hall-shade" />
        </div>
        {!editing && hung.length === 0 && emptyText && <p className="garden-hall-empty">{emptyText}</p>}
        <p aria-hidden="true" className="garden-hall-hint">
          옆으로 밀어 걸어요
          <br />
          {editing ? "자리를 눌러 골라요" : "그림을 누르면 자세히"}
        </p>
        {overlay}
      </div>
    </div>
  );
}
