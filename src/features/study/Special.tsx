"use client";

import Link from "next/link";
import { useState } from "react";

import { track } from "@/lib/analytics";
import {
  DEC3_PATH,
  isSpecialDay,
  SPECIAL_DAY_JAM,
  specialDayUnits,
  specialEarned,
  specialRewards,
  specialUnitDone,
  specialUnitId,
  type SpecialPath,
} from "@/content/study/dec3";
import { FURNITURE_BY_ID } from "@/features/garden/room/catalog";

import { flushStudy } from "./flush";
import { markFromStudy } from "./fromStudy";
import { BOX_DAYS, kstDay, type Box } from "./rules";

/**
 * 스페셜 배움길 — 「12·3 국민주권의 날」(src/content/study/dec3.ts, docs/study-dec3.md).
 *   SpecialPathCard   배움길 맨 위와 교실 › 오늘: 다섯 단원과 단원마다 받을 정원 가구.
 *   SpecialRewardLink 판 끝: 이번 판으로 단원을 마쳤으면 정원에서 가구 받기.
 * ★ 가구는 정원이 잼공 기록으로 셈해서 준다(GardenApp). 링크는 정원 방으로 데려갈 뿐이다.
 */

/** 가구 이름 — 정원 품목표에서. 품목표에 아직 없으면 "12·3 한정 가구". */
function rewardName(id: string): string {
  return FURNITURE_BY_ID.get(id)?.label ?? "12·3 한정 가구";
}

const PATH_HREF = "/garden?special=dec3";

/** 12월 3일 한 줄 — 그날 단원을 마치면 가구를 한 개씩 더, 잼 123도. 이미 마친 단원도 다시 풀면 받는다. */
function DayNote({ className = "" }: { className?: string }) {
  return (
    <p className={`rounded-xl bg-[#fff4dc] px-3 py-2 text-[13px] leading-relaxed ${className}`}>
      🎉 <b>오늘은 12·3 국민주권의 날!</b> 오늘 단원을 마치면 그 단원 가구를 <b>한 개씩 더</b>, 단원마다 🍯 <b>{SPECIAL_DAY_JAM}</b>도 받아요.
      이미 마친 단원도 오늘 다시 풀면 받아요.
    </p>
  );
}

