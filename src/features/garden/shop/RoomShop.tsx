"use client";

import Link from "next/link";
import { useState } from "react";

import { specialRewardHref } from "@/content/study/dec3";
import { track } from "@/lib/analytics";

import { gardenFeedback } from "../feedback";
import { formatLeft, josa, kstDay } from "../rules";
import { FURNITURE, FURNITURE_BY_ID, type Furniture } from "../room/catalog";
import { isStudyReward, NIGHT1203_FURNITURE, NIGHT1203_STUDY_HREF } from "../room/night1203";
import { LIGHTSTICK_FURNITURE } from "../room/lightsticks";
import { FurnitureStory } from "../room/FurnitureStory";
import { STORY_COLLECTIONS, STORY_LABEL, STORY_SOURCES, type StoryCollection } from "../room/stories";
import { activityOf } from "../room/activities";
import { FurnitureIcon, RoomScene } from "../room/RoomArt";
import { ANNEX_PRICES, DISPLAY_CASES, firstOpenSpot, HALL_SLOTS, isDisplayCase, hasSurface, nextAnnexPrice, nextRoomSize, OWN_MAX, ROOM_SIZES, roomCount, onSale, stowedCount, weekLeft, weeklyPicks, type BuyRefusal } from "../room/rules";
import { GACHA_ID } from "../slot/rules";
import { SELL_RATE, sellPrice } from "../slot/gift";
import { useGarden, type GardenData } from "../store";
import type { Species } from "../types";
import { BuySheet, ExpandBanner, priceText, ShopCard } from "./parts";
import { PianoPreview } from "../room/PianoPlayer";
import { ActivityPreview } from "./ActivityPreview";

/**
 * 🛋 가구 · 🎨 벽·바닥 (docs/garden-miniroom.md §6). 가구는 꾸밈일 뿐 효과가 없다.
 * 위쪽 "이번 주 진열" 네 칸은 한국 시각 월요일마다 바뀐다(room/rules.ts의 weeklyPicks).
 */
const GROUPS: Array<{ title: string; kinds: Furniture["kind"][] }> = [
  { title: "바닥에 놓는 것", kinds: ["floor"] },
  { title: "벽에 거는 것", kinds: ["wall", "frame-blank"] },
  { title: "창문", kinds: ["window"] },
];

/** 진열장이 담는 것(상점 카드의 한 줄). */
const CASE_WHAT = { jar: "잼 병", pot: "화분", book: "책" } as const;

const REFUSAL: Record<BuyRefusal, string> = {
  unknown: "없는 물건이에요",
  "off-sale": "지금은 팔지 않아요",
  owned: "이미 가지고 있어요",
  full: `${OWN_MAX}개까지 가질 수 있어요`,
  jam: "잼이 모자라요",
};

