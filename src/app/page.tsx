import { ReformTrend } from "@/features/cartel/ReformTrend";
import type { Metadata } from "next";

import { ACHIEVEMENT_CARDS, byRecency, getPublishedAchievements } from "@/content/achievements";
import { ACHIEVEMENT_HEROES } from "@/content/achievements/heroes";
import { MILESTONES, ALL_CLAIMS, ALL_SOURCES } from "@/content/milestones";
import { findScene, validateMilestones } from "@/content/schema";
import { AppTopBar } from "@/features/app/AppTopBar";
import { BottomNav } from "@/features/app/BottomNav";
import { HomeFeed, type HeroSlide, type LifeCard, type WatchCard } from "@/features/home/HomeFeed";
import { PLEDGES, totalCount } from "@/content/pledges";
import { TASKS, sumCounts } from "@/content/tasks";

import { EvidenceDrawer } from "@/features/evidence/EvidenceDrawer";
import { withArchives } from "@/content/source-archive";
import { conceptCards } from "@/lib/wiki/load";
import { JsonLd, webSiteLd } from "@/lib/seo/jsonld";

/**
 * 홈 — 모바일 앱 화면.
 *
 * 대부분의 방문자가 휴대폰으로 들어온다고 보고 짠다. 데스크탑에서는 같은
 * 화면을 가운데 세운다. 넓은 화면용 레이아웃을 따로 만들면 두 벌을 관리하게 되고,
 * 정작 대다수가 쓰는 쪽이 부실해진다.
 */

const HERO_IMAGES = ACHIEVEMENT_HEROES;

/**
 * 지금 살펴볼 일 — 2027년 예산(2026년 12월 2일 국회 확정).
 *
 * 숫자는 policy:budget-2027의 claim-passed-total과 같다. 법정기한(12월 2일)까지는 정부안 카드였고,
 * 확정 뒤 문구를 바꿔 다시 올렸다.
 * ★ 예산 연도가 시작되고 한 달이 지나면 빌드가 이 카드를 넘기지 않는다 — 내리는 것을 잊는 실수를 막는다.
 */
const BUDGET_SHOW_UNTIL = "2027-01-31";
const BUDGET_WATCH: WatchCard = {
  tag: "국회 확정",
  title: "2027년 예산",
  status: "확정 예산",
  summary: "총지출 825조 원. 정부안보다 4조 1천억 원 늘었고, 올해 본예산보다 13.3% 많습니다.",
  deadlineLabel: "2026년 12월 2일 국회 본회의 의결",
  links: [
    { href: "/wiki/policy/budget-2027", label: "예산 팩트" },
    { href: "/words/budget-speech-2027", label: "시정연설 원문" },
  ],
};

/** 히어로 첫 장에 세우는 메인 업적. 2027-01-01 2차 공공기관 지방이전으로 바꿨다. */
const MAIN_HERO = "agency-relocation";

/*
 * 제목과 설명은 layout.tsx의 기본값을 그대로 쓴다. 홈에서 한 번 더 적으면
 * 두 곳이 갈라진다. 다만 정본 주소는 여기서 못 박는다 — 홈은 여러 경로로
 * 닿는 자리다.
 */
export const metadata: Metadata = {
  /*
   * alternates는 레이아웃 것을 통째로 덮는다. RSS 안내는 홈에서 찾으므로
   * 여기에 다시 적는다.
   */
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: "이재명 업적 위키" }] },
  },
};

