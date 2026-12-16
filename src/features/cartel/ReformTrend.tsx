import Link from "next/link";
import { GOV_START, OPEN_CARTELS, cartelProgress, countProgress } from "@/content/cartels";
import { completionTrend } from "./trend";
import { CompletionChart } from "./CompletionChart";

export function ReformTrend({ overview = false }: { overview?: boolean }) {
  const actions = OPEN_CARTELS.flatMap((cartel) =>
    cartelProgress(cartel).map(({ id, title, status, date, datePrecision }) => ({
      id, title, status, date, datePrecision, slug: cartel.slug, name: cartel.name,
    })),
  );
  const count = countProgress(actions);
  const months = completionTrend(GOV_START, actions);
  if (!count.total) return null;

  return (
    <section id="reform" className="mt-4 scroll-mt-20 rounded-card border border-stone bg-taupe p-4">
      <h2 className="text-[15px] font-bold text-ink">개혁 진행 현황 · 카르텔 대응</h2>
      <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
        <strong className="tabular text-3xl tracking-tight text-navy">
          {((count.done / count.total) * 100).toFixed(1)}%
        </strong>
        <span className="tabular text-[13px] font-semibold text-ink">
          조치 {count.total}건 중 {count.done}건 완료
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-smoke">
        잼통이 기록한 {OPEN_CARTELS.length}개 분야의 조치 기준입니다. 추진 중 {count.ongoing}건과
        계획 {count.planned}건도 전체에 포함합니다.
      </p>
      {months.length > 0 && <CompletionChart months={months} />}
      <p className="mt-3 border-t border-stone pt-3 text-xs leading-relaxed text-smoke">
        법 시행이나 제재 처분 등을 한 건씩 셉니다. 카르텔 해소 효과나 정부 전체의 개혁 달성률을 뜻하지 않습니다.
        {months.at(-1)?.cumulative !== count.done && count.done > 0 && " 완료 월이 불분명한 조치는 그래프에서 제외합니다."}
      </p>
      {!overview && (
        <Link href="/cartel#ct-overview" className="mt-3 inline-block text-[13px] font-semibold text-navy">
          분야별 진행 상황과 근거 보기 →
        </Link>
      )}
    </section>
  );
}
