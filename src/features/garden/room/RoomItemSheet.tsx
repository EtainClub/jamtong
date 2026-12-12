"use client";

import Link from "next/link";
import { GiftBox } from "../slot/GiftBox";
import { GiftSlot } from "../slot/GiftSlot";
import { GACHA_ID } from "../slot/rules";
import { useEffect, useState } from "react";

import { track } from "@/lib/analytics";

import { MutationChips, NoteCard } from "../parts";
import { RaidTrophyArt } from "../RaidWeedArt";
import { RAID_GIMMICKS } from "../raidPlay";
import { MUTATION, MUTATION_ORDER, RAID_KINDS, REGION_LABEL, TIER_LABEL } from "../rules";
import { Sheet } from "../Sheet";
import type { Species } from "../types";
import { itemName, FurnitureIcon, ShownIcon } from "./RoomArt";
import { JarArt } from "./RoomSvg";
import { FURNITURE_BY_ID } from "./catalog";
import { CartelCardSheet } from "./CartelCardSheet";
import { cartelOf } from "./cartels";
import { FurnitureStory } from "./FurnitureStory";
import { activityOf } from "./activities";
import { RoomVoicePlayer } from "./RoomVoicePlayer";
import { SpeechPlayer } from "./SpeechPlayer";
import { playActivitySound } from "./activitySound";
import { BookSheet } from "./BookSheet";
import { roomBookOf } from "./library";
import type { RoomBook } from "./books";
import { PianoPlayer } from "./PianoPlayer";
import { pianoNotes, pianoSong, type PianoEvent } from "./piano";
import { EntryStory } from "../memorial/EntryStory";
import { entryOf, useMemorial } from "../memorial/useMemorial";
import { caseContents, DISPLAY_CASES, isDisplayCase, SOUVENIR_CASE, souvenirIds, type DisplayCaseId, type Placed, type RoomData } from "./rules";

/**
 * 방에 놓인 전시품을 누르면 뜨는 시트 — 방이 근거 전시장이 되는 자리(docs/garden-miniroom.md §4.2).
 *
 * ★ 쪽지 액자는 글을 저장하지 않는다. 품종표에서 지금의 쪽지를 읽어 NoteCard로 그린다 —
 *   종류 표시(주장이면 누구의 주장인지, 미검증이면 그 표시)를 떼지 못하고, 반론·한계 쪽지도
 *   같은 틀이다. 쪽지가 콘텐츠에서 빠졌으면 빈 액자라고 말한다.
 */