export function RoomShop({
  cat,
  data,
  byId,
  now,
  say,
}: {
  cat: "furniture" | "walls" | "light";
  data: GardenData;
  byId: Map<string, Species>;
  now: number;
  say: (text: string) => void;
}) {
  const [collection, setCollection] = useState<StoryCollection | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const { buyFurniture, upgradeRoom, applySurface, buyAnnex } = useGarden.getState();
  const room = data.room;
  const weekly = weeklyPicks(now);
  const next = nextRoomSize(room);
  const annexPrice = nextAnnexPrice(room);
  const rooms = roomCount(room);
  const surface = (f: Furniture) => f.kind === "wallpaper" || f.kind === "flooring";

  const buy = (id: string) => {
    const f = FURNITURE_BY_ID.get(id);
    const out = buyFurniture(id);
    if (out !== true || !f) {
      if (out !== true) say(REFUSAL[out]);
      return;
    }
    gardenFeedback("reward");
    track("shop_buy", { cat });
    say(surface(f) ? `🎨 ${josa(f.label, "을를")} 샀어요 · 시트에서 바로 바를 수 있어요` : `🛋 ${josa(f.label, "을를")} 샀어요 · 방 꾸미기에서 놓아요`);
  };

  const today = kstDay(now);
  const isNew = (f: Furniture) => Boolean(f.newUntil && today <= f.newUntil);

  const card = (f: Furniture) => {
    const have = room.owned[f.id] ?? 0;
    const owned = surface(f) && hasSurface(room, f.id, f.kind as "wallpaper" | "flooring");
    return (
      <ShopCard
        key={f.id}
        art={<FurnitureIcon id={f.id} size={56} />}
        title={f.label}
        badge={isNew(f) ? "NEW" : undefined}
        sub={owned ? "가지고 있어요" : have > 0 ? `가진 것 ${have}개` : isDisplayCase(f.id) ? `보관함의 ${CASE_WHAT[DISPLAY_CASES[f.id]]}을 담아요` : f.id === "piano" ? "15초 작곡 · 방문자는 감상" : activityOf(f.id)?.clips ? "▶ 실제 목소리 듣기" : activityOf(f.id) ? "누르면 움직여요" : f.story ? STORY_LABEL[f.story.kind] : f.reading ? "누르면 자서전 읽기" : f.shortcut ? "누르면 바로가기" : f.kind === "window" ? "벽 2칸 · 창밖은 지금 날씨" : f.size === 2 ? "2칸짜리" : "1칸짜리"}
        buyLabel={owned ? "가짐" : priceText(f.price)}
        buyDisabled={owned || data.jam < f.price || have >= OWN_MAX}
        onOpen={() => { gardenFeedback("tap"); setOpen(f.id); }}
        onBuy={() => buy(f.id)}
      />
    );
  };

  // 🏆 전리품(뿌리 조각)과 보상은 잼 진열에 두지 않는다 — TrophyShop.tsx.
  const items = FURNITURE.filter((f) => !f.weekly && !f.cur && f.price > 0);
  // 12·3 기념 소품은 「빛의 혁명」 칸에만 둔다.
  const stories = items.filter((f) => f.story && f.collection !== "night1203");
  // 12·3 기념 소품과 응원봉은 잼으로 사지 못한다(cur reward) — 잼공 스페셜 배움길을 마치면 들어온다.
  const night = NIGHT1203_FURNITURE;
  const rewardCard = (f: Furniture) => {
    const have = room.owned[f.id] ?? 0;
    return (
      <ShopCard
        key={f.id}
        art={<FurnitureIcon id={f.id} size={56} />}
        title={f.label}
        rare
        sub={have > 0 ? `받았어요 · ${have}개` : "📚 잼공에서 받아요"}
        buyLabel={have > 0 ? "가짐" : "받는 법"}
        buyDisabled={have > 0}
        onOpen={() => { gardenFeedback("tap"); setOpen(f.id); }}
        onBuy={() => { gardenFeedback("tap"); setOpen(f.id); }}
      />
    );
  };
  const lights = LIGHTSTICK_FURNITURE;
  const opened = open ? FURNITURE_BY_ID.get(open) : undefined;

  return (
    <section aria-label={cat === "furniture" ? "가구" : cat === "light" ? "빛의 혁명" : "벽·바닥"}>
      {cat === "furniture" && next && (
        <ExpandBanner
          icon="🏠"
          title="방 넓히기"
          sub={`${ROOM_SIZES[room.size].label} → ${next.label} · 벽 ${next.width}칸, 바닥 ${next.width * 2}칸${rooms > 1 ? ` · 방 ${rooms}개가 함께 넓어져요` : ""}`}
          price={next.price}
          wallet={data.jam}
          onBuy={() => {
            if (!upgradeRoom()) return;
            gardenFeedback("reward");
            track("shop_buy", { cat: "furniture" });
            say(`🏠 ${next.label}이 되었어요`);
          }}
        />
      )}

      {cat === "furniture" && annexPrice !== null && (
        // 방 늘리기 — 지금 방과 같은 크기의 방 하나와, 방 사이를 잇는 복도(벽걸이 여덟 자리)가 생긴다(room/rules.ts의 ANNEX_PRICES).
        <ExpandBanner
          icon="🚪"
          title={`방 늘리기 · ${rooms + 1}번째 방`}
          sub={`지금 방과 같은 크기의 방 하나와, 벽에 액자·벽걸이 ${HALL_SLOTS}개를 거는 복도가 생겨요 · 방은 ${ANNEX_PRICES.length + 1}개까지`}
          price={annexPrice}
          wallet={data.jam}
          onBuy={() => {
            if (!buyAnnex()) return;
            gardenFeedback("reward");
            track("shop_buy", { cat: "furniture" });
            say(`🚪 ${josa(`방 ${rooms + 1}`, "이가")} 생겼어요 · 내 방에서 ‹ ›로 복도를 지나 오가요`);
          }}
        />
      )}

      {cat === "furniture" && <SellShelf data={data} say={say} />}

      {cat === "furniture" && (
        <>
          <section aria-label="특별한 책" className="mb-4">
            <h3 className="garden-diary-title">📚 특별한 책 · {items.filter((f) => f.reading).length}권</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-smoke">한 권에 100,000잼으로 만나는 고가 소장품. 방에 놓고 누르면 자서전의 장별 요약을 읽을 수 있어요.</p>
            <ul className="garden-shop-grid">{items.filter((f) => f.reading).map(card)}</ul>
          </section>
          <section aria-label="누르면 반응하는 소품" className="mb-4">
            <h3 className="garden-diary-title">♪ 누르면 반응하는 소품</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-smoke">소품을 눌러 구매 전에 무료로 체험해 보세요. 오르골·종소리부터 실제 목소리 영상까지 만날 수 있어요. 바비·바둑판·어항·축구공 등에도 새 반응이 생겼어요.</p>
            <ul className="garden-shop-grid">{items.filter((f) => !f.story && activityOf(f.id)).map(card)}</ul>
          </section>
          {items.some((f) => isNew(f) && !f.story && !activityOf(f.id)) && (
            <div className="mb-4">
              <h3 className="garden-diary-title">✨ 새로 들어온 가구</h3>
              <ul className="garden-shop-grid">{items.filter((f) => isNew(f) && !f.story && !activityOf(f.id)).map(card)}</ul>
            </div>
          )}
          <section aria-label="이야기가 있는 소품" className="mb-4">
            <h3 className="garden-diary-title">📖 이야기가 있는 소품 · {stories.length}종</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-smoke">이재명 대통령의 반려견·취미·옛 블로그·선물 기록에서 만난 소품이에요. 눌러서 이야기와 출처를 읽어 보세요.</p>
            <div role="group" aria-label="소품 이야기 고르기" className="garden-chips my-2">
              <button type="button" className="garden-chip-btn" aria-pressed={collection === "all"} onClick={() => setCollection("all")}>전체</button>
              {STORY_COLLECTIONS.filter((c) => c.id !== "night1203" && c.id !== "lights").map((c) => <button key={c.id} type="button" className="garden-chip-btn" aria-pressed={collection === c.id} onClick={() => setCollection(c.id)}>{c.label}</button>)}
            </div>
            <ul className="garden-shop-grid">{stories.filter((f) => collection === "all" || f.collection === collection).map(card)}</ul>
          </section>
          <p className="garden-shop-notice">🗓 이번 주 진열 · 새 진열까지 {formatLeft(weekLeft(now))}</p>
          <ul className="garden-shop-grid">{weekly.map((id) => FURNITURE_BY_ID.get(id)).filter((f): f is Furniture => Boolean(f)).map(card)}</ul>
          {GROUPS.map((g) => (
            <div key={g.title} className="mt-4">
              <h3 className="garden-diary-title">{g.title}</h3>
              <ul className="garden-shop-grid">{items.filter((f) => !f.story && !f.reading && !activityOf(f.id) && g.kinds.includes(f.kind)).map(card)}</ul>
            </div>
          ))}
        </>
      )}

      {cat === "light" && (
        <>
          <div className="garden-shop-notice garden-light-banner">
            <p className="text-[13px] font-bold">🕯 {today.endsWith("-12-03") ? "오늘은 12·3 — 그날 밤을 기억해요" : "2024년 12월 3일, 그날 밤을 기억해요"}</p>
            <p className="mt-1 text-[12px] leading-relaxed">
              비상계엄이 선포된 밤, 시민들은 국회 앞으로 모였고 국회는 새벽에 해제 요구 결의안을 통과시켰어요. 촛불과 응원봉, 남태령의 밤샘,
              눈 속의 은박담요, 서로를 위한 선결제를 지나 2025년 4월 4일 파면 선고까지 — 그 장면들을 방에 두는 기념 소품이에요.
            </p>
          </div>
          <section aria-label="12·3 기념 소품" className="mt-3 mb-4">
            <h3 className="garden-diary-title">🕯 12·3 기념 소품 · {night.length}종</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-smoke">
              기념 소품과 응원봉은 잼으로 살 수 없어요. 잼공의 스페셜 배움길 「12·3 국민주권의 날」에서 그날의 일을 공부하고 단원을 마치면 정원 보관함에 들어와요.
              받은 것 {[...night, ...lights].filter((f) => (room.owned[f.id] ?? 0) > 0).length}/{night.length + lights.length}
            </p>
            <Link href={NIGHT1203_STUDY_HREF} className="garden-diary-btn mt-2 inline-flex min-h-[44px] items-center">📚 잼공에서 공부하고 받기 →</Link>
            <ul className="garden-shop-grid">{night.map(rewardCard)}</ul>
          </section>
          <section aria-label="빛의 혁명 응원봉" className="mb-4">
            <h3 className="garden-diary-title">✨ 빛의 혁명 응원봉 · {lights.length}종</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-smoke">응원봉도 잼공 배움길에서 받아요. 누르면 빛을 두르며 흔들리고, 받기 전에도 눌러 볼 수 있어요.</p>
            <ul className="garden-shop-grid">{lights.map(rewardCard)}</ul>
          </section>
          <details className="garden-odds">
            <summary>이야기의 출처</summary>
            <ul className="mt-1.5 space-y-1">
              {[...new Set(night.map((f) => f.story!.source))].map((k) => {
                const s = STORY_SOURCES[k];
                return (
                  <li key={k}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{s.title}</a> · {s.date}
                  </li>
                );
              })}
            </ul>
            <p className="mt-1.5">그림은 모두 잼통 창작이에요. 실제 사진·상품·특정 단체의 깃발을 재현하지 않았어요.</p>
          </details>
        </>
      )}

      {cat === "walls" &&
        (["wallpaper", "flooring"] as const).map((kind) => (
          <div key={kind} className="mt-1 first:mt-0">
            <h3 className="garden-diary-title">{kind === "wallpaper" ? "벽지" : "바닥재"}</h3>
            <ul className="garden-shop-grid">
              {FURNITURE.filter((f) => f.kind === kind && ((f.price === 0 && !f.cur) || onSale(f, now) || hasSurface(room, f.id, kind))).map(card)}
            </ul>
          </div>
        ))}

      {opened && (
        <BuySheet
          title={opened.label}
          art={activityOf(opened.id) ? <ActivityPreview key={opened.id} id={opened.id} label={opened.label} /> : <FurnitureIcon id={opened.id} size={96} />}
          facts={[
            ["가진 것", surface(opened) ? (hasSurface(room, opened.id, opened.kind as "wallpaper") ? "있어요" : "없어요") : `${room.owned[opened.id] ?? 0}개`],
            ["크기", surface(opened) ? "방 전체" : opened.kind === "frame-blank" ? "벽 1칸 · 쪽지 한 장" : `${opened.size}칸`],
          ]}
          price={opened.price}
          wallet={data.jam}
          blocked={
            isStudyReward(opened)
              ? (room.owned[opened.id] ?? 0) > 0
                ? "잼공에서 받았어요"
                : "잼공 「12·3 국민주권의 날」 배움길에서 받아요"
              : opened.cur
              ? opened.cur === "root"
                ? "🏆 전리품 칸에서 뿌리 조각으로 바꿔요"
                : "여섯 악초의 박제를 다 모으면 받아요"
              : !onSale(opened, now)
              ? opened.price === 0
                ? "처음부터 가진 것이에요"
                : "이번 주 진열에 없어요"
              : surface(opened) && hasSurface(room, opened.id, opened.kind as "wallpaper")
                ? "이미 가지고 있어요"
                : (room.owned[opened.id] ?? 0) >= OWN_MAX
                  ? REFUSAL.full
                  : undefined
          }
          onBuy={() => buy(opened.id)}
          onClose={() => setOpen(null)}
        >
          <p>{opened.hint}</p>
          {opened.id === "piano" && <PianoPreview />}
          {opened.reading && <Link href={opened.reading.href} className="mt-2 inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">{opened.reading.label} →</Link>}
          {isStudyReward(opened) && (room.owned[opened.id] ?? 0) === 0 && (
            <Link href={specialRewardHref(opened.id)} className="mt-2 inline-flex min-h-[44px] items-center font-semibold underline underline-offset-2">📚 잼공에서 공부하고 받기 →</Link>
          )}
          {opened.story && <FurnitureStory story={opened.story} />}
          <div className="mt-3">
            <p className="text-[12px] font-semibold text-smoke">방에 놓아 보기</p>
            <div className="mt-1">
              <RoomScene
                room={
                  surface(opened)
                    ? { ...room, [opened.kind === "wallpaper" ? "wall" : "floor"]: opened.id }
                    : room
                }
                ghost={!surface(opened) ? previewSlot(room, opened.id) : null}
                byId={byId}
                now={now}
                label={`${opened.label} 놓아 본 내 방`}
              />
            </div>
            {!surface(opened) && !previewSlot(room, opened.id) && (
              <p className="mt-1 text-[12px] text-smoke">지금 방에는 빈 칸이 없어요. 놓인 것을 넣거나 방을 넓혀 보세요.</p>
            )}
          </div>
          {surface(opened) && hasSurface(room, opened.id, opened.kind as "wallpaper") && (
            <button
              type="button"
              className="garden-diary-btn mt-3"
              disabled={room.wall === opened.id || room.floor === opened.id}
              onClick={() => {
                if (!applySurface(opened.id)) return;
                gardenFeedback("tap");
                say(opened.kind === "wallpaper" ? "🎨 벽지를 바꿨어요" : "🎨 바닥재를 바꿨어요");
              }}
            >
              {room.wall === opened.id || room.floor === opened.id ? "지금 쓰는 중" : "지금 바르기"}
            </button>
          )}
        </BuySheet>
      )}
    </section>
  );
}

