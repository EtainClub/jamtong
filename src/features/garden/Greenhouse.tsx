"use client";

import { DetectiveBadge } from "./DetectiveArt";
import { Investigation } from "./Investigation";
import css from "./detective.module.css";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";

import { gardenFeedback } from "./feedback";
import { NoteCard } from "./parts";
import { CASE_BOX_EVERY, CASE_JAM, rotationLabel, todaysCases } from "./rules";
import { useGarden, type GardenData } from "./store";
import { plantingPlan } from "./tending";
import type { Case, Species, PlazaLevel } from "./types";

/**
 * 탐정 온실 — SNS에서 도는 주장에 답하는 내용을 찾는 선택 구역. 설계는 docs/garden-game.md §4.
 *
 * ★ "도는 주장"은 늘 그 이름표를 달고 따옴표 안에 둔다. 소문만 덩그러니 보이지 않게,
 *   카드에는 답을 찾으라는 물음이 바로 붙는다.
 * ★ 사람이 소문을 참·거짓으로 가르지 않는다. 답은 콘텐츠가 정해 두었고, 고른 것은
 *   이 기기의 정원에만 남는다.
 * ★ 틀린 보기에는 "틀렸어요" 대신 "이건 「…」 이야기예요"라고 사실대로 말한다.
 */
/** 사건 목록은 온실을 처음 열 때 한 번 받는다(app/garden/cases.json). 탭을 오가도 다시 받지 않는다. */
let loading: Promise<Case[]> | null = null;
function loadCases(): Promise<Case[]> {
  loading ??= fetch("/garden/cases.json")
    .then((r) => (r.ok ? (r.json() as Promise<Case[]>) : Promise.reject(new Error(String(r.status)))))
    .catch((error) => {
      loading = null;
      throw error;
    });
  return loading;
}

