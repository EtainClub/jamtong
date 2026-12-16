import type { ProgressItem } from "@/content/cartels";

type Action = Pick<ProgressItem, "id" | "status" | "date" | "datePrecision" | "title"> & {
  slug: string;
  name: string;
};

export function completionTrend(start: string, actions: Action[]) {
  const byMonth = new Map<string, Action[]>();
  let end = "";
  for (const action of actions) {
    if (action.status === "planned" || !["day", "month"].includes(action.datePrecision)) continue;
    const key = action.date.slice(0, 7);
    if (key > end) end = key;
    if (action.status === "done") {
      const entries = byMonth.get(key) ?? [];
      entries.push(action);
      byMonth.set(key, entries);
    }
  }

  const months = [];
  let cumulative = 0;
  const cursor = new Date(start.slice(0, 7) + "-01T00:00:00Z");
  while (cursor.toISOString().slice(0, 7) <= end) {
    const key = cursor.toISOString().slice(0, 7);
    const entries = byMonth.get(key) ?? [];
    cumulative += entries.length;
    months.push({ key, entries, cumulative });
    cursor.setUTCMonth(cursor.getUTCMonth() + 1);
  }
  return months;
}
