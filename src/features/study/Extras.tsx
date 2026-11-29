"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Say } from "./Jamtongi";
import { addDays, learned, unitStage, STAGE_ICON, type Box } from "./rules";
import type { StudyBank } from "./types";

/**
 * 「준비 중」이던 세 칸(2026-11-29) — 알림장·분야 지도·용어장.
 * 모두 은행에 이미 있는 것으로만 그린다(새 데이터를 지어내지 않는다).
 */

/** 분야 이름 — 업적·정책의 categories(src/content/schema.ts AchievementCategory). */
const FIELD_LABEL: Record<string, { label: string; icon: string }> = {
  welfare: { label: "민생·복지", icon: "🤲" },
  economy: { label: "재정·경제", icon: "📈" },
  region: { label: "지역·인프라", icon: "🏘️" },
  diplomacy: { label: "외교·안보", icon: "🌏" },
  institution: { label: "제도·행정", icon: "⚖️" },
  disaster: { label: "재난 대응", icon: "🚒" },
};

/** 알림장에 올리는 기간(일). */
const NOTICE_DAYS = 30;

/**
 * 교실 › 알림장 — 최근 위키에 새로 들어온 단원(정원 품종 장부의 들어온 날).
 * 내가 익힌 근거가 고쳐졌을 때의 알림은 아직 없다 — 근거 고침 기록을 따로 남기지 않기 때문이다.
 */
export function Notice({ bank, today, onUnit }: { bank: StudyBank; today: string; onUnit: (unitId: string) => void }) {
  const since = addDays(today, -NOTICE_DAYS);
  const fresh = bank.units
    .filter((u) => u.arrived && u.arrived >= since && u.arrived <= today && bank.items.some((i) => i.unit === u.id))
    .sort((a, b) => b.arrived!.localeCompare(a.arrived!));
  if (fresh.length === 0) {
    return <Say mood="smile">최근 {NOTICE_DAYS}일 동안 새로 들어온 단원이 없어요. 새 업적이나 정책이 위키에 들어오면 여기에 알려 드려요.</Say>;
  }
  return (
    <div className="grid gap-2">
      <Say mood="cheer">최근 {NOTICE_DAYS}일 동안 위키에 새로 들어온 단원이에요.</Say>
      {fresh.map((u) => (
        <button key={u.id} type="button" className="st-card flex items-center gap-3 text-left" onClick={() => onUnit(u.id)}>
          <span className="text-[22px]" aria-hidden="true">🆕</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[14px] font-bold leading-snug">{u.title}</span>
            <span className="st-small block">
              {Number(u.arrived!.slice(5, 7))}월 {Number(u.arrived!.slice(8))}일 · {u.kicker}
            </span>
          </span>
          <span aria-hidden="true">→</span>
        </button>
      ))}
    </div>
  );
}

/**
 * 배움길 › 분야 지도 — 분야마다 내가 손댄 단원이 꽃으로 핀다. 한 단원이 여러 분야에 들 수 있다(업적 categories와 같다).
 */
export function Fields({ bank, boxes, level, onUnit }: { bank: StudyBank; boxes: Record<string, Box>; level: number; onUnit: (unitId: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const byField = useMemo(() => {
    const m = new Map<string, typeof bank.units>();
    for (const u of bank.units) for (const c of u.categories ?? []) if (FIELD_LABEL[c]) m.set(c, [...(m.get(c) ?? []), u]);
    return m;
  }, [bank]);
  const stageOf = (unitId: string) => unitStage(bank.items.filter((i) => i.unit === unitId), boxes);
  const touched = (unitId: string) => bank.items.some((i) => i.unit === unitId && learned(boxes[i.id]));
  return (
    <div className="grid gap-2">
      <p className="st-small">분야마다 내가 익힌 단원이 꽃으로 피어요. 한 단원이 두 분야에 들기도 해요.{level < 2 ? " 정책 단원은 1단계부터 함께 보여요." : ""}</p>
      {Object.entries(FIELD_LABEL).map(([id, f]) => {
        const units = byField.get(id) ?? [];
        if (units.length === 0) return null;
        const done = units.filter((u) => touched(u.id)).length;
        return (
          <section key={id} className="st-card grid gap-2">
            <button type="button" className="flex items-center gap-3 text-left" aria-expanded={open === id} onClick={() => setOpen(open === id ? null : id)}>
              <span className="text-[24px]" aria-hidden="true">{f.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold">{f.label}</span>
                <span className="st-small block">
                  단원 {units.length}개 · 익힌 단원 {done}개
                </span>
              </span>
              <span aria-hidden="true">{open === id ? "▲" : "▼"}</span>
            </button>
            <span className="st-progress" aria-hidden="true">
              <i style={{ width: `${(done / Math.max(1, units.length)) * 100}%` }} />
            </span>
            {open === id && (
              <div className="grid gap-1.5 pt-1">
                {units.map((u) => (
                  <button key={u.id} type="button" className="flex items-center gap-2 text-left text-[13.5px]" onClick={() => onUnit(u.id)}>
                    <span aria-hidden="true">{touched(u.id) ? STAGE_ICON[stageOf(u.id)] : "🫘"}</span>
                    <span className="min-w-0 flex-1">{u.title}</span>
                    <span className="st-small">{u.course === "policy" ? "정책" : "업적"}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

/**
 * 근거노트 › 용어장 — 언행 원문에 나오는 말과 그 뜻(편집자가 단 말풀이). 뜻만 적고 평가하지 않는다.
 */
export function Terms({ bank }: { bank: StudyBank }) {
  const [q, setQ] = useState("");
  const terms = useMemo(() => [...(bank.terms ?? [])].sort((a, b) => a.term.localeCompare(b.term, "ko")), [bank]);
  if (terms.length === 0) return <Say mood="think">용어를 불러오는 중이에요.</Say>;
  const shown = q.trim() ? terms.filter((t) => `${t.term} ${t.explain}`.includes(q.trim())) : terms;
  return (
    <div className="grid gap-3">
      <input className="st-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="낱말 찾기 · 예) 기득권, 공복" aria-label="낱말 찾기" />
      <p className="st-small">언행 원문에 나오는 말 {terms.length}개의 뜻이에요. 뜻만 적었고 평가하지 않았어요.</p>
      <div className="grid gap-2">
        {shown.map((t) => (
          <div key={`${t.slug}-${t.term}`} className="st-card grid gap-1">
            <b className="text-[15px]">{t.term}</b>
            <p className="text-[13.5px] leading-relaxed">{t.explain}</p>
            <Link className="st-small underline" href={`/words/${t.slug}`}>
              「{t.title}」에서
            </Link>
          </div>
        ))}
        {shown.length === 0 && <p className="st-small">맞는 낱말이 없어요.</p>}
      </div>
    </div>
  );
}
