"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  useVisualState,
  type SceneId,
  type VisualState,
} from "./store";

/**
 * VisualState ↔ URL 양방향 동기화. **단일 지점**이다.
 *
 * 설계서 36장의 공유 기능 전체가 여기에 의존하므로, URL을 읽거나 쓰는 코드는
 * 이 파일 밖에 두지 않는다. (검토 문서 5.3 — shareSnapshot 컬렉션 대신 URL만 쓴다)
 *
 *   /achievement/arctic-route?scene=route&t=0.42&route=nsr&panel=evidence&claim=claim-days
 */

const SCENES: SceneId[] = [
  "hero",
  "route",
  "compare",
  "land",
  "flow",
  "series",
  "relations",
  "counterpoint",
  "reactions",
  "outlook",
  "timeline",
  "shorts",
  "share",
];

function readFromParams(params: URLSearchParams): Partial<VisualState> {
  const patch: Partial<VisualState> = {};

  /*
   * 보기 방식. easy가 기본이므로 URL에는 full일 때만 실린다.
   *
   * ★ 파라미터가 없으면 easy로 **되돌린다**. 비워 두면 안 된다.
   *   스토어는 업적 사이를 건너 살아 있어서, 앞 업적에서 원문 보기를 켜 두면
   *   다음 업적도 원문으로 열렸다. 업적을 새로 열 때는 늘 쉬운 설명부터다.
   */
  const view = params.get("view");
  patch.viewMode = view === "full" ? "full" : "easy";

  const scene = params.get("scene");
  if (scene && (SCENES as string[]).includes(scene)) patch.sceneId = scene as SceneId;

  const t = params.get("t");
  if (t !== null) {
    const n = Number(t);
    if (Number.isFinite(n)) patch.motionProgress = Math.min(1, Math.max(0, n));
  }

  const route = params.get("route");
  if (route) patch.activeRouteId = route;

  const cursor = params.get("at");
  if (cursor) patch.timelineCursor = cursor;

  const focus = params.get("focus");
  if (focus) patch.focusedEntityId = focus;

  const scenario = params.get("sc");
  if (scenario) patch.activeScenarioId = scenario;

  const panel = params.get("panel");
  if (panel === "evidence") patch.openPanel = "evidence";

  const claim = params.get("claim");
  if (claim) patch.selectedClaimId = claim;

  return patch;
}

function writeToParams(state: VisualState): string {
  const p = new URLSearchParams();
  if (state.viewMode === "full") p.set("view", "full");
  if (state.sceneId !== "hero") p.set("scene", state.sceneId);
  if (state.motionProgress > 0) p.set("t", state.motionProgress.toFixed(3));
  if (state.activeRouteId !== "nsr") p.set("route", state.activeRouteId);
  if (state.timelineCursor) p.set("at", state.timelineCursor);
  if (state.activeScenarioId) p.set("sc", state.activeScenarioId);
  if (state.focusedEntityId) p.set("focus", state.focusedEntityId);
  if (state.openPanel) p.set("panel", state.openPanel);
  if (state.selectedClaimId) p.set("claim", state.selectedClaimId);
  return p.toString();
}

/** 스토리 페이지에서 한 번만 마운트한다. */
export function useUrlSync(achievementId: string) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hydrated = useRef(false);
  const lastWritten = useRef<string | null>(null);
  const frame = useRef<number | null>(null);

  // URL → 상태 (최초 1회. 공유 링크로 들어온 사용자를 그 상태로 복원한다)
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    const initial = readFromParams(new URLSearchParams(searchParams.toString()));
    useVisualState.getState().hydrate({ achievementId, ...initial });
    // 원문/쉬운 보기 전환으로 섹션이 교체된 뒤 공유 링크의 위치를 찾는다.
    if (initial.sceneId === "shorts") {
      requestAnimationFrame(() => {
        document.querySelector('[data-scene="shorts"]')?.scrollIntoView({ block: "start", behavior: "instant" });
      });
    }
  }, [achievementId, searchParams]);

  // 상태 → URL (드래그 중에는 rAF로 묶어 히스토리 폭주를 막는다)
  useEffect(() => {
    return useVisualState.subscribe((state) => {
      if (!hydrated.current) return;
      const qs = writeToParams(state);
      if (qs === lastWritten.current) return;

      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        lastWritten.current = qs;
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    });
  }, [router, pathname]);
}

/**
 * 현재 화면 상태를 그대로 담은 공유용 절대 URL.
 *
 * `/achievement/<slug>`가 아니라 `/s/<slug>`로 내보낸다. 카드가 공유된 상태를
 * 비추려면 쿼리를 읽는 자리를 지나야 하는데, 업적 페이지는 빌드 때 구워 둔
 * 정적 페이지라 쿼리를 읽을 수 없다. `/s`는 그 한 가지 일만 하는 가벼운
 * 주소이고, 링크를 연 사람은 브라우저에서 곧장 원래 주소로 옮겨진다.
 * (`src/app/s/[slug]/page.tsx`)
 *
 * 상태는 같은 함수가 직렬화한다 — 주소가 둘이어도 규약은 하나다.
 */
export function buildShareUrl(origin: string, pathname: string, state: VisualState): string {
  const qs = writeToParams(state);
  const shared = pathname.replace(/^\/achievement\//, "/s/");
  return qs ? `${origin}${shared}?${qs}` : `${origin}${shared}`;
}
