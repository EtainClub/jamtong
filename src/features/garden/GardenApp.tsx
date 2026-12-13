"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { useAuth } from "@/lib/firebase/auth";
import { loadGarden, saveGarden } from "@/lib/firebase/garden";
import { loadCounter, type Counter } from "@/lib/firebase/ilchon";
import { loadTodayRaids } from "@/lib/firebase/raid";

import styles from "./garden.module.css";
import { GardenScenery } from "./GardenArt";
import { gardenFeedback, leaveGardenSound, restoreGardenSound, savedGardenSound, setGardenSound, setGardenTrack } from "./feedback";

import { Beds } from "./Beds";
import { CoachQuest, TabTip } from "./GardenCoach";
import { coachStep } from "./coach";
import { GardenCards } from "./GardenCards";
import { GardenGuide } from "./GardenGuide";
import { GardenNav, SegmentSwitch } from "./GardenNav";
import { FlowerBed } from "./FlowerBed";
import { Greenhouse } from "./Greenhouse";
import { GardenHome } from "./home/GardenHome";
import { IlchonTab } from "./ilchon/IlchonTab";
import { ilchonNews, useIlchonLive, useOwnerIlchon, useRoomLines } from "./ilchon/live";
import { defaultNav, homeNews, navOf, SEGMENTS, TABS, type GardenTab, type Nav, type NewsItem, type Place, type Segment } from "./nav";
import { TitleChips, Toast } from "./parts";
import { PlazaView } from "./PlazaView";
import { HOME_RAID_REFRESH } from "./raid/rules";
import { raidGapWindow, raidPhase, type RaidWave } from "./rules";
import { bloomBonus, caresFor, formatLeft, isMeteor, isRaining, josa, kstDay, kstDayNumber, nextMeteor, nextMonsoon, nextRain, PUBLIC_ID, TITLE_ORDER, titleLabel, titleLevels, type TitleId } from "./rules";
import { ShareCard } from "./ShareCard";
import { GardenShareButton } from "./GardenShareButton";
import { takeInviteParam, useInvite } from "./invite";
import { useKeyCleanup } from "./room/keyCleanup";
import { useShare } from "./share";
import { Shop } from "./shop/Shop";
import { VisitView } from "./VisitView";
import { ANCHOR_RE, PHOTO_ID } from "./album/rules";
import { usePhotoSync } from "./album/useAlbumRemote";
import { CLIP_EVENT, SNAP_EVENT } from "./album/ClipLink";
import { requestSlot } from "./slot/pending";
import { takeSnap, type SnapClip } from "./album/snap";
import { BASKET_MAX, useGarden, type GardenData } from "./store";
import type { Leaf, Species } from "./types";
import { Neighbors } from "./Neighbors";
import { bookTitleInput } from "./room/library";
import { useBlooms } from "./useBlooms";
import { usePlaza } from "./usePlaza";
import { installChipScroll } from "./chipScroll";
import { cameFromStudy, clearFromStudy } from "@/features/study/fromStudy";
import { readLocalStudy } from "@/features/study/store";
import { DEC3_PATH, SPECIAL_DAY_JAM, specialDayKey, specialDayUnits, specialEarned } from "@/content/study/dec3";
import { BOX_DAYS } from "@/features/study/rules";

/**
 * 잼통 정원. 설계는 docs/garden-game.md §3 (B안 MVP), 화면 구조는 docs/garden-miniroom.md §3.
 *
 * 품종표는 서버가 콘텐츠에서 만들어 넘겨 준다. 정원 상태는 이 브라우저에 먼저
 * 쌓이고, 계정이 있으면 Firestore로 따라간다. 광장은 모두가 함께 본다.
 *
 * 하단 탭 다섯(방·텃밭·광장·상점·1촌)과 탭 안의 칸은 nav.ts. 사이트 하단 탭 대신
 * 정원 하단 탭을 그리고(app/garden/page.tsx), 위쪽 바에 "← 잼통"과 잼 지갑을 둔다.
 */

const SAVE_DELAY = 2_000;

