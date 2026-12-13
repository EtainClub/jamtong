import Link from "next/link";

import { Jamtongi } from "./Jamtongi";

/**
 * 홈에서 잼공으로 가는 문(docs/daily-study.md §8.4). 정원 문 바로 위에 둔다.
 * 정보 화면에는 작은 진입로만 — 잼공 번들은 여기서 내려받지 않는다.
 */
export function StudyHomeCard() {
  return (
    <Link
      href="/study"
      className="mt-9 flex items-center gap-3 rounded-card border border-stone bg-canvas px-4 py-3.5 transition-colors hover:border-graphite"
    >
      <Jamtongi mood="cheer" size={44} />
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold leading-snug text-ink">잼공 · 오늘의 한 판</span>
        <span className="mt-1 block text-[12px] leading-relaxed text-smoke">
          O/X 세 문제로 가볍게 시작해요. 근거를 확인하고 나만의 잼 수집장도 채워 보세요.
        </span>
      </span>
      <span aria-hidden="true" className="shrink-0 text-[13px] text-ash">
        →
      </span>
    </Link>
  );
}