export function RoomItemSheet({
  room,
  placed,
  byId,
  onClose,
  onPianoNotes,
  onPianoSave,
  reader,
  say = () => {},
}: {
  room: RoomData;
  placed: Placed;
  byId: ReadonlyMap<string, Species>;
  onClose: () => void;
  onPianoNotes?: (notes: number[]) => void;
  onPianoSave?: (song: PianoEvent[]) => boolean;
  /** 특별한 책의 독서대(BookSheet)에 넘길 것. 없으면 예전처럼 요약 링크만. */
  reader?: { mode: "owner" | "guest"; ownerNick: string; gid: string | null; uid: string | null };
  /** 알림(토스트). 뽑기 기계의 당첨 소식에 쓴다. */
  say?: (text: string) => void;
}) {
  const shown = room.shown.find((s) => s.id === placed.it);
  const species = shown?.species ? byId.get(shown.species) : undefined;
  const note = shown?.kind === "frame" ? species?.notes.find((n) => n.id === shown.note) : undefined;

  // 액자를 연 것을 센다. 액자 → 원본으로 가는지, 걸린 쪽지가 한쪽으로 쏠리는지 본다(§9).
  useEffect(() => {
    if (shown?.kind === "frame") track("frame_open", { kind: note?.kind ?? "missing" });
  }, [shown?.kind, note?.kind]);

  const furniture = FURNITURE_BY_ID.get(placed.it);
  const activity = activityOf(placed.it);
  const book = roomBookOf(placed.it);
  if (book && reader) {
    return <BookSheet book={book} room={room} mode={reader.mode} ownerNick={reader.ownerNick} gid={reader.gid} uid={reader.uid} catalog={[...byId.values()]} onClose={onClose} />;
  }
  // 뽑기 기계(docs/garden-slots.md §5) — 주인은 증정 상자를 채우고, 손님은 하루 한 번 무료로 돌려 그 상자의 아이템을 받는다.
  if (placed.it === GACHA_ID) {
    if (reader?.mode === "guest") {
      if (!reader.gid || !reader.uid) {
        return (
          <Sheet label="뽑기 기계" title="🎰 뽑기 기계" onClose={onClose}>
            <p className="mt-3 text-[13px]">정원을 연 뒤에 돌려 볼 수 있어요.</p>
          </Sheet>
        );
      }
      return <GiftSlot gid={reader.gid} ownerNick={reader.ownerNick} onClose={onClose} say={say} />;
    }
    return <GiftBox onClose={onClose} say={say} />;
  }
  const cartel = cartelOf(placed.it);
  if (cartel) return <CartelCardSheet cartel={cartel} onClose={onClose} />;
  if (placed.it === SOUVENIR_CASE) {
    return <CaseSheet ids={souvenirIds(room)} guest={reader?.mode === "guest"} ownerNick={reader?.ownerNick} onClose={onClose} />;
  }
  if (isDisplayCase(placed.it)) {
    return <DisplayCaseSheet caseId={placed.it} room={room} byId={byId} reader={reader} onClose={onClose} />;
  }
  if (placed.it === "piano") return <Sheet label="피아노 연주" title="피아노" onClose={onClose}><PianoPlayer key={placed.kb ?? 0} notes={pianoNotes(room.pianos?.[placed.kb ?? 0])} song={pianoSong(room.pianoSongs?.[placed.kb ?? 0])} onChange={onPianoNotes} onSave={onPianoSave} /></Sheet>;
  if (furniture && (furniture.story || activity || furniture.reading)) {
    return (
      <Sheet label={`${furniture.label} 자세히 보기`} title={furniture.label} onClose={onClose}>
        <div className="mt-3 flex justify-center"><FurnitureIcon id={furniture.id} size={96} /></div>
        <p className="mt-2 text-[13px] text-smoke">{furniture.hint}</p>
        {activity?.speeches ? <SpeechPlayer /> : activity?.clips ? <RoomVoicePlayer clips={activity.clips} /> : activity?.sound ? <button type="button" className="garden-diary-btn mt-3" onClick={() => { if (activity.sound) playActivitySound(activity.sound); }}>♪ 소리 다시 듣기</button> : null}
        {furniture.reading && <Link href={furniture.reading.href} className="garden-diary-btn mt-3 inline-flex min-h-[44px] items-center">{furniture.reading.label} →</Link>}
        {furniture.story && <FurnitureStory story={furniture.story} />}
      </Sheet>
    );
  }
  if (!shown) return null;
  const title = itemName(placed.it, room, byId);
  if (shown.kind === "souvenir") {
    return <SouvenirSheet title={title} speciesId={shown.species} guest={reader?.mode === "guest"} onClose={onClose} />;
  }
  // 악초 박제 — 그 악초의 성질을 적는다. 특정 사람·집단이 아니라 누구에게나 해로운 행동이다.
  const weed = shown.kind === "trophy" ? RAID_KINDS.find((k) => k.id === shown.species) : undefined;
  if (shown.kind === "trophy") {
    return (
      <Sheet label={`${title} 자세히 보기`} title={title} onClose={onClose}>
        {weed ? (
          <div className="mt-3 space-y-2 text-[13px] leading-relaxed">
            <span className="mx-auto block h-28 w-28"><RaidTrophyArt kind={weed.id} /></span>
            <p className="font-semibold">{weed.name} — {weed.trait}</p>
            <p className="text-smoke">싸울 때: {RAID_GIMMICKS[weed.id].rule}.</p>
            <p className="text-smoke">마지막 대사: “{weed.taunts.at(-1)}”</p>
            <p className="text-[12px] text-smoke">광장에서 여럿이 함께 쓰러뜨리고 표본 조각 셋을 모아 만든 박제예요.</p>
          </div>
        ) : (
          <p className="mt-3 text-[13px] text-smoke">알 수 없는 박제예요.</p>
        )}
      </Sheet>
    );
  }

  return (
    <Sheet label={`${title} 자세히 보기`} title={title} onClose={onClose}>
      {!species ? (
        <p className="mt-3 text-[13px] text-smoke">이 품종은 콘텐츠에서 빠졌어요. 빈 자리로 남아 있어요.</p>
      ) : shown.kind === "frame" ? (
        <div className="mt-3 space-y-2">
          <p className="text-[12.5px] text-smoke">「{species.title}」에서 나온 쪽지예요.</p>
          {note ? (
            <NoteCard note={note} pageHref={species.href} />
          ) : (
            <p className="rounded-xl border border-dashed border-stone px-3.5 py-3 text-[13px] text-smoke">
              이 쪽지는 콘텐츠에서 빠졌어요. 빈 액자예요.{" "}
              <Link href={species.href} className="underline underline-offset-2">원본 페이지</Link>에서 지금의 내용을 볼 수 있어요.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-3 space-y-2">
          <p className="text-[14px] font-semibold leading-snug">{species.title}</p>
          <p className="text-[12.5px] text-smoke">
            {TIER_LABEL[species.tier]} · {shown.kind === "tree" ? "다년생 나무" : "화분"}
          </p>
          {(shown.mut?.length ?? 0) > 0 && (
            <div className="rounded-xl bg-[var(--g-panel)] px-3 py-2.5 text-[12.5px]">
              <MutationChips mutations={shown.mut ?? []} size="xs" />
              <ul className="mt-1.5 space-y-0.5 text-smoke">
                {MUTATION_ORDER.filter((m) => shown.mut?.includes(m)).map((m) => (
                  <li key={m}>
                    {MUTATION[m].label} · {MUTATION[m].hint} · 확률 {MUTATION[m].odds}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href={species.href} className="inline-block min-h-[44px] py-2.5 text-[13px] font-semibold text-graphite underline underline-offset-2">
            이 품종의 원본 페이지 보기 →
          </Link>
        </div>
      )}
    </Sheet>
  );
}

/**
 * 방에 놓인 업적 기념품 — 누르면 그 업적의 사진 카드가 뜬다. 손님도 같은 카드를 본다.
 * 방이 업적을 알리는 자리가 되는 곳이다(docs/garden-achievement-strategy.md §4).
 */
function SouvenirSheet({ title, speciesId, guest, onClose }: { title: string; speciesId?: string; guest: boolean; onClose: () => void }) {
  const entries = useMemorial();
  const entry = entryOf(entries, speciesId);
  useEffect(() => {
    if (speciesId) track("souvenir_tap", { slug: speciesId.slice(2), guest });
  }, [speciesId, guest]);
  return (
    <Sheet label={`${title} 자세히 보기`} title={title} onClose={onClose}>
      <div className="mt-3">
        {entries === undefined ? (
          <p className="text-[13px] text-smoke">불러오는 중…</p>
        ) : entry ? (
          <>
            <p className="mb-2 text-[12.5px] text-smoke">업적 기념관에서 문제를 맞혀 받은 기념품이에요.{guest ? " 정원에서 나도 알아보고 받을 수 있어요." : ""}</p>
            <EntryStory entry={entry} from="room" />
          </>
        ) : (
          <p className="text-[13px] text-smoke">이 업적은 지금 기념관에 없어요.</p>
        )}
      </div>
    </Sheet>
  );
}

/**
 * 기념품 진열장 — 받은 기념품을 모두 보인다. 하나를 누르면 그 업적의 사진 카드. 손님도 같다.
 * 방이 꽉 차도 진열장 한 칸이면 기념관의 업적이 모두 방에 있다.
 */
function CaseSheet({ ids, guest, ownerNick, onClose }: { ids: readonly string[]; guest: boolean; ownerNick?: string; onClose: () => void }) {
  const entries = useMemorial();
  const [open, setOpen] = useState<string | null>(null);
  const list = ids.map((id) => entryOf(entries, id)).filter((e) => e !== undefined);
  const entry = open ? entryOf(entries, open) : undefined;
  useEffect(() => {
    track("souvenir_tap", { slug: "case", guest });
  }, [guest]);
  return (
    <Sheet label="기념품 진열장" title={`🏛️ ${guest && ownerNick ? `${ownerNick}의 ` : ""}기념품 진열장`} onClose={onClose}>
      <div className="mt-3">
        {entries === undefined ? (
          <p className="text-[13px] text-smoke">불러오는 중…</p>
        ) : entry ? (
          <>
            <button type="button" className="mb-2 min-h-[40px] text-[13px] font-semibold underline underline-offset-2" onClick={() => setOpen(null)}>
              ← 진열장으로
            </button>
            <EntryStory entry={entry} from="room" />
          </>
        ) : list.length === 0 ? (
          <p className="text-[13px] text-smoke">아직 담긴 기념품이 없어요.</p>
        ) : (
          <>
            <p className="text-[12.5px] text-smoke">
              업적 기념관에서 문제를 맞혀 받은 기념품 {list.length}개예요. 누르면 그 업적의 카드를 볼 수 있어요.{guest ? " 정원에서 나도 알아보고 받을 수 있어요." : ""}
            </p>
            <ul className="mt-2 grid grid-cols-3 gap-2">
              {list.map((e) => (
                <li key={e.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(e.speciesId);
                      track("souvenir_tap", { slug: e.slug, guest });
                    }}
                    className="flex min-h-[92px] w-full flex-col items-center gap-1 rounded-2xl border border-stone bg-white px-1.5 py-2 text-center"
                  >
                    <span className="text-[28px] leading-none" aria-hidden="true">{e.icon}</span>
                    <span className="line-clamp-2 text-[11.5px] font-semibold leading-tight">{e.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Sheet>
  );
}

const CASE_TEXT: Record<"jar" | "pot" | "book", { icon: string; what: string; empty: string }> = {
  jar: { icon: "🍯", what: "잼 병", empty: "아직 담긴 잼 병이 없어요." },
  pot: { icon: "🪴", what: "화분", empty: "아직 담긴 화분이 없어요." },
  book: { icon: "📚", what: "책", empty: "아직 꽂힌 책이 없어요." },
};

/**
 * 잼·화분·자서전 진열장 — 보관함에 있는 그 종류를 모두 보인다(rules.ts의 caseContents). 손님도 같다.
 * 잼 병은 분야·변이가 같은 것끼리 묶어 몇 병인지, 화분은 하나하나 품종과 원본 페이지로, 책은 눌러 펼친다.
 */
function DisplayCaseSheet({
  caseId,
  room,
  byId,
  reader,
  onClose,
}: {
  caseId: DisplayCaseId;
  room: RoomData;
  byId: ReadonlyMap<string, Species>;
  reader?: { mode: "owner" | "guest"; ownerNick: string; gid: string | null; uid: string | null };
  onClose: () => void;
}) {
  const [book, setBook] = useState<RoomBook | null>(null);
  const what = DISPLAY_CASES[caseId];
  const text = CASE_TEXT[what];
  const items = caseContents(room, caseId);
  const guest = reader?.mode === "guest";
  const label = FURNITURE_BY_ID.get(caseId)?.label ?? "진열장";
  useEffect(() => {
    track("souvenir_tap", { slug: caseId, guest });
  }, [caseId, guest]);
  if (book && reader) {
    return <BookSheet book={book} room={room} mode={reader.mode} ownerNick={reader.ownerNick} gid={reader.gid} uid={reader.uid} catalog={[...byId.values()]} onClose={() => setBook(null)} />;
  }
  // 잼 병은 분야·변이가 같으면 한 칸에 몇 병으로.
  const jars = new Map<string, { species: string; mut: NonNullable<(typeof items)[number]["mut"]>; n: number }>();
  if (what === "jar") {
    for (const x of items) {
      const mut = MUTATION_ORDER.filter((m) => x.mut?.includes(m));
      const key = `${x.species}~${mut.join("~")}`;
      const had = jars.get(key);
      jars.set(key, { species: x.species ?? "", mut, n: (had?.n ?? 0) + 1 });
    }
  }
  const cell = "flex min-h-[104px] w-full flex-col items-center gap-1 rounded-2xl border border-stone bg-white px-1.5 py-2 text-center";
  return (
    <Sheet label={label} title={`${text.icon} ${guest && reader?.ownerNick ? `${reader.ownerNick}의 ` : ""}${label}`} onClose={onClose}>
      <div className="mt-3">
        {items.length === 0 ? (
          <p className="text-[13px] leading-relaxed text-smoke">
            {text.empty}
            {!guest && ` 방에 놓인 ${text.what}을 ✏️ 꾸미기에서 「넣기」로 보관함에 넣으면 이 진열장 안에 진열돼요.`}
          </p>
        ) : (
          <>
            <p className="text-[12.5px] leading-relaxed text-smoke">
              {what === "jar" ? "잼" : text.what} {items.length}{what === "book" ? "권" : what === "jar" ? "병" : "개"}이 진열돼 있어요.
              {what === "pot" ? " 누르면 그 품종의 원본 페이지로 가요." : what === "book" ? " 누르면 책을 펼쳐요." : ""}
              {!guest && ` 방에 꺼내 놓으려면 ✏️ 꾸미기의 보관함에서 눌러요.`}
            </p>
            <ul className="mt-2 grid grid-cols-3 gap-2">
              {what === "jar" &&
                [...jars.entries()].map(([key, j]) => (
                  <li key={key} className={cell}>
                    <svg viewBox="0 0 40 46" width="40" height="46" aria-hidden="true">
                      <JarArt region={j.species} mut={j.mut} w={40} h={46} rainbow="#f47b20" />
                    </svg>
                    <span className="text-[11.5px] font-semibold leading-tight">{REGION_LABEL[j.species] ?? "분야"} 잼 ×{j.n}</span>
                    {j.mut.length > 0 && <MutationChips mutations={j.mut} size="xs" />}
                  </li>
                ))}
              {what === "pot" &&
                items.map((x) => {
                  const species = x.species ? byId.get(x.species) : undefined;
                  const shown = room.shown.find((s) => s.id === x.id);
                  const body = (
                    <>
                      {shown && <ShownIcon shown={shown} byId={byId} size={48} />}
                      <span className="line-clamp-2 text-[11.5px] font-semibold leading-tight">{species?.title ?? "빠진 품종"}</span>
                      {(x.mut?.length ?? 0) > 0 && <MutationChips mutations={x.mut ?? []} size="xs" />}
                    </>
                  );
                  return <li key={x.id}>{species ? <Link href={species.href} className={cell}>{body}</Link> : <span className={cell}>{body}</span>}</li>;
                })}
              {what === "book" &&
                items.map((x) => {
                  const b = roomBookOf(x.id);
                  const f = FURNITURE_BY_ID.get(x.id);
                  const body = (
                    <>
                      <FurnitureIcon id={x.id} size={44} />
                      <span className="line-clamp-2 text-[11.5px] font-semibold leading-tight">{f?.label ?? "책"}</span>
                    </>
                  );
                  return (
                    <li key={x.id}>
                      {b && reader ? (
                        <button type="button" className={cell} onClick={() => { track("souvenir_tap", { slug: x.id, guest }); setBook(b); }}>{body}</button>
                      ) : f?.reading ? (
                        <Link href={f.reading.href} className={cell}>{body}</Link>
                      ) : (
                        <span className={cell}>{body}</span>
                      )}
                    </li>
                  );
                })}
            </ul>
          </>
        )}
      </div>
    </Sheet>
  );
}
