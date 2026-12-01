"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { firebaseConfigured } from "@/lib/firebase/client";
import { createDuo, loadDuo, loadMates, loadMyRounds, loadStudyDays, watchStudyDay, type Duo, type StudyDay } from "@/lib/firebase/studyTogether";

import { Jamtongi } from "./Jamtongi";
import { addDays } from "./rules";
import {
  DUO_MAX,
  DUO_MIN,
  duoable,
  duoCode,
  duoRows,
  duoShareText,
  duoUrl,
  pickLabel,
  rightPick,
  rowAgreed,
  weekGoal,
  weekRange,
  weekTotals,
} from "./together";
import type { StudyBank } from "./types";

/**
 * 같이 공부하기의 화면 조각 — 설계는 docs/study-together.md.
 *   TogetherCard   교실 › 오늘: 오늘 함께 공부한 사람·판, 이번 주 함께 목표(다 같이 채운다).
 *   DuoShare       판 끝: 「이 판, 친구랑 같이 풀기」 — 같은 문제를 보내고, 끝나면 답이 갈린 문제를 같이 본다.
 *   DuoInvite      받은 링크(?with=코드)로 온 사람: 「친구가 보낸 한 판」.
 *   SentDuos       내가 보낸 한 판에 몇 명이 같이 풀었나.
 *   DuoResult      문항마다 나·보낸 사람·같이 푼 사람의 답. 점수는 없다.
 * ★ 순위·개인 점수 비교는 없다(docs/daily-study.md §1). 이름도 없다 — "친구", "같이 푼 사람"으로만 부른다.
 */

// ── 오늘 함께 ─────────────────────────────────────────────────────

export function TogetherCard({ today, uid }: { today: string; uid: string | null }) {
  const [live, setLive] = useState<StudyDay | null>(null);
  const [past, setPast] = useState<Record<string, number> | null>(null);
  useEffect(() => {
    if (!firebaseConfigured) return;
    return watchStudyDay(today, setLive);
  }, [today]);
  useEffect(() => {
    if (!firebaseConfigured) return;
    let alive = true;
    void loadStudyDays(weekRange(today).lastMonday).then((d) => alive && setPast(d));
    return () => {
      alive = false;
    };
  }, [today]);
  // 내가 보탠 판 — 기록판의 내 표식에서 센다(기록판이 생기기 전에 푼 판은 들어 있지 않다). 오늘 판 수가 바뀌면 다시 센다.
  const [mine, setMine] = useState(0);
  const todayRounds = live?.rounds ?? 0;
  useEffect(() => {
    if (!firebaseConfigured || !uid) return;
    let alive = true;
    const monday = weekRange(today).thisMonday;
    const days: string[] = [];
    for (let d = monday; d <= today; d = addDays(d, 1)) days.push(d);
    void loadMyRounds(uid, days).then((n) => alive && n !== null && setMine(n));
    return () => {
      alive = false;
    };
  }, [today, uid, todayRounds]);
  if (!live || !past) return null;
  // 오늘 몫은 실시간 숫자로 — 한 번 읽은 past의 오늘 값은 버린다.
  const { thisWeek, lastWeek } = weekTotals({ ...past, [today]: live.rounds }, today);
  const goal = weekGoal(lastWeek);
  const done = thisWeek >= goal;
  return (
    <section className="st-card grid gap-2" aria-label="함께 공부하기">
      <p className="text-[14px] font-bold leading-snug">
        👥 {live.learners > 0 ? `오늘 ${live.learners.toLocaleString("ko-KR")}명이 함께 공부했어요 · ${live.rounds.toLocaleString("ko-KR")}판` : "오늘 첫 번째로 공부해 볼까요?"}
      </p>
      <div className="grid gap-1">
        <span className="st-small">
          {done ? "🎉 이번 주 함께 목표를 다 같이 채웠어요!" : "이번 주 함께 목표 — 다 같이 채워요"} · {thisWeek.toLocaleString("ko-KR")}/{goal.toLocaleString("ko-KR")}판
        </span>
        <span className="st-progress" aria-hidden="true">
          <i style={{ width: `${Math.min(100, (thisWeek / goal) * 100)}%` }} />
        </span>
        {mine > 0 && <span className="st-small">그 가운데 내가 보탠 판 {mine}</span>}
      </div>
    </section>
  );
}