export function SpecialPathCard({
  boxes,
  onUnit,
  compact = false,
  path = DEC3_PATH,
}: {
  boxes: Record<string, Box>;
  onUnit: (unitId: string) => void;
  /** 교실의 작은 카드 — 다음 단원 하나만 크게. */
  compact?: boolean;
  path?: SpecialPath;
}) {
  const done = path.units.filter((u) => specialUnitDone(u, boxes)).length;
  const all = done === path.units.length;
  const next = path.units.find((u) => !specialUnitDone(u, boxes));
  const total = specialRewards(path).length;
  const got = specialEarned(path, boxes).length;
  const [today] = useState(() => kstDay(Date.now()));
  const day = isSpecialDay(today);

  if (compact) {
    // 다 마쳤으면 숨긴다 — 12월 3일에는 다시 풀어 기념 선물을 받을 수 있으니 남긴다.
    if (all && !day) return null;
    return (
      <button type="button" className="st-card st-special grid gap-2 text-left" onClick={() => onUnit(specialUnitId(next ?? path.units[0]))}>
        <span className="st-eyebrow">
          {path.icon} 스페셜 배움길 · {path.title}
        </span>
        <span className="text-[15px] font-bold leading-snug">
          {all ? "다섯 단원을 모두 마쳤어요 — 오늘 다시 풀면 기념 선물을 받아요" : done === 0 ? "시민과 국회가 비상계엄을 막아 낸 밤을 근거로 걸어 봐요" : `다음 단원 「${next?.title}」`}
        </span>
        {day && <DayNote />}
        <span className="st-progress" aria-label={`${path.units.length}단원 가운데 ${done}단원 마침`}>
          <i style={{ width: `${(done / path.units.length) * 100}%` }} />
        </span>
        <span className="st-small">
          {done}/{path.units.length}단원 · 🎁 정원 한정 가구 {got}/{total}
        </span>
      </button>
    );
  }

  return (
    <section className="st-card st-special grid gap-2.5" aria-label={`스페셜 배움길 ${path.title}`}>
      <p className="st-eyebrow">{path.icon} 스페셜 배움길</p>
      <p className="st-h">{path.title}</p>
      <p className="st-small">{path.intro}</p>
      {day && <DayNote />}
      <ol className="grid gap-1.5">
        {path.units.map((u, k) => {
          const ok = specialUnitDone(u, boxes);
          const started = u.items.some((q) => boxes[`${specialUnitId(u)}/${q.id}`]);
          return (
            <li key={u.slug}>
              <button type="button" className="flex w-full items-center gap-3 rounded-xl border border-[var(--s-line)] bg-[var(--s-paper)] px-3 py-2.5 text-left" onClick={() => onUnit(specialUnitId(u))}>
                <span className="text-[20px]" aria-hidden="true">
                  {ok ? "✅" : started ? "🌱" : "🕯️"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold leading-snug">
                    {k + 1}. {u.title}
                  </span>
                  <span className="st-small block">
                    {u.kicker} · {u.items.length}문제
                  </span>
                  <span className="st-small block">
                    🎁 {u.rewards.map(rewardName).join(", ")}
                    {ok ? " · 마침" : ""}
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="st-small">
        {all ? "다섯 단원을 모두 마쳤어요! " : `${done}/${path.units.length}단원 마침 · `}
        단원의 문제를 모두 풀면(틀려도 괜찮아요) 정원 방에 12·3 한정 가구가 들어와요({got}/{total}). 정원을 열면 받아요.
      </p>
      {got > 0 && (
        <Link
          className="st-link w-fit"
          href={PATH_HREF}
          onClick={() => {
            flushStudy();
            markFromStudy();
            track("study_perk", { kind: "special" });
          }}
        >
          🎁 정원 방에서 받은 가구 보기 →
        </Link>
      )}
    </section>
  );
}

/** 판 끝 — 이번 판으로 스페셜 단원을 마쳤으면 정원에서 그 가구를 받으러 가는 링크. */
export function SpecialRewardLink({ unitIds, boxes, path = DEC3_PATH }: { unitIds: string[]; boxes: Record<string, Box>; path?: SpecialPath }) {
  const [today] = useState(() => kstDay(Date.now()));
  const dayUnits = specialDayUnits(path, boxes, today, BOX_DAYS).filter((u) => unitIds.includes(specialUnitId(u)));
  const finished = path.units.filter((u) => unitIds.includes(specialUnitId(u)) && specialUnitDone(u, boxes));
  if (finished.length === 0) return null;
  const all = path.units.every((u) => specialUnitDone(u, boxes));
  const names = [...finished.flatMap((u) => u.rewards), ...(all ? path.finale : [])].map(rewardName);
  return (
    <Link
      className="st-card st-special grid gap-1 text-left"
      href={PATH_HREF}
      onClick={() => {
        flushStudy();
        markFromStudy();
        track("study_perk", { kind: "special" });
      }}
    >
      <span className="st-eyebrow">
        {path.icon} 스페셜 배움길 · {finished.map((u) => `「${u.title}」`).join(" ")} 마침
      </span>
      <span className="text-[14px] font-bold">🎁 정원에서 {names.join(", ")} 받기 →</span>
      {dayUnits.length > 0 && (
        <span className="st-small">
          🎉 오늘은 12·3 국민주권의 날 — 이 단원 가구를 한 개씩 더, 🍯 {SPECIAL_DAY_JAM * dayUnits.length}도 함께 받아요(단원마다 한 번).
        </span>
      )}
      {all && <span className="st-small">다섯 단원을 모두 마쳤어요. 12·3 한정 가구를 모두 모았어요!</span>}
      <span className="st-small">이미 받은 가구는 다시 들어오지 않아요.</span>
    </Link>
  );
}
