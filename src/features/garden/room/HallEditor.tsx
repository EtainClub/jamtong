"use client";

import { useEffect, useRef, useState } from "react";

import { track } from "@/lib/analytics";

import { gardenFeedback } from "../feedback";
import { useGarden, type GardenData } from "../store";
import type { Species } from "../types";
import { FURNITURE } from "./catalog";
import { HallScene, hallSlotName } from "./HallArt";
import { FurnitureIcon, itemName, ShownIcon } from "./RoomArt";
import { HALL_SLOTS, hallAt, hang, hangable, stowedCount, unhang, type RoomData } from "./rules";

/**
 * 복도 꾸미기 — 여덟 자리에 벽걸이를 건다. 끌기 없이 누르기만: 자리를 고르고 보관함에서 고른다.
 * 자리를 고르지 않고 보관함을 누르면 첫 빈자리에 건다. 걸린 자리를 고르면 「넣기」로 보관함에 돌려보낸다.
 *
 * ★ 걸 수 있는 것은 방 벽에 거는 것과 같다(rules.ts의 hangable) — 액자·시계·창문, 박제·기념품·카르텔 카드.
 * ★ 꾸미는 동안은 화면 안의 초안만 바꾼다. 완료에서 저장한다(store.ts의 saveHall) — RoomEditor와 같다.
 */
export function HallEditor({
  data,
  g,
  byId,
  now,
  onDone,
  say,
}: {
  data: GardenData;
  g: number;
  byId: ReadonlyMap<string, Species>;
  now: number;
  onDone: () => void;
  say: (text: string) => void;
}) {
  const [draft, setDraft] = useState<RoomData>(data.room);
  const [hist, setHist] = useState<RoomData[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    top.current?.scrollIntoView({ block: "start" });
  }, []);

  const commit = (next: RoomData, select: number | null) => {
    setHist((h) => [...h.slice(-30), draft]);
    setDraft(next);
    setSel(select);
  };

  const picked = sel !== null ? hallAt(draft, g, sel) : undefined;
  const tray = [
    ...draft.shown.filter((s) => hangable(s.id, draft.shown) && stowedCount(draft, s.id) > 0).map((s) => s.id),
    ...FURNITURE.filter((f) => hangable(f.id, draft.shown) && stowedCount(draft, f.id) > 0).map((f) => f.id),
  ];

  const choose = (it: string) => {
    gardenFeedback("tap");
    const at = sel ?? Array.from({ length: HALL_SLOTS }, (_, i) => i).find((i) => !hallAt(draft, g, i));
    if (at === undefined) return say("복도에 빈자리가 없어요. 걸린 것을 눌러 보관함에 넣어 보세요");
    const next = hang(draft, g, at, it);
    if (!next) return say("이 물건은 복도에 걸 수 없어요");
    commit(next, at);
  };

  const finish = () => {
    if (!useGarden.getState().saveHall(draft.hall ?? [])) {
      say("복도를 저장하지 못했어요. 다시 해 보세요");
      return;
    }
    track("room_edit", { placed: (draft.hall ?? []).filter((h) => h.g === g).length });
    gardenFeedback("reward");
    say("🖼 복도를 꾸몄어요");
    onDone();
  };

  return (
    <div ref={top} className="garden-room-editor">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-bold text-[#2f9bd8]">✏️ 복도 꾸미는 중</p>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={hist.length === 0}
            onClick={() => {
              const prev = hist.at(-1);
              if (!prev) return;
              setHist(hist.slice(0, -1));
              setDraft(prev);
              setSel(null);
              gardenFeedback("tap");
            }}
            className="garden-diary-btn is-quiet disabled:opacity-40"
          >
            ↶ 되돌리기
          </button>
          <button type="button" onClick={onDone} className="garden-diary-btn is-quiet">취소</button>
          <button type="button" onClick={finish} className="garden-diary-btn">완료</button>
        </div>
      </div>
      <p className="mt-1 text-[12.5px] text-smoke" aria-live="polite">
        {sel === null
          ? "옆으로 밀어 걸으며 자리를 누르거나 아래 자리 표에서 골라요. 바로 보관함을 고르면 첫 빈자리에 걸려요."
          : picked
            ? `${hallSlotName(sel)} · ${itemName(picked.it, draft, byId)} — 다른 것을 고르면 바꿔 걸고, 넣기로 내려요.`
            : `${hallSlotName(sel)} · 비었어요 — 보관함에서 걸 것을 골라요.`}
      </p>

      <div className="mt-2">
        <HallScene room={draft} g={g} byId={byId} now={now} label="꾸미는 중인 복도" selected={sel} onSlot={(at) => { gardenFeedback("tap"); setSel(sel === at ? null : at); }} />
      </div>
      <div role="group" aria-label="복도 자리 고르기 — 고르면 그 앞으로 걸어가요" className="garden-chips mt-2">
        {Array.from({ length: HALL_SLOTS }, (_, at) => (
          <button key={at} type="button" className="garden-chip-btn" aria-pressed={sel === at} onClick={() => { gardenFeedback("tap"); setSel(sel === at ? null : at); }}>
            {hallAt(draft, g, at) ? "🖼" : "+"} {hallSlotName(at)}
          </button>
        ))}
      </div>
      {picked && sel !== null && (
        <div className="mt-2 flex gap-2">
          <button type="button" className="garden-diary-btn" onClick={() => { commit(unhang(draft, g, sel), sel); gardenFeedback("tap"); }}>
            넣기
          </button>
          <button type="button" className="garden-diary-btn is-quiet" onClick={() => setSel(null)}>고르기 끝</button>
        </div>
      )}

      <div aria-hidden="true" className="h-[46vh]" />

      <section aria-label="보관함" className="garden-inventory">
        <p className="text-[13px] font-bold">벽에 거는 것</p>
        {tray.length === 0 ? (
          <p className="mt-2 text-[12.5px] leading-relaxed text-smoke">
            보관함에 걸 것이 없어요. 상점 ‘가구’의 벽에 거는 것을 사거나, 도감의 쪽지를 ‘액자에 걸기’로 더해요. 방 벽에 걸린 것을 넣으면 여기로 와요.
          </p>
        ) : (
          <ul className="garden-inventory-grid mt-3">
            {tray.map((it) => {
              const shown = draft.shown.find((s) => s.id === it);
              return (
                <li key={it}>
                  <button type="button" onClick={() => choose(it)} className="garden-inventory-item">
                    {shown ? <ShownIcon shown={shown} byId={byId} size={48} /> : <FurnitureIcon id={it} size={44} />}
                    <span className="line-clamp-2">{itemName(it, draft, byId)}</span>
                    <span className="text-[11px] text-smoke">{shown ? "전시품" : `×${stowedCount(draft, it)}`}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