// ── 같이 풀기: 보내기 ──────────────────────────────────────────────

const SENT_KEY = "jamtong-study-duos";
const SENT_KEEP = 10;

interface Sent {
  code: string;
  at: number;
  n: number;
}

function readSent(): Sent[] {
  try {
    const raw = JSON.parse(localStorage.getItem(SENT_KEY) ?? "[]");
    return Array.isArray(raw) ? raw.filter((x) => x && typeof x.code === "string") : [];
  } catch {
    return [];
  }
}

function remember(s: Sent) {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify([s, ...readSent().filter((x) => x.code !== s.code)].slice(0, SENT_KEEP)));
  } catch {
    // 기기에 적지 못해도 링크는 이미 나갔다 — 「보낸 한 판」 목록에만 안 보인다.
  }
}

/** 이 판을 같이 풀기로 — 첫 답(picks)이 있는 O/X·보기 문항만 싣는다. */
export function DuoShare({ bank, picks }: { bank: StudyBank; picks: Record<string, number> }) {
  const byId = useMemo(() => new Map(bank.items.map((i) => [i.id, i])), [bank]);
  const ids = Object.keys(picks).filter((id) => duoable(byId.get(id))).slice(0, DUO_MAX);
  const [state, setState] = useState<"idle" | "busy" | "copied" | "shared" | "error">("idle");
  if (!firebaseConfigured || ids.length < DUO_MIN) return null;
  const send = async () => {
    setState("busy");
    const code = duoCode();
    const ok = await createDuo(code, { ids, picks: ids.map((id) => picks[id]) });
    if (!ok) {
      setState("error");
      return;
    }
    remember({ code, at: Date.now(), n: ids.length });
    track("study_duo_create", { size: ids.length });
    const url = duoUrl(window.location.origin, code);
    const text = duoShareText(ids.length);
    try {
      if (navigator.share) {
        await navigator.share({ title: "잼공 같이 풀기", text, url });
        setState("shared");
        return;
      }
    } catch {
      // 공유 창을 닫았으면 복사로 넘어간다.
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setState("copied");
    } catch {
      setState("error");
    }
  };
  return (
    <div className="st-card grid w-full gap-2 text-left">
      <p className="text-[14px] font-bold">🤝 이 판, 친구랑 같이 풀어 볼까요?</p>
      <p className="st-small">같은 {ids.length}문제를 보내요. 친구가 다 풀면 답이 갈린 문제를 근거와 함께 같이 봐요. 점수는 보이지 않아요.</p>
      <button type="button" className="st-btn st-btn-line" disabled={state === "busy"} onClick={send}>
        {state === "busy" ? "링크 만드는 중…" : state === "copied" ? "링크를 복사했어요 ✓" : state === "shared" ? "보냈어요 ✓ 한 번 더 보내기" : "같이 풀기 링크 보내기"}
      </button>
      {state === "error" && <p className="st-small">링크를 만들지 못했어요. 잠시 뒤 다시 해 주세요.</p>}
      {(state === "copied" || state === "shared") && <p className="st-small">친구가 풀면 「교실 › 오늘」의 「보낸 한 판」에서 볼 수 있어요.</p>}
    </div>
  );
}

