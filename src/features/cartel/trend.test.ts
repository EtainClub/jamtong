import assert from "node:assert/strict";
import test from "node:test";
import { completionTrend } from "./trend";

test("월별 누적은 빈 달을 유지하고 계획·추진 중·월 미상 조치를 더하지 않는다", () => {
  const item = {
    slug: "example", name: "분야", title: "조치", id: "a",
    date: "2025-12-10", datePrecision: "day", status: "done",
  } as const;
  const months = completionTrend("2025-11-01", [
    item,
    { ...item, id: "b", date: "2025-12", datePrecision: "month" },
    { ...item, id: "c", date: "2026-02-12", status: "ongoing" },
    { ...item, id: "d", date: "2027-03-01", status: "planned" },
    { ...item, id: "e", date: "2026", datePrecision: "year" },
  ]);
  assert.deepEqual(months.map(m => [m.key, m.entries.length, m.cumulative]), [
    ["2025-11", 0, 0], ["2025-12", 2, 2], ["2026-01", 0, 2], ["2026-02", 0, 2],
  ]);
  assert.deepEqual(completionTrend("2025-11-01", []), []);
});
