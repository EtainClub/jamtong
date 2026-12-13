import { useState } from "react";
import { collection } from "./practice";

function Jar({ color, filled }: { color: string; filled: boolean }) {
  const edge = filled ? "#6b4228" : "#98aba4";
  return (
    <svg viewBox="0 0 48 56" width="44" aria-hidden="true">
      <ellipse cx="24" cy="52" rx="19" ry="3" fill="#24443d16" />
      <rect x="6" y="11" width="36" height="40" rx="10" fill="#fff" stroke={edge} strokeWidth="2" />
      {filled && <path d="M9 22Q16 18 24 22T39 22V41Q39 48 32 48H16Q9 48 9 41Z" fill={color} />}
      <rect x="7" y="6" width="34" height="9" rx="3" fill={filled ? "#ffda85" : "#e6eeea"} stroke={edge} strokeWidth="2" />
      <path d="M14 8v5m6-5v5m7-5v5m6-5v5" stroke={edge} opacity=".45" strokeWidth="2" />
      <circle cx="24" cy="33" r="9" fill={filled ? "#fff7df" : "#edf3f0"} />
      <path d="M24 39C10 29 22 25 24 31C27 25 38 29 24 39" fill={filled ? color : "#b6c5bf"} />
      <path d="M12 23v6" stroke="white" strokeWidth="3" strokeLinecap="round" opacity=".65" />
    </svg>
  );
}

export function JamShelf({ days, today, past = false }: { days: Record<string, number>; today: string; past?: boolean }) {
  const { count, next, jars } = collection(days, today);
  const [index, select] = useState<number | null>(null);
  const jar = index === null ? next : jars[index];
  return (
    <section className="st-card grid gap-2" aria-label="이달의 잼 수집장">
      <div className="flex items-center justify-between">
        <h2 className="st-h">{Number(today.slice(5, 7))}월의 잼 수집장</h2>
        <span className="st-small">공부한 날 {count}일</span>
      </div>
      <div className="grid grid-cols-7">
        {jars.map((j, i) => (
          <button key={j.day} type="button" className="st-jar" aria-pressed={index === i}
            aria-label={j.name + "잼 " + (j.date ? "획득" : j.day + "일에 열림")}
            onClick={() => select(index === i ? null : i)}>
            <Jar color={j.color} filled={!!j.date} />
            {j.date ? j.name : j.day + "일"}
          </button>
        ))}
      </div>
      <p className="st-small" aria-live="polite">
        {jar?.date ? `${jar.date.slice(5).replace("-", "월 ")}일에 ${jar.name}잼을 모았어요.` :
          past && jar ? `${jar.name}잼은 ${jar.day}일을 공부하면 열리는 잼이에요.` :
          jar ? `${jar.day - count}일 더 공부하면 ${jar.name}잼이 열려요. 하루 한 판이면 돼요.` :
          "일곱 가지 맛을 다 모았어요! 다음 달에 새 수집장이 열려요."}
      </p>
    </section>
  );
}
