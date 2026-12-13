"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { gardenFeedback } from "../feedback";
import { Sheet } from "../Sheet";
import { AvatarFigure } from "./AvatarArt";
import type { Face, Look } from "./compose";
import { cameraX, capture, LIMIT, runnerX, SCENES, type Shot } from "./shutter";
import css from "./studio.module.css";

const reactions: Face[] = [
  { eyes: "open", mouth: "o" }, { eyes: "closed", mouth: "smile", blush: true },
  { eyes: "smile", mouth: "grin", blush: true },
];
const perfectFaces: Face[] = [
  { eyes: "smile", mouth: "grin", blush: true },
  { eyes: "closed", mouth: "o", blush: true },
  { eyes: "open", mouth: "open", blush: true },
  { eyes: "sparkle", mouth: "grin", blush: true },
];
const frames = [
  { name: "자두", ink: "#302546", text: "#ffe6f6" },
  { name: "벚꽃", ink: "#ffdfeb", text: "#98375a" },
  { name: "라임", ink: "#d9f89d", text: "#244e43" },
  { name: "소다", ink: "#d3edff", text: "#2b4688" },
];
const captions = ["앗, 어디 봤지?", "살짝 아슬아슬!", "좋아, 잘 나왔다!", "완벽해! 이건 소장각!"];
const recordKey = (manual: boolean) => "jamtong-fourcuts-v1-" + (manual ? "manual" : "timing");

function readBest(manual: boolean) {
  try {
    const n = Number(localStorage.getItem(recordKey(manual)));
    if (Number.isInteger(n) && n >= 0 && n <= 12) return n;
  } catch { /* 저장소를 쓰지 못하면 이번 방문의 기록만 보여 준다. */ }
  return 0;
}

function Scenery({ round }: { round: number }) {
  const { sky, ground, accent } = SCENES[round];
  return <>
    <rect width="320" height="220" fill={sky} />
    {round < 3 ? <>
      <circle cx={round === 1 ? 76 : 254} cy={round === 1 ? 111 : 46} r={round === 1 ? 54 : 28} fill={accent} />
      {[0, 1, 2].map(i => <path key={i} transform={`translate(${i * 133 - 16} ${i === 1 ? 28 : 58})`} fill="#fff" opacity=".8" d="M0 12Q0 1 15 1C15 -22 48 -20 49 1Q72 -2 72 12Z" />)}
      <path fill={round === 2 ? "#bcecf1" : round ? "#dc829c" : "#68be89"} d="M0 114Q40 68 95 127Q139 99 193 132Q274 62 320 102V190H0Z" />
      {round === 2 && [24, 284, 313].map(x => <g key={x} transform={`translate(${x} 140)`}><path fill="#3e9697" d="M0 -84L-28 -24H-17L-35 6H35L17 -24H28Z"/><path fill="white" d="M0 -84L-14 -54L-4 -58L5 -49L14 -54Z" /></g>)}
    </> : <>
      <path fill="#cdb7ff" opacity=".32" d="M12 0H38L194 180H54ZM286 0H312L260 180H132Z" />
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 20} y={96 + (i * 41 % 47)} width="19" height="86" fill={i % 2 ? "#7352b9" : "#9864bf"} />)}
    </>}
    <path d="M0 148Q70 132 153 150T320 144V220H0Z" fill={ground} />
    {Array.from({ length: 22 }, (_, i) => {
      const x = (43 * i + 17) % 320;
      const y = round >= 2 ? (i * 83 + 38) % 214 : 161 + i * 13 % 58;
      return <path key={i} transform={`translate(${x} ${y}) scale(${i % 2 ? 1 : .6})`} fill={i % 3 ? "#fff" : accent} d="M0 -7L2 -2L6 0L2 2L0 7L-2 2L-6 0L-2 -2Z" />;
    })}
  </>;
}

function Actor({ look, round, points }: { look: Look; round: number; points?: number }) {
  const face: Face = points === undefined ? { eyes: "open", mouth: "smile" } :
    points === 3 ? perfectFaces[round] : reactions[points];
  return <>
    <ellipse cy="182" rx="45" ry="7" fill="#322851" opacity=".19" />
    <g transform={`translate(0 120) rotate(${points === 0 ? -14 : [0, -6, 5, -4][round]}) scale(2.65) translate(-20 -24)`}>
      <AvatarFigure look={look} pose={round % 2 ? "wave" : "stand"} face={face} />
    </g>
  </>;
}

