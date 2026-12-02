import type { Furniture } from "./catalog";
import type { FurnitureStory } from "./stories";

/**
 * 🕯 12·3 빛의 혁명 기념 소품 — 잼으로 사지 못한다(cur reward). 잼공 스페셜 배움길 「12·3 국민주권의 날」의 단원을 마치면
 *   정원이 잼공 기록으로 셈해 들인다(store.claimSpecialRewards, docs/study-dec3.md). 상점의 「빛의 혁명」 칸(shop/RoomShop.tsx)은
 *   보여 주고 잼공으로 안내만 한다. 슬롯머신·증정·되팔기에도 오르지 않는다(cur가 있는 가구는 모두 뺀다).
 *
 * ★ 2024년 12월 3일 비상계엄의 밤부터 2025년 4월 4일 파면 선고까지, 시민이 함께한 장면을 소품으로 남긴다.
 *   이야기의 날짜·숫자는 STORY_SOURCES(stories.ts)의 원문과 2026-12-02에 대조했다. 그림은 잼통 창작이다 —
 *   실제 사진·상품·특정 단체의 깃발을 재현하지 않는다.
 * ★ 주최 측 집계(촛불 인원)는 주최 측 집계라고 적는다.
 * ★ 그림: scripts/night1203-gen.ts(정면 도트 그림) → pnpm room:iso-gen(아이소 그림). 둘 다 Codex 내장 이미지 생성(GPT).
 */
const story = (source: FurnitureStory["source"], text: string): FurnitureStory => ({ kind: "memorial", source, text });

/**
 * 잼공 스페셜 배움길 — 상점 칸과 가구 시트가 이리로 안내한다. 배움길(길) 맨 위에 스페셜 카드가 있다.
 * TODO(feat/dec3-special-path 머지 뒤): 가구 시트는 `specialRewardHref(id)`(@/content/study/dec3)로 그 단원 시트를 바로 연다.
 */
/** 잼공 보상으로만 들어오는 가구 묶음 — 12·3 기념 소품과 빛의 혁명 응원봉(lightsticks.ts). */
export const STUDY_REWARD_COLLECTIONS: ReadonlySet<string> = new Set(["night1203", "lights"]);
export const isStudyReward = (f: Furniture) => f.cur === "reward" && !!f.collection && STUDY_REWARD_COLLECTIONS.has(f.collection);

export const NIGHT1203_STUDY_HREF = "/study?tab=path";

function item(id: string, label: string, kind: "floor" | "wall", hint: string, s: FurnitureStory): Furniture {
  return { id, label, kind, size: 1, price: 0, cur: "reward", art: id, collection: "night1203", hint, story: s, newUntil: "2026-12-17" };
}

export const NIGHT1203_FURNITURE: Furniture[] = [
  item("n1203-assembly", "그날 밤의 국회의사당", "floor", "푸른 돔 아래로 응원봉 불빛이 모여든 국회의사당 미니어처.",
    story("assembly1203", "2024년 12월 3일 밤 비상계엄이 선포되자 시민들이 국회 앞으로 모였어요. 국회는 선포 2시간 30여 분 만인 12월 4일 새벽 비상계엄 해제 요구 결의안을 재석 190명 전원 찬성으로 통과시켰어요. 비상행동 연표는 선포를 22:28, 해제 결의 가결과 시민 수천 명의 국회 집결을 01:03으로 적고 있어요.")),
  item("n1203-light-tray", "해제 결의 190 응원봉 쟁반", "floor", "작은 응원봉 여러 개가 빛나는 나무 쟁반.",
    story("assembly1203", "계엄 해제 요구 결의안에 찬성한 재석 190명을 기억하는 창작 소품이에요. 응원봉의 수와 모양은 실제를 재현한 것이 아니에요.")),
  item("n1203-candle", "범국민 촛불", "floor", "종이컵 바람막이를 씌운 작은 촛불.",
    story("archive1203", "2024년 12월 14일 국회는 300명 중 204명 찬성으로 두 번째 탄핵소추안을 가결했어요. 비상행동 연표는 그날 국회 앞 범국민 촛불 대행진에 수도권 200만 명, 전국 230만 명이 모였다고 적고 있어요(주최 측 기록).")),
  item("n1203-tractor", "남태령 트랙터", "floor", "작은 깃발을 꽂은 빨간 트랙터 미니어처.",
    story("archive1203", "전봉준 투쟁단의 트랙터 행진이 2024년 12월 21일 서울 남태령에서 막히자 시민들이 밤을 새워 함께했어요. 비상행동 연표는 32시간에 걸친 ‘남태령대첩’이 12월 22일 끝났다고 적고 있어요.")),
  item("n1203-kisses", "은박담요 키세스 인형", "floor", "은박담요를 두르고 눈을 맞은 동그란 인형.",
    story("kisses1203", "2025년 1월 눈 내린 한남동 관저 앞에서 은박담요를 두르고 밤을 지킨 집회 참가자들의 모습이 초콜릿 키세스를 닮았다며 ‘키세스단’으로 불렸어요. 그 모습에서 착안한 창작 인형이에요.")),
  item("n1203-prepaid", "선결제 커피", "floor", "‘먼저 계산해 두었어요’ 쪽지를 붙인 커피와 핫팩 쟁반.",
    story("prepay1203", "2024년 12월 탄핵 집회가 이어지는 동안, 전국 곳곳에서 집회 참가자들을 위해 카페와 식당에 커피·김밥 등의 값을 미리 치러 두는 ‘선결제’ 릴레이가 펼쳐졌어요.")),
  item("n1203-flag", "아무말 깃발", "wall", "가상의 단체를 내건 알록달록한 재치 깃발.",
    story("flags1203", "광장에는 실제로 있지 않은 가상의 단체·연합을 내건 ‘아무말 깃발’이 함께 나부꼈다는 시민 기록이 있어요. 그 재치를 떠올린 창작 깃발로, 특정 깃발을 재현한 것은 아니에요.")),
  item("n1203-clock", "11시 22분 벽시계", "wall", "바늘이 11시 22분에 멈춘 둥근 벽시계.",
    story("ruling1203", "2025년 4월 4일 오전 11시 22분께 헌법재판소는 재판관 8명 전원 일치로 ‘윤석열 대통령을 파면한다’는 주문을 선고했어요.")),
];