/** 보낸 한 판 — 최근 셋. 같이 푼 사람 수만 보이고, 누르면 결과. */
export function SentDuos({ bank, uid }: { bank: StudyBank; uid: string | null }) {
  const [sent] = useState<Sent[]>(() => (typeof window === "undefined" ? [] : readSent().slice(0, 3)));
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (!firebaseConfigured || sent.length === 0) return;
    let alive = true;
    void Promise.all(sent.map((s) => loadMates(s.code, null).then((m) => [s.code, m?.others.length ?? 0] as const))).then((pairs) => {
      if (alive) setCounts(Object.fromEntries(pairs));
    });
    return () => {
      alive = false;
    };
  }, [sent]);
  if (sent.length === 0) return null;
  return (
    <section className="grid gap-1.5" aria-label="보낸 한 판">
      <p className="st-eyebrow">보낸 한 판</p>
      {sent.map((s) => (
        <button key={s.code} type="button" className="st-card flex items-center gap-3 text-left" onClick={() => setOpen(s.code)}>
          <span className="text-[20px]" aria-hidden="true">🤝</span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13.5px] font-bold">
              {s.n}문제 · {new Date(s.at).getMonth() + 1}월 {new Date(s.at).getDate()}일에 보냄
            </span>
            <span className="st-small block">{counts[s.code] === undefined ? "같이 푼 사람을 세는 중…" : counts[s.code] > 0 ? `${counts[s.code]}명이 같이 풀었어요` : "아직 아무도 풀지 않았어요"}</span>
          </span>
          <span aria-hidden="true">→</span>
        </button>
      ))}
      {open && <DuoSheet bank={bank} code={open} uid={uid} role="host" onClose={() => setOpen(null)} />}
    </section>
  );
}

// ── 같이 풀기: 받기 ────────────────────────────────────────────────

/** 받은 링크의 한 판. 이미 풀었으면 결과 보기. 판을 열지 못하면(지워졌거나 잘못된 코드) 조용히 알린다. */
export function DuoInvite({
  bank,
  code,
  duo,
  uid,
  solved,
  onStart,
}: {
  bank: StudyBank;
  code: string;
  duo: Duo | null | "missing";
  uid: string | null;
  solved: boolean;
  onStart: () => void;
}) {
  const [open, setOpen] = useState(false);
  if (duo === null) return <p className="st-small">친구가 보낸 한 판을 여는 중…</p>;
  if (duo === "missing") return <p className="st-small">친구가 보낸 한 판을 찾지 못했어요. 링크를 다시 받아 주세요.</p>;
  return (
    <section className="st-card grid gap-2" aria-label="친구가 보낸 한 판">
      <div className="flex items-end gap-2.5">
        <Jamtongi mood="cheer" size={40} />
        <p className="st-bubble">
          <b>친구가 보낸 한 판이에요!</b> 같은 {duo.ids.length}문제를 풀고, 답이 갈린 문제를 근거와 함께 같이 봐요.
        </p>
      </div>
      {solved ? (
        <button type="button" className="st-btn st-btn-line" onClick={() => setOpen(true)}>
          같이 푼 결과 보기
        </button>
      ) : (
        <button type="button" className="st-btn st-btn-jam" onClick={onStart}>
          {duo.ids.length}문제 같이 풀기
        </button>
      )}
      {open && <DuoSheet bank={bank} code={code} uid={uid} role="mate" onClose={() => setOpen(false)} />}
    </section>
  );
}

// ── 같이 푼 결과 ───────────────────────────────────────────────────

/** 판을 읽어 결과를 그리는 시트. role: 보낸 사람(host)인가 받은 사람(mate)인가. */
export function DuoSheet({ bank, code, uid, role, onClose }: { bank: StudyBank; code: string; uid: string | null; role: "host" | "mate"; onClose: () => void }) {
  const [data, setData] = useState<{ duo: Duo; mine: number[] | null; others: number[][] } | "error" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [onClose]);
  useEffect(() => {
    let alive = true;
    void Promise.all([loadDuo(code), loadMates(code, role === "mate" ? uid : null)]).then(([duo, mates]) => {
      if (!alive) return;
      if (!duo || !mates) setData("error");
      else setData({ duo, mine: role === "host" ? duo.picks : mates.mine, others: mates.others });
    });
    return () => {
      alive = false;
    };
  }, [code, uid, role]);
  return (
    <div className="st-sheet-wrap" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label="같이 푼 결과" className="st-sheet">
        {data === null ? (
          <p className="st-small">결과를 불러오는 중…</p>
        ) : data === "error" ? (
          <p className="st-small">결과를 불러오지 못했어요. 잠시 뒤 다시 해 주세요.</p>
        ) : (
          <DuoResult bank={bank} ids={data.duo.ids} host={data.duo.picks} mine={data.mine} others={data.others} role={role} />
        )}
        <button type="button" className="st-btn st-btn-line" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}