/** 미리 보기 자리. 가진 수와 상관없이 첫 빈자리에 흐리게 얹어 본다. */
function previewSlot(room: GardenData["room"], id: string) {
  const pos = firstOpenSpot(room, id);
  return pos ? { pos, it: id } : null;
}

/**
 * 🏷 남는 가구 팔기 — 보관함(놓지 않은 것)의 가구를 상점 값의 반에 판다(slot/gift.ts의 sellPrice).
 * 슬롯머신에서 같은 가구가 쌓이면 여기서 팔거나, 뽑기 기계의 증정 상자에 넣어 손님에게 준다.
 * 파는 것은 되돌릴 수 없어서 한 번 더 눌러야 판다.
 */
function SellShelf({ data, say }: { data: GardenData; say: (text: string) => void }) {
  const [confirm, setConfirm] = useState<string | null>(null);
  const room = data.room;
  const spare = FURNITURE.filter((f) => sellPrice(f.id) !== null && stowedCount(room, f.id) > 0);
  if (spare.length === 0) return null;
  const hasGacha = (room.owned[GACHA_ID] ?? 0) > 0;
  const sell = (f: Furniture) => {
    if (confirm !== f.id) {
      gardenFeedback("tap");
      setConfirm(f.id);
      return;
    }
    setConfirm(null);
    const jam = useGarden.getState().sellFurniture(f.id);
    if (jam === null) return say("팔 수 있는 것이 보관함에 없어요");
    gardenFeedback("reward");
    track("item_sell", { item: f.id, jam });
    say(`🏷 ${josa(f.label, "을를")} 팔았어요 · 잼 +${jam}`);
  };
  return (
    <details className="garden-shop-sell mb-4 rounded-xl border border-stone bg-white px-3 py-2">
      <summary className="cursor-pointer text-[13px] font-bold">🏷 남는 가구 팔기 · 보관함 {spare.reduce((n, f) => n + stowedCount(room, f.id), 0)}개</summary>
      <p className="mt-1 text-[12px] leading-relaxed text-smoke">
        방에 놓지 않고 보관함에 둔 가구를 상점 값의 {Math.round(SELL_RATE * 100)}%에 팔아요. 잼으로 산 가구만 팔 수 있어요(전리품·보상은 팔지 않아요).
        {hasGacha ? " 내 방 뽑기 기계의 증정 상자에 넣어 손님에게 줄 수도 있어요." : " 🎰 잼통 뽑기 기계를 두면 남는 가구를 손님에게 증정할 수도 있어요."}
      </p>
      <ul className="mt-2 space-y-1.5">
        {spare.map((f) => (
          <li key={f.id} className="flex min-h-[52px] items-center gap-2">
            <span className="shrink-0"><FurnitureIcon id={f.id} size={40} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold">{f.label}</span>
              <span className="block text-[11.5px] text-smoke">보관함 {stowedCount(room, f.id)}개 · 상점 값 🍯{f.price.toLocaleString("ko-KR")}</span>
            </span>
            <button type="button" className="garden-chip-btn shrink-0" onClick={() => sell(f)}>
              {confirm === f.id ? "한 번 더 눌러 팔기" : `🍯${sellPrice(f.id)!.toLocaleString("ko-KR")} 받고 팔기`}
            </button>
          </li>
        ))}
      </ul>
    </details>
  );
}
