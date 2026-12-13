import { addDays, isDue, PAN_MIN, type Box } from "./rules";
import type { StudyBank } from "./types";

export const FLAVORS = [
  { day: 1, name: "딸기", color: "#d94a57" },
  { day: 2, name: "귤", color: "#ec8525" },
  { day: 3, name: "레몬", color: "#e4b429" },
  { day: 5, name: "키위", color: "#77a537" },
  { day: 7, name: "블루베리", color: "#4c78c9" },
  { day: 10, name: "포도", color: "#8d60c2" },
  { day: 14, name: "복숭아", color: "#e77c93" },
];

export function collection(days: Record<string, number>, today: string) {
  const month = today.slice(0, 7);
  const dates = Object.keys(days).filter(d => d.startsWith(month) && d <= today && days[d] > 0).sort();
  const jars = FLAVORS.map(f => ({ ...f, date: dates.at(f.day - 1) }));
  const next = jars.find(j => !j.date);
  return { jars, next, count: dates.length, earned: jars.find(j => j.date === today) };
}

const topics = [
  ["achievement", "정부·지역 업적"],
  ["policy", "생활 정책"],
  ["special", "12·3 특별편"],
] as const;

// 이미 푼 문제를 앞당겨 반복해 상자가 올라가지 않도록 새 문제와 복습일이 된 OX만 쓴다.
export function shortRounds(bank: StudyBank, boxes: Record<string, Box>, today: string) {
  const courses = new Map(bank.units.map(u => [u.id, u.course]));
  const pool = bank.items.filter(i => i.step === "know" && i.kind === "ox");
  const due = pool.filter(i => boxes[i.id] && isDue(boxes[i.id], today))
    .sort((a, b) => boxes[a.id][0] - boxes[b.id][0] || boxes[a.id][1].localeCompare(boxes[b.id][1]));
  const fresh = pool.filter(i => !boxes[i.id]);
  const day = Date.parse(today) / 86400000;
  const rounds: { title: string; ids: string[]; review: number }[] = [];
  if (due.length) {
    const ids = [...due, ...fresh].slice(0, PAN_MIN).map(i => i.id);
    rounds.push({ title: "기억 되살리기", ids, review: Math.min(due.length, ids.length) });
  }
  // 같은 날 다시 열면 같은 구성. 한 문제를 풀어도 다른 주제의 순서는 바뀌지 않는다.
  const ranked = fresh.map(item => {
    let key = day;
    for (const ch of item.id) key = Math.imul(key ^ ch.charCodeAt(0), 16777619);
    return { item, key: Math.imul(key ^ (key >>> 16), 0x45d9f3b) >>> 0 };
  }).sort((a, b) => a.key - b.key).map(r => r.item);

  const addRound = (title: string, items: typeof ranked) => {
    if (items.length < PAN_MIN) return;
    const chosen = [items[0]];
    while (chosen.length < PAN_MIN) {
      const rest = items.filter(i => !chosen.includes(i));
      const other = rest.filter(i => !chosen.some(c => c.unit === i.unit));
      const options = other.length ? other : rest;
      // 마지막 한 자리가 남으면 같은 답만 나오지 않도록 한다.
      const mixed = chosen.length === PAN_MIN - 1 && options.find(i => chosen.every(c => c.answer !== i.answer));
      chosen.push(mixed || options[0]);
    }
    rounds.push({ title, ids: chosen.map(i => i.id), review: 0 });
  };
  for (const [course, title] of topics) {
    addRound(title, ranked.filter(i => courses.get(i.unit) === course));
  }
  if (!due.length) {
    const used = new Set(rounds.flatMap(r => r.ids));
    addRound("랜덤 도전", ranked.filter(i => !used.has(i.id)));
  }
  return rounds;
}

export function tomorrowReview(bank: StudyBank, boxes: Record<string, Box>, today: string) {
  const tomorrow = addDays(today, 1);
  const items = bank.items.filter(i => boxes[i.id]?.[1] === tomorrow);
  return { count: items.length, title: bank.units.find(u => u.id === items[0]?.unit)?.title };
}
