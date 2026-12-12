"use client";

import { useRef, useState, type ReactNode } from "react";

import { gardenFeedback } from "../feedback";
import { josa } from "../rules";
import type { Species } from "../types";
import { HallScene, hallPlaced } from "./HallArt";
import { RoomScene } from "./RoomArt";
import { roomCount, roomView, type HallItem, type Placed, type RoomData } from "./rules";

/**
 * 집 — 방이 여럿이면(방 늘리기) 방 1 · 복도 · 방 2 · 복도 · 방 3을 왼쪽·오른쪽으로 걸어 다닌다.
 * 방이 하나뿐이면 지금 방 그림(RoomScene) 그대로다 — 화살표도 표시도 없다.
 *
 * ★ 더 갈 곳이 있다는 것을 세 가지로 알린다: 그림 양옆의 ‹ › 화살표(갈 곳의 이름과 함께), 위의 자리 표(지금 자리가 칠해진다),
 *   손가락으로 옆으로 밀기. 화살표만 두면 작은 화면에서 놓친다.
 * ★ 복도에서는 밀기가 걷기다(HallArt.tsx). 앞 방에서 오면 들어온 문에서, 뒤 방에서 돌아오면 막다른 벽 앞에서 걷기 시작하고,
 *   끝에서 더 밀거나 막다른 벽의 문을 누르면 옆 방으로 간다.
 * ★ 방 그림은 방 하나를 떼어 본 장부(rules.ts의 roomView)로 그린다 — 둘째 방부터는 꼬마가 없다.
 * ★ 지금 자리(at)는 부르는 쪽이 쥘 수 있다(내 방: 꾸미기가 그 방을 연다). 쥐지 않으면 여기서 쥔다(손님 방).
 */

export type Stop = { kind: "room"; k: number } | { kind: "hall"; g: number };

/** 걸어 다니는 차례 — 방 1, 복도 1, 방 2, 복도 2, 방 3. */
export function houseStops(room: Pick<RoomData, "annex">): Stop[] {
  const out: Stop[] = [{ kind: "room", k: 0 }];
  for (let g = 0; g < roomCount(room) - 1; g++) out.push({ kind: "hall", g }, { kind: "room", k: g + 1 });
  return out;
}

export function stopName(s: Stop, halls: number): string {
  return s.kind === "room" ? `방 ${s.k + 1}` : halls > 1 ? `복도 ${s.g + 1}` : "복도";
}

/** 밀기로 보는 거리(px). 세로로 더 움직였으면 화면 넘기기다. */
const SWIPE_PX = 56;

export function HouseScene({
  room,
  byId,
  now,
  label,
  at: atProp,
  onAt,
  onItem,
  isItemActive,
  avatarActions,
  onAvatarTap,
  hallEmpty,
}: {
  room: RoomData;
  byId: ReadonlyMap<string, Species>;
  now: number;
  /** 집 주인 이름이 든 그림 이름(「OO의 방」). 방·복도 이름이 뒤에 붙는다. */
  label: string;
  at?: number;
  onAt?: (at: number) => void;
  /** 방·복도의 물건을 눌렀다. 복도에 건 것은 방 장부의 모양으로 바꿔 넘긴다(hallPlaced). */
  onItem?: (p: Placed) => void;
  isItemActive?: (p: Placed) => boolean;
  avatarActions?: ReactNode;
  onAvatarTap?: () => void;
  /** 빈 복도의 한 줄. */
  hallEmpty?: string;
}) {
  const stops = houseStops(room);
  const [own, setOwn] = useState(0);
  const [dir, setDir] = useState<"left" | "right" | null>(null);
  const at = Math.min(Math.max(0, atProp ?? own), stops.length - 1);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const halls = stops.length > 1 ? (stops.length - 1) / 2 : 0;

  if (stops.length === 1) {
    return <RoomScene room={room} byId={byId} now={now} label={label} onItem={onItem ? (p) => onItem(p) : undefined} isItemActive={isItemActive} avatarActions={avatarActions} onAvatarTap={onAvatarTap} />;
  }

  const go = (next: number) => {
    if (next < 0 || next >= stops.length || next === at) return;
    gardenFeedback("tap");
    setDir(next > at ? "right" : "left");
    setOwn(next);
    onAt?.(next);
  };
  const stop = stops[at];
  const name = stopName(stop, halls);
  const arrows = (
    <>
      {at > 0 && (
        <button type="button" className="garden-house-arrow is-prev" onClick={() => go(at - 1)} aria-label={`${josa(stopName(stops[at - 1], halls), "으로")} 가기`}>
          <span aria-hidden="true">‹</span>
          <small>{stopName(stops[at - 1], halls)}</small>
        </button>
      )}
      {at < stops.length - 1 && (
        <button type="button" className="garden-house-arrow is-next" onClick={() => go(at + 1)} aria-label={`${josa(stopName(stops[at + 1], halls), "으로")} 가기`}>
          <span aria-hidden="true">›</span>
          <small>{stopName(stops[at + 1], halls)}</small>
        </button>
      )}
      {stop.kind === "hall" && (
        <p className="garden-hall-caption" aria-hidden="true">
          <span>지금 걷는 곳</span>
          <b>{name}</b>
          <span>방 {stop.g + 1} ↔ 방 {stop.g + 2}</span>
        </p>
      )}
    </>
  );

  return (
    <div className="garden-house">
      <div role="group" aria-label="방 옮겨 다니기" className="garden-house-nav">
        {stops.map((s, i) => (
          <button key={i} type="button" aria-current={i === at ? "true" : undefined} onClick={() => go(i)} className={`garden-house-stop ${s.kind === "hall" ? "is-hall" : ""}`}>
            {s.kind === "room" ? `🚪 ${stopName(s, halls)}` : "· 복도 ·"}
          </button>
        ))}
      </div>
      <div
        key={at}
        className={`garden-house-in ${dir ? `is-from-${dir}` : ""}`}
        // 방에서만 밀어 넘긴다 — 복도에서는 밀기가 걷기다(끝에서 더 밀면 옆 방으로, HallScene의 onLeave).
        onTouchStart={(e) => { touch.current = stop.kind === "room" ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
        onTouchEnd={(e) => {
          const t = touch.current;
          touch.current = null;
          if (!t) return;
          const dx = e.changedTouches[0].clientX - t.x;
          const dy = e.changedTouches[0].clientY - t.y;
          if (Math.abs(dx) >= SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.5) go(at + (dx < 0 ? 1 : -1));
        }}
      >
        {stop.kind === "room" ? (
          <RoomScene
            room={roomView(room, stop.k)}
            byId={byId}
            now={now}
            label={`${label} · ${name}`}
            onItem={onItem ? (p) => onItem(p) : undefined}
            isItemActive={isItemActive}
            avatarActions={stop.k === 0 ? avatarActions : undefined}
            onAvatarTap={onAvatarTap}
            overlay={arrows}
          />
        ) : (
          <HallScene
            room={room}
            g={stop.g}
            byId={byId}
            now={now}
            label={`${label} · ${name}`}
            onItem={onItem ? (h: HallItem) => onItem(hallPlaced(h)) : undefined}
            isItemActive={isItemActive ? (h: HallItem) => isItemActive(hallPlaced(h)) : undefined}
            overlay={arrows}
            emptyText={hallEmpty}
            enter={dir === "left" ? "end" : "start"}
            onLeave={(d) => go(at + d)}
          />
        )}
      </div>
    </div>
  );
}
