"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { completionTrend } from "./trend";

function label(key: string) {
  return key.slice(0, 4) + "년 " + Number(key.slice(5)) + "월";
}

export function CompletionChart({ months }: { months: ReturnType<typeof completionTrend> }) {
  const id = useId();
  const last = months.length - 1;
  const [index, setIndex] = useState(last);
  const selected = months[index];
  const max = Math.max(2, Math.ceil(months[last].cumulative / 2) * 2);
  const x = (i: number) => last ? (100 * i) / last : 100;
  const y = (n: number) => 100 - (100 * n) / max;
  const points = months.map((m, i) => x(i) + "," + y(m.cumulative)).join(" ");

  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-bold text-ink">월별 누적 완료</span>
        <span className="tabular text-smoke">{label(selected.key)} · 누적 {selected.cumulative}건</span>
      </div>
      <div className="relative mb-8 ml-7 mr-2 mt-5 h-28 text-[11px] text-smoke">
        {[max, max / 2, 0].map((tick) => (
          <div key={tick} className="absolute w-full border-t border-stone" style={{ top: y(tick) + "%" }}>
            <span className="tabular absolute right-full mr-2 -translate-y-1/2">{tick}</span>
          </div>
        ))}
        <svg aria-hidden="true" className="absolute size-full overflow-visible text-navy" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".16" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <polygon points={`0,100 ${points} 100,100`} fill={`url(#${id})`} />
          <polyline points={points} vectorEffect="non-scaling-stroke" stroke="currentColor" strokeWidth="2.5" fill="none" />
        </svg>
        {months.map((m, i) => (
          <span key={m.key} className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy"
            style={{ left: x(i) + "%", top: y(m.cumulative) + "%" }} />
        ))}
        <span className="absolute h-full border-l border-dashed border-navy/50" style={{ left: x(index) + "%" }} />
        <span className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-navy shadow"
          style={{ left: x(index) + "%", top: y(selected.cumulative) + "%" }} />
        <span className="absolute top-full mt-2">{label(months[0].key)}</span>
        {last > 0 && <span className="absolute right-0 top-full mt-2">{label(months[last].key)}</span>}
        <input type="range" min={0} max={last} value={index}
          aria-label="완료 조치를 볼 월 선택" aria-valuetext={label(selected.key) + " 누적 " + selected.cumulative + "건"}
          onChange={(event) => setIndex(event.currentTarget.valueAsNumber)}
          className="absolute -inset-x-2 h-full w-[calc(100%+1rem)] cursor-ew-resize appearance-none bg-transparent accent-transparent focus-visible:outline-2 focus-visible:outline-navy [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-moz-range-thumb]:opacity-0" />
      </div>
      <div className="rounded-xl bg-canvas px-3 py-2.5 text-xs">
        <div className="flex flex-wrap justify-between gap-1">
          <strong className="text-ink">{label(selected.key)} 완료 {selected.entries.length}건</strong>
          <span className="text-smoke">그래프에서 월 선택</span>
        </div>
        {selected.entries.map(entry => (
          <Link key={entry.slug + entry.id} href={`/cartel/${entry.slug}#action-${entry.id}`} className="mt-2 block leading-relaxed text-navy hover:underline">
            {entry.name} · {entry.title} →
          </Link>
        ))}
      </div>
    </div>
  );
}
