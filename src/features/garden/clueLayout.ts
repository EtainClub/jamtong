import { hash, rng } from "./rules";

// 사건별로 숨길 물건과 자리를 독립적으로 섞는다. 정답 여부는 배치에 쓰지 않는다.
export function investigation(id: string) {
  const random = rng(hash("glasshouse:" + id));
  function shuffled() {
    const items = [0, 1, 2, 3, 4, 5];
    for (let i = items.length - 1; i; i--) {
      const j = Math.floor(random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }
  return { shelf: shuffled(), clues: shuffled().slice(0, 3) };
}