export default function Home() {
  const published = getPublishedAchievements();
  /*
   * 히어로에는 콘텐츠가 featured로 표시한 것만 세운다. 스물 몇 장을 스와이프로
   * 넘기게 할 수 없고, 화면이 임의로 고르면 "왜 이것들인가"에 답할 수 없다.
   * 하나도 표시되지 않은 경우에만 앞에서 다섯을 세운다 — 첫 화면이 비면 안 된다.
   *
   * 2차 공공기관 지방이전을 메인 업적으로 첫 장에 두고, 나머지는 최근 순으로 보여준다.
   */
  const byNewest = published.slice().sort(byRecency);
  const featured = byNewest.filter((a) => a.featured);
  const stories = (featured.length > 0 ? featured : byNewest.slice(0, 5)).sort(
    (a, b) => Number(b.slug === MAIN_HERO) - Number(a.slug === MAIN_HERO) || byRecency(a, b),
  );

  const errors = validateMilestones({
    milestones: MILESTONES,
    claims: ALL_CLAIMS,
    sources: ALL_SOURCES,
  });
  if (errors.length > 0) {
    throw new Error(`성과 카드 검증 실패:\n${errors.join("\n")}`);
  }

  const achievementSlides: HeroSlide[] = stories.map((achievement) => {
    const map = findScene(achievement, "route-map");
    const headline =
      achievement.keyNumbers.find((k) => k.id === achievement.headlineKeyNumberId) ??
      achievement.keyNumbers[0];

    return {
      id: achievement.id,
      kicker: achievement.kicker,
      tag: achievement.title,
      title: achievement.subtitle,
      subtitle: achievement.summary.split(". ")[0] + ".",
      href: `/achievement/${achievement.slug}`,
      /* 숫자만 띄우면 "27"이 개월인지 명인지 읽히지 않는다. 단위까지 붙인다. */
      note: map
        ? "직접 움직여보기"
        : headline && [headline.prefix, `${headline.value}${headline.unit ?? ""}`].filter(Boolean).join(" "),
      image: HERO_IMAGES[achievement.slug],
    };
  });

  /*
   * 히어로는 공개된 업적만 세운다.
   *
   * 예전에는 자리가 빈다고 세부 성과 카드로 채웠다. 그러면 업적과 성과가 같은
   * 층에 놓여 무엇이 단위인지 보이지 않는다. 바로 아래 업적 줄이 전체를 보이고,
   * 세부 성과는 그 아래에 소속을 밝혀 따로 둔다.
   */
  const slides = achievementSlides;

  /*
   * 생활에서 들어오는 문. 숫자를 싣지 않는다 — 대표 숫자를 고르는 순간
   * 그 업적의 가장 좋은 쪽만 앞에 서게 된다(주식은 고점이 대표 숫자다).
   */
  const lifeCards: LifeCard[] = byNewest
    .filter((a) => a.lifeQuestion)
    .map((a) => ({
      id: a.id,
      question: a.lifeQuestion!,
      title: a.title,
      subtitle: a.subtitle,
      href: `/achievement/${a.slug}`,
    }));
  const totalPublished = published.length;

  const topics = MILESTONES.filter((a) => a.status !== "planned");

  return (
    <>
      <JsonLd data={webSiteLd()} />

      <AppTopBar />

      <main id="main" className="mx-auto w-full max-w-[560px] flex-1 px-4 pb-8">
        {/*
          * 화면에서는 상단 바의 이름이 이 자리를 대신한다. 그래도 문서에는
          * h1이 있어야 한다 — 검색엔진과 스크린리더는 이 페이지가 무엇인지를
          * 거기서 읽는다. 홈에만 h1이 없었다.
          */}
        <h1 className="sr-only">
          이재명 업적 위키 — 업적·언행·위키를 근거와 함께 봅니다
        </h1>

        <HomeFeed
          trend={<ReformTrend />}
          slides={slides}
          lifeCards={lifeCards}
          achievements={ACHIEVEMENT_CARDS}
          topics={topics}
          totalPublished={totalPublished}
          wikiConcepts={conceptCards()}
          claims={ALL_CLAIMS}
          pledges={{ count: totalCount(), pledges: PLEDGES.length }}
          tasks={sumCounts(TASKS)}
          watch={new Date().toISOString().slice(0, 10) <= BUDGET_SHOW_UNTIL ? BUDGET_WATCH : undefined}
        />
      </main>

      <BottomNav />
      <EvidenceDrawer claims={ALL_CLAIMS} sources={withArchives(ALL_SOURCES)} />
    </>
  );
}
