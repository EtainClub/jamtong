import Image from "next/image";
import type { Achievement } from "@/content/schema";
import { aiTop3Story, type WebtoonPanel } from "@/content/stories/ai-top3";
import { arcticRouteStory } from "@/content/stories/arctic-route";
import { exportSurplusStory } from "@/content/stories/export-surplus";
import { housingStory } from "@/content/stories/housing-stabilization";
import { inboundTourismStory } from "@/content/stories/inbound-tourism";
import { nuclearSubmarineStory } from "@/content/stories/nuclear-submarine";
import { oilSupplyStory } from "@/content/stories/oil-supply";
import { stockMarketStory } from "@/content/stories/stock-market";
import { youthFutureSavingsStory } from "@/content/stories/youth-future-savings";
import { EvidenceButton } from "@/features/evidence/EvidenceButton";

const stories = new Map<string, {
  title: string;
  cover: number;
  note: string;
  panels: WebtoonPanel[];
  evidence: string[][];
  sources?: { label: string; url: string }[];
}>([
  ["ai-top3", aiTop3Story],
  ["arctic-route", arcticRouteStory],
  ["export-surplus", exportSurplusStory],
  ["youth-future-savings", youthFutureSavingsStory],
  ["oil-supply", oilSupplyStory],
  ["housing-stabilization", housingStory],
  ["inbound-tourism", inboundTourismStory],
  ["stock-market", stockMarketStory],
  ["nuclear-submarine", nuclearSubmarineStory],
]);

const art = (slug: string, image: number) => `/images/webtoons/${slug}/${image}.webp`;

function Panel({ panel, slug }: { panel: WebtoonPanel; slug: string }) {
  const { image, alt, scene, before, speech, after, impact, closing } = panel;
  return (
    <figure className={scene ? "mt-20 first:mt-0" : "mt-12"}>
      {scene && (
        <p className="mb-6 border-l-4 border-amber-300 pl-3 text-sm font-bold text-amber-200">
          {scene}
        </p>
      )}
      {before && <p className="mb-6 max-w-[90%] whitespace-pre-line">{before}</p>}
      <Image src={art(slug, image)} alt={alt} width={358} height={358} unoptimized className="w-full" />
      {speech && (
        <p className="relative mx-auto -mt-9 w-fit max-w-[91%] rounded-[50%/36%] border-2 border-black bg-white px-6 py-4 text-center font-bold leading-snug text-black shadow-[3px_4px_0_black] before:absolute before:-top-4 before:left-[55%] before:h-4 before:w-5 before:bg-white before:[clip-path:polygon(0_0,100%_100%,35%_100%)]">
          {speech}
        </p>
      )}
      {closing && <p className="mt-6 ml-auto max-w-[90%]">{closing}</p>}
      {impact && (
        <p className="mt-6 -rotate-2 whitespace-pre-line text-center text-[clamp(1.45rem,6vw,2rem)] leading-tight font-black tracking-tight text-amber-300 italic">
          {impact}
        </p>
      )}
      {after && <p className="mt-6 ml-auto max-w-[90%] whitespace-pre-line">{after}</p>}
    </figure>
  );
}

export function StorySection({ achievement, embedded = false }: { achievement: Achievement; embedded?: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  const { slug } = achievement;
  const story = stories.get(slug);
  if (!story) return null;

  return (
    <section aria-labelledby="story-heading" className={embedded ? "mb-8" : "mx-auto my-8 max-w-5xl px-5"}>
      <Heading id="story-heading" className="scroll-mt-20 mb-3 text-xl font-semibold text-ink">웹툰</Heading>
      <details className="group overflow-hidden rounded-card bg-[#101626] text-white">
        <summary className="relative isolate flex min-h-60 cursor-pointer list-none flex-col justify-end gap-3 p-5 focus-visible:outline-2 focus-visible:-outline-offset-4 sm:p-8 [&::-webkit-details-marker]:hidden">
          <Image src={art(slug, story.cover)} alt="" fill unoptimized className="-z-20 object-cover object-[center_33%] sm:left-auto! sm:w-1/2!" />
          <span className="absolute inset-0 -z-10 bg-linear-to-t from-[#101626] via-[#101626]/60 to-transparent sm:bg-linear-to-r sm:from-[#101626] sm:from-50% sm:via-transparent sm:via-80%" />
          <span className="text-sm font-bold text-amber-200">정책 웹툰 · {story.panels.length}컷</span>
          <span className="whitespace-pre-line break-keep text-[clamp(1.4rem,7vw,1.875rem)] leading-tight font-black tracking-tight sm:text-4xl">{story.title}</span>
          <span className="w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-black">
            <span className="group-open:hidden">웹툰 보기 ↓</span>
            <span className="hidden group-open:inline">웹툰 접기 ↑</span>
          </span>
        </summary>
        <div className="mx-auto max-w-[460px] break-keep px-4 pb-12 sm:px-6">
          <p className="border-t border-white/20 py-8 text-sm leading-relaxed text-slate-300">
            {story.note}
          </p>
          <div className="text-[17px] leading-relaxed font-medium">
            {story.panels.map((panel) => <Panel key={panel.image} panel={panel} slug={slug} />)}
          </div>
          <p className="mt-12 text-center text-sm font-bold">끝</p>
        </div>
        <div className="bg-taupe px-5 py-6 text-ink">
          <h3 className="mb-3 font-bold">웹툰 속 정책 근거</h3>
          <div className="flex flex-wrap gap-2">
            {story.evidence.map(([claimId, label]) => {
              const claim = achievement.claims.find((item) => item.id === claimId);
              return claim && <EvidenceButton key={claimId} claimId={claimId} label={label} count={claim.sourceIds.length} />;
            })}
          </div>
          {story.sources?.map(({ label, url }) => (
            <a key={url} href={url} className="mt-3 block text-sm text-navy underline underline-offset-4">
              {label}
            </a>
          ))}
        </div>
      </details>
    </section>
  );
}
