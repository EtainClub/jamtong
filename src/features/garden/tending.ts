import { growMinutes, hash, raidKind, raidKey, rotationOf, waterBeds, type RaidKindId } from "./rules";
import { trimLedger } from "./raid/rules";
import { RARE_BY_ID, rareKey, type RareSeedId } from "./slot/rare";
import type { GardenData } from "./store";
import type { Species } from "./types";

export const DEW_AT = 10;
export const SEED_AT = 40;
export const DEW_CUT = .3;
const drops: Record<RaidKindId, RareSeedId> = {
  troll: "rs-meteor", hate: "rs-rain", rumor: "rs-bless",
  bribe: "rs-golden", bossy: "rs-ancient", grab: "rs-rainbow",
};

export function bossSeed(kind: RaidKindId) {
  return RARE_BY_ID.get(drops[kind])!;
}

type Supplies = Pick<GardenData, "dew" | "raidDrops" | "rareSeeds">;

// 기여도는 손가락을 댄 횟수가 아니라 물결에서 실제로 깎은 값. 변신해도 한 번만 준다.
export function earnDrops(data: Supplies, day: number, wave: number, hits: number, catalog: Species[]) {
  if (!Number.isSafeInteger(hits) || hits < DEW_AT) return null;
  const key = raidKey(day, wave);
  const paid = data.raidDrops?.[key] ?? [];
  const next = [...paid];
  const messages: string[] = [];
  const patch: Supplies = {};
  if (!paid.includes(DEW_AT)) {
    patch.dew = (data.dew ?? 0) + 1;
    next.push(DEW_AT);
    messages.push("💧 별빛 이슬 +1");
  }
  if (hits >= SEED_AT && !paid.includes(SEED_AT)) {
    const kind = bossSeed(raidKind(day, wave).id);
    const pool = catalog.filter(s => s.tier === kind.tier);
    const species = pool[hash("drop:" + key) % pool.length];
    if (species) {
      const id = rareKey(kind.id, species.id);
      patch.rareSeeds = { ...data.rareSeeds, [id]: (data.rareSeeds?.[id] ?? 0) + 1 };
      next.push(SEED_AT);
      messages.push("💎 " + kind.label + " +1");
    }
  }
  if (!messages.length) return null;
  patch.raidDrops = trimLedger({ ...data.raidDrops, [key]: next });
  return { patch, message: messages.join(" · ") };
}

export function sprinkle(data: Pick<GardenData, "beds" | "dew">, now: number) {
  if (!data.dew || data.dew < 1 || !data.beds.some(p => p && p.ripeAt > now)) return null;
  return { beds: waterBeds(data.beds, now, DEW_CUT), dew: data.dew - 1 };
}

// 빈 칸과 일반 씨앗만 짝짓는다. 연작은 추천하지 않고 돌려짓기 가능한 칸부터 배정한다.
export function plantingPlan(data: Pick<GardenData, "beds" | "plotLog" | "seeds">, catalog: Species[], fast = false) {
  const left = { ...data.seeds };
  const candidates = catalog.filter(s => left[s.id] > 0);
  const options = data.beds.flatMap((bed, i) => bed ? [] : candidates.map(species => ({
    i, species, rot: rotationOf(data.plotLog?.[i], species), minutes: growMinutes(species),
  }))).filter(o => o.rot >= 0);
  options.sort((a, b) => fast ? a.minutes - b.minutes || b.rot - a.rot : b.rot - a.rot || a.minutes - b.minutes);
  const used = new Set<number>();
  return options.filter(({ i, species }) => {
    if (used.has(i) || !left[species.id]) return false;
    used.add(i);
    left[species.id]--;
    return true;
  }).sort((a, b) => a.i - b.i);
}