/**
 * 문항마다 답 견주기. 모두 같은 답이면 한 줄, 갈렸으면 정답·풀이·원문을 함께 연다.
 * host 역할이면 mine = 보낸 사람(나)의 답이고 host와 같다 — 그때는 "친구들"만 센다.
 */
export function DuoResult({
  bank,
  ids,
  host,
  mine,
  others,
  role,
}: {
  bank: StudyBank;
  ids: string[];
  host: number[];
  mine: number[] | null;
  others: number[][];
  role: "host" | "mate";
}) {
  const byId = useMemo(() => new Map(bank.items.map((i) => [i.id, i])), [bank]);
  const unitOf = useMemo(() => new Map(bank.units.map((u) => [u.id, u])), [bank]);
  const rows = duoRows(ids, host, role === "mate" ? mine : null, others).filter((r) => byId.has(r.id));
  const people = role === "host" ? others.length : 1 + others.length + (mine ? 1 : 0);
  const split = rows.filter((r) => !rowAgreed(r));
  return (
    <div className="grid gap-2">
      <p className="st-eyebrow">같이 푼 결과</p>
      <p className="st-h">
        {role === "host"
          ? others.length === 0
            ? "아직 같이 푼 친구가 없어요"
            : `${others.length}명이 같이 풀었어요`
          : `나까지 ${people}명이 같이 풀었어요`}
      </p>
      <p className="st-small">
        {split.length === 0 ? "모든 문제에서 답이 같았어요. 근거까지 같이 익혔네요!" : `답이 갈린 문제 ${split.length}개 — 근거를 같이 봐요. 누가 몇 개 맞혔는지는 세지 않아요.`}
      </p>
      {rows.map((r) => {
        const item = byId.get(r.id)!;
        const agreed = rowAgreed(r);
        const right = rightPick(item);
        const me = role === "host" ? r.host : r.mine;
        const friends = role === "host" ? r.others : [r.host, ...r.others];
        const same = me === null ? 0 : friends.filter((p) => p === me).length;
        return (
          <details key={r.id} className="st-card" open={!agreed}>
            <summary className="cursor-pointer text-[13.5px] font-bold leading-snug">
              {agreed ? "🤝 " : "🔀 "}
              {item.statement}
            </summary>
            <div className="grid gap-1.5 pt-2 text-[13px] leading-relaxed">
              <p>
                {me !== null && <>나 {pickLabel(item, me)} · </>}
                {role === "mate" && <>보낸 친구 {pickLabel(item, r.host)}</>}
                {role === "host" && friends.length === 1 && <>친구 {pickLabel(item, friends[0])}</>}
                {friends.length > 1 && (
                  <>
                    {role === "mate" ? " · " : ""}
                    {role === "mate" ? "같이 푼 사람" : "친구"} {friends.length}명 가운데 나와 같은 답 {same}명
                  </>
                )}
              </p>
              {!agreed && (
                <>
                  <p>
                    <b>정답 {pickLabel(item, right)}</b> — {item.explain}
                  </p>
                  <a className="st-link w-fit" href={unitOf.get(item.unit)?.href} target="_blank" rel="noopener">
                    원문 보기 — {unitOf.get(item.unit)?.title}
                  </a>
                </>
              )}
            </div>
          </details>
        );
      })}
    </div>
  );
}