export function Greenhouse({
  plaza, openBeds,
  data,
  catalog,
  now,
  say,
}: {
  plaza: PlazaLevel; openBeds: () => void;
  data: GardenData;
  catalog: Species[];
  now: number;
  say: (text: string) => void;
}) {
  const [cases, setCases] = useState<Case[] | null>(null);
  const [selected, setSelected] = useState("");
  const [search, setSearch] = useState("");
  const [archive, setArchive] = useState(false);
  const [onlyRetry, setOnlyRetry] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadCases().then(
      (list) => alive && setCases(list),
      (error) => {
        console.error("[garden] 온실 사건을 받지 못했다", error);
        if (alive) setFailed(true);
      },
    );
    return () => {
      alive = false;
    };
  }, []);

  if (!cases) {
    return (
      <p className="py-16 text-center text-[13px] text-smoke">
        {failed ? "온실 사건을 불러오지 못했어요. 잠시 뒤 다시 열어 보세요." : "온실 문을 여는 중…"}
      </p>
    );
  }

  const today = todaysCases(cases, data.cases, now);
  const solved = new Set(data.cases.solved);
  const doneToday = today.filter(c => solved.has(c.id)).length;
  const toBox = CASE_BOX_EVERY - (solved.size % CASE_BOX_EVERY);
  const current = today.find(c => c.id === selected) ?? today.find(c => !solved.has(c.id)) ?? today[0];
  const index = new Map(cases.map(c => [c.id, c]));
  const review = [...(onlyRetry ? data.cases.retried ?? [] : data.cases.solved)].reverse()
    .map(id => index.get(id)).filter((c): c is Case => !!c && (c.policyTitle + c.rumor).includes(search.trim()));
  const next = today.find(c => !solved.has(c.id));
  const species = catalog.find(s => s.id === current?.speciesId);
  const site = species && data.seeds[species.id] ? plantingPlan(data, [species])[0] : undefined;
  return (
    <section aria-labelledby="greenhouse-title">
      <div className={css.mast}>
        <h2 id="greenhouse-title">탐정 온실</h2>
        <span aria-label={`오늘 ${today.length}건 중 ${doneToday}건 해결`}>{doneToday}/{today.length} 해결</span>
        <button type="button" aria-pressed={archive} onClick={() => setArchive(!archive)}>
          {archive ? "← 오늘의 사건" : "수사 노트 · " + solved.size}
        </button>
      </div>
      {archive ? <>
        <input type="search" aria-label="수사 노트 검색" placeholder="정책 이름이나 도는 말 검색" value={search}
          onChange={e => setSearch(e.target.value)} className="w-full rounded-xl border border-stone bg-canvas p-3 text-base" />
        <label className="flex min-h-11 items-center gap-2 text-[13px]"><input type="checkbox" checked={onlyRetry} onChange={e => setOnlyRetry(e.target.checked)} />다시 골라 푼 사건만 보기</label>
        {!review.length && <p className="py-4 text-center text-sm">해당하는 사건이 없어요.</p>}
        {review.map(c => <details key={c.id} className="mb-2 rounded-2xl bg-[var(--g-panel)] p-3">
          <summary className="cursor-pointer text-sm font-bold">{c.policyTitle}</summary>
          <CaseCard c={c} solved catalog={catalog} say={say} />
        </details>)}
      </> : null}
      {!current ? archive ? null : <p className="py-4 text-center text-sm">지금 풀 사건이 없어요. 수사 노트에서 근거를 다시 볼 수 있어요.</p> : <div hidden={archive}>
        <div className={css.files}>
          {today.map((c,i) => <button type="button" key={c.id} aria-pressed={current.id === c.id}
            onClick={() => { setSelected(c.id); gardenFeedback("tap"); }}>
            {solved.has(c.id) ? "✓ 해결" : "사건"} 0{i+1}</button>)}
        </div>
        {today.map((c,i) => <div key={c.id} hidden={current.id !== c.id}>
          <CaseCard c={c} variant={i} solved={solved.has(c.id)} catalog={catalog} say={say}
            onSolved={() => setSelected(c.id)} />
        </div>)}
        <div className={css.rewards}>
          <span>🍯 {data.cases.missed.includes(current.id) || data.cases.retried?.includes(current.id) ? CASE_JAM.later : CASE_JAM.first} 잼{!data.cases.missed.includes(current.id) && !solved.has(current.id) && " · 첫 시도"}</span>
          {Array.from({length: CASE_BOX_EVERY}, (_,i) => <i key={i} data-on={i < CASE_BOX_EVERY - toBox}/>)}
          <span>🎁 {toBox}건 뒤</span>
        </div>
        {solved.has(current.id) && <div className="mt-3 space-y-2 text-[13px]">
          <div className="rounded-2xl bg-[var(--g-panel)] p-3">
            <p className="font-bold">🌱 {current.policyTitle} · 보유 {data.seeds[current.speciesId] ?? 0}개</p>
            {site && species ? <button type="button" className="mt-2 min-h-11 w-full rounded-xl bg-[#315741] px-3 font-bold text-white" onClick={() => {
              useGarden.getState().plant(site.i, species, plaza);
              track("garden_plant", {tier: species.tier, rot: site.rot});
              gardenFeedback("plant");
              say(`🌱 ${site.i+1}번 밭에 정책 씨앗을 심었어요!`);
            }}>{site.i+1}번 밭에 바로 심기 {rotationLabel(site.rot)}</button> :
            <button type="button" onClick={openBeds} className="min-h-10 font-semibold underline">내 텃밭 보기 →</button>}
          </div>
          {next ? <button type="button" onClick={() => setSelected(next.id)} className="min-h-11 w-full rounded-xl border border-stone font-bold">다음 미해결 사건 →</button> :
            <p className="text-center font-bold">🎉 오늘의 사건을 모두 해결했어요!</p>}
        </div>}
      </div>}
    </section>
  );
}

function CaseCard({
  variant = 0,
  onSolved,
  c,
  solved,
  catalog,
  say,
}: {
  c: Case;
  variant?: number;
  onSolved?: () => void;
  solved: boolean;
  catalog: Species[];
  say: (text: string) => void;
}) {
  const answer = c.options.find((o) => o.answer);

  const pick = (index: number) => {
    const o = c.options[index];
    const garden = useGarden.getState();
    if (!o.answer) {
      gardenFeedback("tap");
      garden.missCase(c.id);
      return;
    }
    const result = garden.solveCase(c, catalog);
    if (!result) return;
    onSolved?.();
    track("case_solve", { first_try: result.firstTry });
    gardenFeedback("reward");
    say(`수사 완료! 🍯 +${result.jam}${result.seed ? " · 🌱 씨앗 +1" : ""}`);
    if (result.box) {
      const box = result.box;
      setTimeout(() => say(`🎁 온실 상자: 「${box.title}」 씨앗`), 2400);
    }
  };

  return (
    <article className={css.file}>
      <div className={css.pin}>
        <div><b>도는 주장</b> {solved ? "어떤 근거를 찾았을까요?" : "이 말에 답하는 근거는?"}</div>
        <p>“{c.rumor}”</p>
      </div>
      {solved && answer ? <div className={css.solved}>
        <div className={css.badge}>
          <DetectiveBadge />
          <div className={css.stamp}>수사 완료</div>
        </div>
        <NoteCard note={answer.note} pageHref={answer.href}
          onSource={() => track("evidence_open", { source: "garden", note_id: answer.note.id })} />
      </div> : <Investigation c={c} variant={variant} pick={pick} />}
    </article>
  );
}