// 위치와 시간 막대만 갱신한다. 채점은 터치 순간에 실제 화면에 그린 좌표를 쓴다.
function Take({ look, round, variant, manual, onShot }: {
  look: Look; round: number; variant: number; manual: boolean; onShot: (shot: Shot) => void;
}) {
  const target = cameraX(round, variant);
  const [timedOut, setTimedOut] = useState(false);
  const shutter = useRef<HTMLButtonElement>(null);
  const actor = useRef<SVGGElement>(null);
  const bar = useRef<SVGRectElement>(null);
  const x = useRef(runnerX(round, 0));
  const [position, setPosition] = useState(() => runnerX(round, 0));
  const locked = useRef(false);
  const [shot, setShot] = useState<Shot | null>(null);
  const scene = SCENES[round];

  function snap() {
    if (locked.current) return;
    locked.current = true;
    const result = capture(manual ? position : x.current, target);
    setShot(result);
    gardenFeedback(result.points === 3 ? "reward" : "tap");
  }

  useEffect(() => {
    shutter.current?.focus({ preventScroll: true });
    if (shot || manual) return;
    let id = 0;
    let elapsed = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (locked.current) return;
      if (!document.hidden) elapsed += Math.max(0, Math.min(now - last, 80));
      last = now;
      x.current = runnerX(round, elapsed);
      const bounce = 7 * Math.abs(Math.sin(elapsed / scene.period * Math.PI * 8));
      actor.current?.setAttribute("transform", `translate(${x.current} ${-bounce})`);
      bar.current?.setAttribute("width", String(Math.max(0, 320 * (1 - elapsed / LIMIT))));
      if (elapsed >= LIMIT) {
        locked.current = true;
        setTimedOut(true);
        setShot({ x: x.current, points: 0 });
      } else id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [manual, round, shot, scene.period]);

  const advance = useEffectEvent(onShot);
  useEffect(() => {
    if (!shot) return;
    const timer = setTimeout(() => advance(shot), 1050);
    return () => clearTimeout(timer);
  }, [shot]);

  return <>
    <div className={css.status}><b>{round + 1} / 4　{scene.name}</b><span>{manual ? "직접 이동" : "타이밍 모드"}</span></div>
    <svg viewBox="0 0 320 220" className={css.frame} aria-label={scene.name} role="img">
      <Scenery round={round} />
      {!shot && <rect x={target - 14} y="0" width="28" height="220" fill="#fff" opacity=".33" />}
      <g ref={actor} transform={`translate(${shot?.x ?? position} 0)`}><Actor look={look} round={round} points={shot?.points} /></g>
      {!shot && <g transform={`translate(${target} 0)`}>
        <path d="M-63 74V42H-36M36 42H63V74M63 157V189H36M-36 189H-63V157" stroke="#fff" strokeWidth="5" fill="none"/>
        <path d="M-12 18H12L0 34Z" fill="#ffdc45" stroke="#392756" strokeWidth="2" />
        <path d="M-14 192H14" stroke="#ffdc45" strokeWidth="6" />
      </g>}
      {!manual && !shot && <rect ref={bar} y="214" width="320" height="6" fill="#ffe15c" />}
    </svg>
    <p aria-live="polite" className={css.line}>{timedOut ? "시간 끝! 자동으로 찍었어." : shot ? captions[shot.points] : scene.line}</p>
    {manual && <div className={css.controls}>
      <button type="button" disabled={!!shot || position <= 60} onClick={() => setPosition(position - 10)}>← 왼쪽</button>
      <span aria-live="polite">{Math.abs(position - target) <= 14 ? "정중앙!" : position < target ? "오른쪽으로" : "왼쪽으로"}</span>
      <button type="button" disabled={!!shot || position >= 260} onClick={() => setPosition(position + 10)}>오른쪽 →</button>
    </div>}
    <button type="button" ref={shutter} className={css.primary} aria-disabled={!!shot} onClick={snap}>{shot ? "★".repeat(shot.points) + "☆".repeat(3-shot.points) : "◎ 찰칵!"}</button>
  </>;
}

async function download(svg: SVGSVGElement) {
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1360;
    canvas.height = 1120;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error();
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const link = document.createElement("a");
    link.download = "꼬마네컷.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } finally { URL.revokeObjectURL(url); }
}

export function FourCuts({ look, onClose }: { look: Look; onClose: () => void }) {
  const [manual, setManual] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [shots, setShots] = useState<Shot[] | null>(null);
  const [frame, setFrame] = useState(frames[0]);
  const [variant, setVariant] = useState(0);
  const [failed, setFailed] = useState(false);
  const [best, setBest] = useState(() => readBest(manual));
  const strip = useRef<SVGSVGElement>(null);
  const score = (shots ?? []).reduce((n, shot) => n + shot.points, 0);
  const finish = (shot: Shot) => {
    const next = [...(shots ?? []), shot];
    setShots(next);
    if (next.length === 4) {
      gardenFeedback("reward");
      const high = Math.max(best, score + shot.points);
      setBest(high);
      try { localStorage.setItem(recordKey(manual), String(high)); } catch { /* 이 판만 표시 */ }
    }
  };
  return (
    <Sheet label="찰칵! 꼬마네컷" onClose={onClose} className={css.booth}>
      {shots === null ? <>
        <svg viewBox="0 0 320 220" className={css.frame} aria-hidden="true">
          <Scenery round={3} />
          <g transform="translate(160 0)"><Actor look={look} round={3} points={3} /></g>
          <text x="160" y="35" textAnchor="middle" fill="white" fontSize="21" fontWeight="900">✦ FOUR CUTS ✦</text>
        </svg>
        <h4>내 인생 사진, 부탁해!</h4>
        <p>{manual ? "화살표로 꼬마를 노란 표시 아래에 맞추고 찍어요. 시간 제한 없이 네 컷을 찍을 수 있어요." : "꼬마가 노란 표시 아래에 올 때 찰칵! 네 번 찍어요. 뒤로 갈수록 빨라져요. 시간이 다 되면 별 없이 찍혀요."}</p>
        <label><input type="checkbox" checked={manual} onChange={e => {
          setManual(e.target.checked);
          setBest(readBest(e.target.checked));
        }} /> 직접 이동 모드 · 시간 제한 없음</label>
        <button type="button" className={css.primary} onClick={() => { gardenFeedback("tap"); setVariant(Math.floor(Math.random()*41)-20); setShots([]); }}>촬영 시작{best > 0 && ` · 최고 ★${best}`}</button>
      </> : shots.length < 4 ? (
        <Take key={shots.length} look={look} round={shots.length} variant={variant} manual={manual} onShot={finish} />
      ) : <>
        <h4>{score >= 11 ? "잡지 표지로 써도 되겠어!" : score >= 7 ? "내 프로필 사진으로 찜!" : "이 표정은 우리끼리만 보자!"}</h4>
        <svg ref={strip} width="680" height="560" viewBox="0 0 680 560" className={css.frame} role="img" aria-label="완성된 꼬마네컷">
          <rect width="680" height="560" fill={frame.ink} />
          {shots.map((shot, i) => <svg key={i} x={14 + i%2*332} y={14 + Math.floor(i/2)*232} width="320" height="220" overflow="hidden">
            <Scenery round={i} />
            <g transform={`translate(${shot.x} 0)`}><Actor look={look} round={i} points={shot.points} /></g>
            <text x="12" y="27" fontSize="20" fill={i === 3 ? "#ffe06c" : "#32213c"}>{"★".repeat(shot.points) + "☆".repeat(3-shot.points)}</text>
          </svg>)}
          <text x="340" y="522" fill={frame.text} textAnchor="middle" fontFamily="sans-serif" fontSize="32" fontWeight="900">✦ 꼬마네컷　/　JAMTONG ✦</text>
        </svg>
        <div className={css.status}><b>★ {score} / 12</b><span>이 기기 최고 기록 {best}점</span></div>
        <div className={css.frames} role="group" aria-label="사진 테두리 색">
          {frames.map(f => <button key={f.name} type="button" aria-pressed={frame === f} onClick={() => setFrame(f)}
            style={{ color: f.text, background: f.ink }}>{f.name}</button>)}
        </div>
        <button type="button" className={css.primary} onClick={() => strip.current && void download(strip.current).catch(() => setFailed(true))}>네 컷 사진 저장</button>
        {failed && <p role="alert">사진을 저장하지 못했어요. 화면을 캡처해 주세요.</p>}
        <button type="button" className={css.again} onClick={() => { setShots(null); setFailed(false); }}>다시 찍기</button>
      </>}
    </Sheet>
  );
}