export function GardenApp({
  catalog,
  leaves,
}: {
  catalog: Species[];
  leaves: Leaf[];
}) {
  const byId = useMemo(() => new Map(catalog.map((s) => [s.id, s])), [catalog]);
  const data = useGarden((s) => s.data);
  const [now, setNow] = useState(() => Date.now());
  // "같이 잡자" 링크(/garden?tab=plaza)로 왔으면 그 자리부터. 옛 탭 이름도 받는다(nav.ts의 navOf).
  // 없으면 null로 두고, 정원을 연 뒤에 정한다(아래 defaultNav). 첫 렌더는 "여는 중"만 그리므로 서버 렌더와 어긋나지 않는다.
  const [nav, setNav] = useState<Nav | null>(() => {
    if (typeof window === "undefined") return null;
    return navOf(new URL(window.location.href).searchParams.get("tab"));
  });
  // 켜 두었던 소리. 첫 렌더는 "여는 중"만 그리므로 서버 렌더와 어긋나지 않는다.
  const [sound, setSound] = useState(() => typeof window !== "undefined" && savedGardenSound());
  const [showShare, setShowShare] = useState(false);
  /** 열린 안내의 절. null이면 닫힘. */
  const [guide, setGuide] = useState<string | null>(null);
  /** 그림 카드 안내. "? 안내"는 이것부터 연다 — 글 안내는 그 안의 "자세한 규칙"으로. */
  const [cards, setCards] = useState(false);
  const openGuide = useCallback((section = "loop") => {
    gardenFeedback("tap");
    setCards(false);
    setGuide(section);
  }, []);
  const openCards = useCallback(() => {
    gardenFeedback("tap");
    setGuide(null);
    setCards(true);
  }, []);
  // 친구 정원 링크(/garden?visit=<공개id>)로 왔으면 그 정원부터 보인다.
  // 첫 렌더는 데이터가 없어 "여는 중"만 그리므로, 서버 렌더와 어긋나지 않는다.
  const [visit, setVisit] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const id = new URL(window.location.href).searchParams.get("visit");
    return id && PUBLIC_ID.test(id) ? id : null;
  });
  // 사진 링크(/g/<공개id>/p/<사진id> → ?visit=…&photo=<사진id>)로 왔으면 그 방의 사진첩을 그 한 장으로 연다.
  const [photo, setPhoto] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const id = new URL(window.location.href).searchParams.get("photo");
    return id && PHOTO_ID.test(id) ? id : null;
  });
  const leaveVisit = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete("visit");
    url.searchParams.delete("photo");
    window.history.replaceState(null, "", url.pathname + url.search);
    setVisit(null);
    setPhoto(null);
  }, []);
  /** 다른 방으로 간다(마실 — 1촌 목록·방명록 이름·아무 방이나·명패). */
  const visitRoom = useCallback((gid: string) => {
    if (!PUBLIC_ID.test(gid)) return;
    const url = new URL(window.location.href);
    if (url.searchParams.has("photo")) {
      url.searchParams.delete("photo");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
    setPhoto(null);
    setVisit(gid);
    window.scrollTo({ top: 0 });
  }, []);
  /** 자리(탭이나 칸)로 간다. 놀러 간 중이면 내 정원으로 돌아온다. */
  const go = useCallback(
    (place: Place) => {
      const next = navOf(place);
      if (!next) return;
      if (visit) leaveVisit();
      setNav(next);
      window.scrollTo({ top: 0 });
    },
    [visit, leaveVisit],
  );

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { ready, configured, ensureUser, user } = useAuth();
  const uid = user?.uid ?? null;
  const plaza = usePlaza(uid, now);
  const flowers = useBlooms(uid);

  const say = useCallback((text: string) => {
    setToast(text);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const toggleSound = () => {
    const on = !sound;
    setSound(on);
    setGardenSound(on);
    if (on) say("♪ 음악을 켰어요 · 무음 모드에서는 들리지 않아요");
  };

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    leaveGardenSound();
  }, []);

  // 칩 줄을 데스크톱 휠·끌기로도 넘긴다(chipScroll.ts).
  useEffect(() => installChipScroll(), []);

  // 브라우저가 자동 재생을 막으므로 켜 두었어도 실제 소리는 첫 터치 때 난다.
  useEffect(() => {
    restoreGardenSound();
  }, []);

  useEffect(() => {
    const failed = () => say("음원을 불러오지 못했어요. 음악을 껐다 켜서 다시 시도해 주세요.");
    window.addEventListener("garden-music-error", failed);
    return () => window.removeEventListener("garden-music-error", failed);
  }, [say]);

  // 내 방 음악. 남의 방에 있는 동안은 VisitView가 그 방의 곡을 틀고, 돌아오면 여기서 내 곡으로 되돌린다.
  const myBgm = useGarden((s) => s.data?.room.bgm);
  useEffect(() => {
    if (myBgm && !visit) setGardenTrack(myBgm);
  }, [myBgm, visit]);

  // 시계. 성장·상점·단비가 모두 이 값으로 그려진다.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(id);
  }, []);

  // 사이트 페이지의 "📷 사진첩에 담기"(/garden?tab=album&clip=<앵커>)로 왔으면 사진첩의 담기 시트를 연다.
  // 첫 렌더는 "여는 중"만 그리므로 서버 렌더와 어긋나지 않는다. 주소에서는 아래 정원 열기에서 지운다.
  const [clip, setClip] = useState<string | SnapClip | null>(() => {
    if (typeof window === "undefined") return null;
    const a = new URL(window.location.href).searchParams.get("clip");
    return a && ANCHOR_RE.test(a) && !a.startsWith("m:") ? a : null;
  });
  const clipDone = useCallback(() => setClip(null), []);
  // 정원 안(카툰 시트)에서 담기 — 사진첩 칸으로 옮겨 담기 시트를 연다.
  useEffect(() => {
    const on = (e: Event) => {
      const a = (e as CustomEvent<string>).detail;
      if (typeof a !== "string" || !ANCHOR_RE.test(a)) return;
      if (visit) leaveVisit();
      setNav(navOf("album"));
      setClip(a);
      window.scrollTo({ top: 0 });
    };
    // 내 방·내 텃밭의 「📸 찍기」 — 누른 그 순간의 배치를 찍는다(album/snap.ts).
    const onSnap = (e: Event) => {
      const kind = (e as CustomEvent<string>).detail;
      const d = useGarden.getState().data;
      if ((kind !== "room" && kind !== "yard") || !d) return;
      const shot = takeSnap(kind, d, Date.now());
      if (visit) leaveVisit();
      setNav(navOf("album"));
      setClip(shot);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener(CLIP_EVENT, on);
    window.addEventListener(SNAP_EVENT, onSnap);
    return () => {
      window.removeEventListener(CLIP_EVENT, on);
      window.removeEventListener(SNAP_EVENT, onSnap);
    };
  }, [visit, leaveVisit]);

  // 정원을 연다. 원본 페이지의 "씨앗 받기"로 왔으면 그 품종을 기억해 둔다.
  const gift = useRef<string | null>(null);
  const perks = useRef<{ quiz: string | null; study: string | null; spin: "seed" | "room" | null }>({ quiz: null, study: null, spin: null });
  // 잼공 판 끝 선물로 왔는가(study/fromStudy.ts) — 「잼공으로 돌아가기」를 띄운다. 첫 렌더는 "여는 중"이라 서버 렌더와 어긋나지 않는다.
  const [fromStudy, setFromStudy] = useState(() => typeof window !== "undefined" && cameFromStudy());
  const inviteIn = useRef<string | null>(null);
  const specialIn = useRef(false);
  const specialChecked = useRef(false);
  useEffect(() => {
    useGarden.getState().boot(catalog);
    // 개발 모드는 효과를 두 번 돌린다. 두 번째에는 주소에서 이미 지워져 null이므로 덮지 않는다.
    const invited = takeInviteParam();
    if (invited) inviteIn.current = invited;
    const url = new URL(window.location.href);
    // 탭은 처음 한 번만 따른다. 주소에 남기면 새로고침해도 그 탭으로 돌아간다.
    if (url.searchParams.has("tab") || url.searchParams.has("clip")) {
      url.searchParams.delete("tab");
      url.searchParams.delete("clip");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
    // 원본 페이지에서 가져온 것 — 씨앗(gift), 확인 문제 정답 선물(quiz), 잼공 하루 목표의 잼(study). 받고 나면 주소에서 지운다.
    const id = url.searchParams.get("gift");
    const quiz = url.searchParams.get("quiz");
    const study = url.searchParams.get("study");
    const spin = url.searchParams.get("spin");
    // 잼공 스페셜 배움길 보상으로 왔는가 — 값으로 무엇을 주지 않는다(줄 것은 잼공 기록으로 셈한다). 방으로 데려가기만 한다.
    if (url.searchParams.has("special")) {
      specialIn.current = true;
      url.searchParams.delete("special");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
    if (!id && !quiz && !study) return;
    for (const k of ["gift", "quiz", "study", "spin"]) url.searchParams.delete(k);
    window.history.replaceState(null, "", url.pathname + url.search);
    gift.current = id;
    perks.current = { quiz, study, spin: spin === "seed" || spin === "room" ? spin : null };
  }, [catalog]);

  // 계정. 광장에 흔적을 남기고 정원을 기기 사이로 옮기려면 있어야 한다.
  useEffect(() => {
    if (!ready || !configured) return;
    void ensureUser();
  }, [ready, configured, ensureUser]);

  // 동기화. 계정의 정원을 한 번 읽어 맞추고(store.link), 그 뒤로는 바뀔 때마다 늦춰서 쓴다.
  // 읽기 전에 쓰면 다른 기기에서 키운 정원을 이 기기의 빈 정원으로 덮는다.
  // 읽지 못했으면 쓰지도 않는다 — 계정 쪽 정원이 무엇인지 모르는 채로 덮게 된다.
  const [syncedFor, setSyncedFor] = useState<string | null>(null);
  const hasData = Boolean(data);
  useEffect(() => {
    if (!uid || !hasData) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let unsubscribe: (() => void) | null = null;
    let warned = false;

    const save = (snapshot: GardenData) =>
      saveGarden(uid, snapshot).catch((error) => {
        console.error("[garden] 정원을 계정에 저장하지 못했다", error);
        if (!warned && alive) say("정원을 계정에 저장하지 못했어요. 이 기기에는 남아 있어요");
        warned = true;
      });

    void (async () => {
      let remote: GardenData | null;
      try {
        remote = await loadGarden<GardenData>(uid);
      } catch (error) {
        console.error("[garden] 계정의 정원을 읽지 못했다", error);
        if (!alive) return;
        setSyncedFor(uid);
        say("계정의 정원을 불러오지 못했어요. 이번에는 이 기기에만 저장돼요");
        return;
      }
      if (!alive) return;
      const result = useGarden.getState().link(uid, remote);
      setSyncedFor(uid);
      const now = useGarden.getState().data;
      if (result === "local" && now) void save(now);
      unsubscribe = useGarden.subscribe((s) => {
        if (!s.data) return;
        if (timer) clearTimeout(timer);
        const snapshot = s.data;
        timer = setTimeout(() => void save(snapshot), SAVE_DELAY);
      });
    })();
    return () => {
      alive = false;
      unsubscribe?.();
      if (timer) clearTimeout(timer);
    };
  }, [uid, hasData, say]);

  // 계정과 맞추기 전에는 그리지 않는다. 그새 심은 것이 계정 정원에 덮여 사라지지 않게.
  const syncing = configured && (!ready || (uid !== null && syncedFor !== uid));

  // 연 것을 한 번 센다. 계정과 맞춘 뒤라야 "익은 밭"이 이 사람의 진짜 정원 기준이다.
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || !hasData || syncing) return;
    opened.current = true;
    const beds = useGarden.getState().data?.beds ?? [];
    const at = Date.now();
    track("garden_open", { ripe: beds.filter((p) => p && p.ripeAt <= at).length });
  }, [hasData, syncing]);

  // 선물 씨앗·정답 선물·잼공 잼은 계정과 맞춘 뒤에 준다(한 번씩). 먼저 주면 계정 정원에 덮여 사라진다.
  useEffect(() => {
    const id = gift.current;
    const { quiz, study, spin } = perks.current;
    if (!hasData || syncing) return;
    /*
     * 잼공 스페셜 배움길(「12·3 국민주권의 날」)의 가구 — 계정과 맞춘 뒤 한 번, 이 기기의 잼공 기록으로 마친 단원을 셈해
     * 아직 안 받은 것을 들인다(store.claimSpecialRewards). 주소(?special=)는 방으로 데려가는 표시일 뿐이다.
     */
    // 12월 3일에는 그날 마친 단원마다 가구를 한 개씩 더, 잼 123도(dec3.ts specialDayUnits).
    const { special, dayGift } = specialChecked.current
      ? { special: [], dayGift: null }
      : (() => {
          specialChecked.current = true;
          const studied = readLocalStudy();
          if (!studied) return { special: [], dayGift: null };
          const garden = useGarden.getState();
          const today = kstDay(Date.now());
          const units = specialDayUnits(DEC3_PATH, studied.boxes, today, BOX_DAYS);
          return {
            special: garden.claimSpecialRewards(specialEarned(DEC3_PATH, studied.boxes)),
            dayGift: units.length
              ? garden.claimSpecialDay(units.map((u) => ({ key: specialDayKey(DEC3_PATH, u, today), items: u.rewards })), SPECIAL_DAY_JAM)
              : null,
          };
        })();
    const toRoom = specialIn.current;
    specialIn.current = false;
    const dayGot = dayGift && dayGift.units > 0 ? dayGift : null;
    if (!id && !quiz && !study && special.length === 0 && !dayGot && !toRoom) return;
    gift.current = null;
    perks.current = { quiz: null, study: null, spin: null };
    const store = useGarden.getState();
    const lines: string[] = [];
    if (special.length > 0) {
      lines.push(`🕯️ 12·3 스페셜 배움길 선물 · ${special.map((f) => f.label).join(", ")} — 방 꾸미기 보관함에 넣었어요`);
      track("garden_special_reward", { n: special.length });
      gardenFeedback("reward");
    }
    if (dayGot) {
      lines.push(`🎉 12·3 국민주권의 날 기념 선물 · 단원 ${dayGot.units}개 — 가구 ${dayGot.items.length}개 더, 🍯 +${dayGot.jam}`);
      track("garden_special_day", { units: dayGot.units, n: dayGot.items.length, jam: dayGot.jam });
      gardenFeedback("reward");
    }
    if (toRoom) setNav(navOf("room"));
    const species = id ? catalog.find((s) => s.id === id) : undefined;
    if (species) lines.push(store.gift(species) ? `🌱 「${species.title}」 씨앗을 받았어요` : "이 씨앗은 이미 받았어요");
    if (quiz) {
      const got = store.claimQuizPrize(quiz);
      if (typeof got === "object") {
        lines.push(`🎁 정답 선물 · ${josa(got.label, "을를")} 받았어요(방 꾸미기 보관함)`);
        track("garden_quiz_prize", { item: got.id });
        gardenFeedback("reward");
      } else if (got === "done") lines.push("이 업적의 정답 선물은 이미 받았어요");
      else if (got === "full") lines.push("받을 수 있는 가구를 다 가지고 있어서 선물이 없어요");
    }
    if (study) {
      const got = store.claimStudyJam(study, spin ?? undefined);
      if (got) {
        const where = got.spin === "seed" ? "🌱 텃밭 씨앗 슬롯" : got.spin === "room" ? "🛋 방 꾸미기 슬롯" : null;
        lines.push(`📖 잼공 목표 채움 · 잼 +${got.jam}${where ? ` · ${where} 무료 한 번` : ""}`);
        if (spin && !got.spin) lines.push("무료 한 번은 이미 가득 쌓여 있어요");
        track("garden_study_jam", { jam: got.jam, spin: got.spin ?? "none" });
        gardenFeedback("reward");
        // 그 슬롯이 있는 칸으로 가서 바로 연다.
        if (got.spin) {
          setNav(navOf(got.spin === "seed" ? "beds" : "room"));
          requestSlot(got.spin);
        }
      } else lines.push("오늘 잼공 선물은 이미 받았어요");
    }
    // 받은 것을 한 번 알린다 — 정원을 연 직후 한 번뿐이다.
    if (lines.length) say(lines.join(" · "));
  }, [hasData, syncing, catalog, say]);

  // 칭호. 정원 기록에서 셈하므로 따로 저장하지 않는다. 계정과 맞춘 뒤의 단계를 기준으로, 오르면 알린다.
  const dex = data?.dex;
  const raids = data?.raids;
  const library = data?.library;
  const owned = data?.room.owned;
  const rareDex = data?.rareDex;
  const levels = useMemo(
    () => (dex && raids && library && owned ? titleLevels({ dex, raids, rareDex, ...bookTitleInput(library, owned) }) : null),
    [dex, raids, library, owned, rareDex],
  );
  const seenLevels = useRef<Record<TitleId, number> | null>(null);
  useEffect(() => {
    if (!levels || syncing) return;
    const before = seenLevels.current;
    seenLevels.current = levels;
    const up = before && TITLE_ORDER.find((id) => levels[id] > before[id]);
    if (!up) return;
    track("title_up", { title: up, level: levels[up] });
    gardenFeedback("reward");
    say(`🏅 새 칭호 · ${titleLabel(up, levels[up])}`);
  }, [levels, syncing, say]);

  useShare(uid, !syncing, now, say);
  usePhotoSync(uid, !syncing, say);
  useKeyCleanup(uid, !syncing, say);
  useInvite(uid, hasData && !syncing, inviteIn, catalog, say);

  // 1촌(docs/garden-miniroom.md §5). 받은 신청은 가볍게 지켜보고, 내 방의 1촌평·방명록·손님 수는 홈을 볼 때 읽는다.
  const knocks = useOwnerIlchon(uid, !syncing);
  const myGid = data?.share.on ? data.share.id : null;
  const onHome = !visit && nav?.tab === "room";
  const myLines = useRoomLines(myGid, Boolean(uid) && !syncing && onHome);
  const [counter, setCounter] = useState<{ gid: string; c: Counter } | null>(null);
  useEffect(() => {
    if (!myGid || !uid || syncing || !onHome) return;
    let alive = true;
    loadCounter(myGid, kstDayNumber(Date.now()))
      .then((c) => alive && setCounter({ gid: myGid, c }))
      .catch((error) => console.error("[ilchon] 손님 수를 읽지 못했다", error));
    return () => {
      alive = false;
    };
  }, [myGid, uid, syncing, onHome]);
  const friendRooms = useIlchonLive((s) => s.rooms);

  // 거대 잡초 소식(새 소식 칸). 홈은 광장 구독을 두지 않는다 — 홈을 볼 때 오늘 물결을 한 번 읽고(문서 id 범위 질의
  // 하나, 있는 물결 수만큼 읽기), HOME_RAID_REFRESH보다 자주 다시 읽지 않는다. 빈틈까지 남은 시간은 시계로 셈한다.
  const [homeRaid, setHomeRaid] = useState<{ day: number; at: number; wave: RaidWave | null } | null>(null);
  const raidDay = kstDayNumber(now);
  const raidStale = !homeRaid || homeRaid.day !== raidDay || now - homeRaid.at > HOME_RAID_REFRESH;
  useEffect(() => {
    if (!configured || !onHome || syncing || !raidStale) return;
    let alive = true;
    loadTodayRaids(raidDay)
      .then((list) => {
        const last = list.sort((a, b) => b.wave - a.wave)[0];
        if (alive) setHomeRaid({ day: raidDay, at: Date.now(), wave: last?.raid ?? null });
      })
      .catch((error) => console.error("[raid] 홈 소식용 거대 잡초를 읽지 못했다", error));
    return () => {
      alive = false;
    };
  }, [configured, onHome, syncing, raidStale, raidDay]);

  // 주소에 탭이 없었으면, 정원을 연 뒤 한 번 정한다 — 첫 수확 전이면 텃밭, 아니면 방(nav.ts의 defaultNav).
  // 렌더 중 상태 고치기(React 문서의 "이전 렌더의 정보 저장")라 한 번 더 그릴 뿐 효과를 돌지 않는다.
  if (nav === null && data && !syncing) setNav(defaultNav(Object.keys(data.dex).length > 0));

  if (!data || syncing || !nav) {
    return <p className="py-16 text-center text-[13px] text-smoke">정원을 여는 중…</p>;
  }

  // 품종표에 있는 업적만 센다. 콘텐츠에서 빠진 업적이나 규칙 점검용 문서는 보너스가 되지 않는다.
  const bloomed = catalog.filter((s) => caresFor(s) && flowers.blooms.get(s.id)?.bloomedAt).length;
  const ripe = data.beds.filter((p) => p && p.ripeAt <= now).length;
  const { tab, seg } = nav;
  const onTab = (t: GardenTab) => {
    if (visit) leaveVisit();
    setNav(t === tab && !visit ? nav : { tab: t, seg: SEGMENTS[t][0].id });
    window.scrollTo({ top: 0 });
  };
  const onSeg = (s: Segment) => setNav({ tab, seg: s });
  // 방·상점·1촌은 다이어리 속지 색, 텃밭·광장은 정원의 초록(§3.3).
  const paper = !visit && (tab === "room" || tab === "shop" || tab === "friends");
  const today = kstDay(now);
  const nectar = catalog.filter((s) => {
    const b = flowers.blooms.get(s.id);
    return caresFor(s) && b?.bloomedAt && (b.ownerUid === uid || b.ownerUid === "local") && !(data.nectar.day === today && data.nectar.taken.includes(s.id));
  }).length;
  const coach = <CoachQuest data={data} now={now} tab={seg} onGo={go} onGuide={openCards} />;
  // 상점은 퀘스트 카드가 이미 설명하고 있으면 팁을 미룬다. 둘이 겹쳐 쌓이지 않게.
  const tip = !(seg === "shop" && coachStep(data, now)) && <TabTip tab={seg} data={data} onGuide={openGuide} />;
  const title = visit ? "놀러 온 방" : tab === "room" ? `${data.nick}의 방` : TABS.find((t) => t.id === tab)?.label;
  // 1촌 소식(새 소식 칸). 1촌 방은 1촌 탭을 열었을 때 읽은 것을 쓴다 — 홈을 위해 따로 읽지 않는다.
  const freshGb = myLines.guestbook?.filter((l) => l.at > data.ilchon.seenGb && !l.hidden && !data.ilchon.blocked.some((b) => b.uid === l.uid)).length ?? 0;
  const latest = ilchonNews(data.ilchon.friends, friendRooms, byId)[0];
  const extra: NewsItem[] = [
    ...(knocks.length ? [{ key: "knocks", icon: "🤝", text: `1촌 신청 ${knocks.length}`, go: "friends" as const, goLabel: "1촌" }] : []),
    ...(freshGb ? [{ key: "guestbook", icon: "📮", text: `새 방명록 ${freshGb}`, go: "guestbook" as const, goLabel: "방명록" }] : []),
    ...(latest ? [{ key: "ilchon-news", icon: "🌿", text: `${latest.nick} — ${latest.text}`, go: "friends" as const, goLabel: "1촌" }] : []),
  ];

  return (
    <div className={`${styles.game} garden ${paper ? "is-paper" : ""} -mx-4 min-h-[70vh] rounded-t-3xl px-4 pb-28 text-ink`}>
      <div className="garden-topbar">
        <Link href="/" className="garden-back">← 잼통</Link>
        <p className="garden-topbar-title">{title}</p>
        <p key={data.jam} className="garden-wallet tabular-nums" aria-label={`잼 ${data.jam.toLocaleString()}`}>
          🍯 {data.jam.toLocaleString()}
        </p>
      </div>
      <div className="garden-toolbar">
        <div className="garden-toolbar-actions">
          {!visit && (
            <button type="button" className="garden-pill" aria-expanded={showShare} aria-controls="garden-share-card" onClick={() => { gardenFeedback("tap"); setShowShare(!showShare); }}>
              🔗 {data.share.on ? "공개 중" : "자랑하기"}
            </button>
          )}
          <GardenShareButton
            nick={data.nick}
            shareId={data.share.id}
            shareOn={data.share.on}
            visit={visit}
            onNeedPublic={() => setShowShare(true)}
            say={say}
          />
          <button type="button" className="garden-pill" aria-haspopup="dialog" onClick={openCards}>? 안내</button>
          <button type="button" className="garden-pill" aria-pressed={sound} aria-label={`음악과 효과음 ${sound ? "끄기" : "켜기"}`} onClick={toggleSound}>♪</button>
        </div>
      </div>

      {showShare && !visit && (
        <div id="garden-share-card" className="mt-3">
          <ShareCard data={data} now={now} say={say} />
        </div>
      )}

      {visit ? (
        <div className="mt-4">
          <VisitView gid={visit} photo={photo} uid={uid} byId={byId} now={now} say={say} onLeave={leaveVisit} onVisit={visitRoom} />
        </div>
      ) : (
        <div role="tabpanel" id={`garden-panel-${tab}`} aria-labelledby={`garden-tab-${tab}`} className={`garden-screen garden-screen-${seg} mt-3`}>
          {((tab === "beds" && seg !== "greenhouse") || tab === "plaza") && (
            <header className="garden-world-header is-band">
              <GardenScenery raining={isRaining(now)} />
              {/* 날씨(단비·별똥별·장마)는 텃밭에만 닿는다. 모든 탭의 머리에 두지 않고 텃밭 띠의 부제 자리에 건다 —
                  정원 이름은 위쪽 바에 이미 있어 부제가 겹쳤다(2026-11-14). */}
              <div className="garden-world-title"><span className="garden-eyebrow">JAMTONG GARDEN</span>{seg === "beds" ? <div className="mt-1"><WeatherBadge now={now} catalog={catalog} onOpen={() => openGuide("weather")} /></div> : <p>{data.nick}의 작은 초록 세상</p>}<TitleChips levels={levels ?? undefined} className="mt-1.5" /></div>
            </header>
          )}
          <SegmentSwitch tab={tab} seg={seg} onSeg={onSeg} />

          {tab === "room" && (
            <GardenHome
              data={data}
              catalog={catalog}
              byId={byId}
              now={now}
              seg={seg}
              onSeg={onSeg}
              onGo={go}
              say={say}
              sound={sound}
              onSound={toggleSound}
              levels={levels ?? undefined}
              coach={seg === "room" ? coach : undefined}
              tip={tip}
              news={homeNews(
                { beds: data.beds, basket: data.basket.length, basketMax: BASKET_MAX, plaza: plaza.level, nectar, extra, raid: raidNews(homeRaid?.day === raidDay ? homeRaid.wave : null, now) },
                now,
              )}
              visitors={counter?.gid === myGid ? counter.c : undefined}
              uid={uid}
              lines={myGid ? myLines : null}
              onVisit={visitRoom}
              clip={seg === "album" ? clip : null}
              onClipDone={clipDone}
            />
          )}

          {tab !== "room" && (
            <div key={seg} className="garden-screen-body mt-4">
              {(seg === "beds" || seg === "shop") && coach}
              {seg !== "beds" && seg !== "greenhouse" && tip && <div className="mt-4">{tip}</div>}
              <div className="mt-4">
                {seg === "beds" && (
                  <Beds
                    data={data}
                    catalog={catalog}
                    byId={byId}
                    now={now}
                    plaza={plaza.level}
                    bonus={bloomBonus(bloomed)}
                    care={flowers.care}
                    say={say}
                  />
                )}
                {seg === "greenhouse" && <Greenhouse plaza={plaza.level} openBeds={() => go("beds")} data={data} catalog={catalog} now={now} say={say} />}
                {seg === "flowers" && <FlowerBed data={data} catalog={catalog} blooms={flowers.blooms} uid={uid} now={now} say={say} />}
                {seg === "plaza" && <PlazaView plaza={plaza} catalog={catalog} byId={byId} leaves={leaves} uid={uid} now={now} say={say} />}
                {seg === "shop" && (
                  <div className="garden-diary is-plain">
                    <Shop data={data} catalog={catalog} byId={byId} now={now} say={say} />
                  </div>
                )}
                {/* 1촌 탭(docs/garden-miniroom.md §5). 1촌 위, 지금까지의 이웃(함께 쌓은 것·명패)은 그 아래. */}
                {seg === "friends" && (
                  <>
                    <IlchonTab data={data} uid={uid} byId={byId} knocks={knocks} onVisit={visitRoom} say={say} />
                    <div className="garden-diary is-plain mt-6">
                      <Neighbors uid={uid} blooms={flowers.blooms} byId={byId} now={now} onVisit={visitRoom} say={say} />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <GardenNav tab={visit ? null : tab} onTab={onTab} ripe={ripe} overgrown={plaza.level === "overgrown"} knocks={knocks.length} />

      {/*
       * 잼공 판 끝 선물(슬롯·씨앗)로 왔으면 돌아가는 길 — 슬롯을 돌리고 나서 정원에 갇히지 않게.
       * 이번 방문 동안만 보이고, 닫을 수 있다.
       */}
      {fromStudy && (
        <div className="fixed inset-x-0 z-40 flex justify-center px-4" style={{ bottom: "calc(68px + env(safe-area-inset-bottom))" }}>
          <div className="flex items-center gap-1 rounded-full border-2 border-[#d97a22] bg-[#fff6ea] py-1 pl-1 pr-2 shadow-lg">
            <Link
              href="/study"
              className="rounded-full bg-[#d97a22] px-4 py-2 text-[14px] font-extrabold text-white"
              onClick={() => {
                clearFromStudy();
                track("garden_back_study", {});
              }}
            >
              📖 잼공으로 돌아가기
            </Link>
            <button
              type="button"
              aria-label="돌아가기 버튼 닫기"
              className="px-2 text-[16px] text-[#7a3f0c]"
              onClick={() => {
                clearFromStudy();
                setFromStudy(false);
              }}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {cards && <GardenCards onClose={() => setCards(false)} onDetail={() => openGuide("loop")} />}
      {guide && <GardenGuide section={guide} onClose={() => setGuide(null)} />}
      <Toast text={toast} />
    </div>
  );
}

/** 홈 새 소식의 거대 잡초 한 줄. 싸우는 중이 아니면 비운다(광장이 무성한지는 homeNews가 따로 말한다). */
function raidNews(wave: RaidWave | null, now: number): { active: boolean; text?: string } | undefined {
  if (!wave || raidPhase(wave, now) !== "active") return undefined;
  const gap = raidGapWindow(now, wave.spawnedAt, wave.hp);
  if (!gap) return { active: true };
  return {
    active: true,
    text: gap.now ? "거대 잡초 등장 · 지금 빈틈! 한 번이 ×2" : `거대 잡초 등장 · 빈틈 ${formatLeft(gap.start - now)} 뒤`,
  };
}

/**
 * 날씨 알림. 지금 오는 것이 있으면 그것을(여럿이면 모두), 없으면 가장 가까운 것 하나를 보인다.
 * 정해진 시각이라 "그때 들어가자"가 된다(§3.6).
 */
function WeatherBadge({ now, catalog, onOpen }: { now: number; catalog: Species[]; onOpen: () => void }) {
  const rain = nextRain(now);
  const meteor = nextMeteor(now);
  const monsoon = nextMonsoon(now, catalog);

  const active: Array<{ key: string; text: string; className: string }> = [];
  if (isMeteor(now)) {
    active.push({ key: "meteor", text: `🌠 별똥별 · 반짝 변이 · ${formatLeft(meteor.end - now)}`, className: "garden-meteor" });
  }
  if (monsoon && monsoon.start <= now) {
    active.push({
      key: "monsoon",
      text: `🌦 신품종 장마 · 상점에 새 씨앗 · ${formatLeft(monsoon.end - now)}`,
      className: "garden-monsoon",
    });
  }
  if (isRaining(now)) {
    active.push({ key: "rain", text: `🌧 단비 · 성장 ×2 · ${formatLeft(rain.end - now)}`, className: "garden-rain" });
  }
  if (active.length > 0) {
    return (
      <button type="button" onClick={onOpen} aria-label={`${active.map((a) => a.text).join(", ")} · 날씨 안내 보기`} className="garden-weather flex flex-col items-end gap-1">
        {active.map((a) => (
          <span key={a.key} className={`${a.className} rounded-full px-3 py-1 text-[12px] font-semibold text-white`}>
            {a.text}
          </span>
        ))}
      </button>
    );
  }

  const upcoming = [
    { label: "단비", start: rain.start },
    { label: "별똥별", start: meteor.start },
    ...(monsoon ? [{ label: "신품종 장마", start: monsoon.start }] : []),
  ].sort((a, b) => a.start - b.start)[0];
  const at = new Date(upcoming.start).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Seoul",
  });
  return (
    <button type="button" onClick={onOpen} className="garden-weather garden-weather-next rounded-full bg-[var(--g-panel)] px-3 py-1 text-[12px] text-graphite">
      다음 {upcoming.label} {at} · {formatLeft(upcoming.start - now)} 뒤 <span aria-hidden="true">ⓘ</span>
    </button>
  );
}
