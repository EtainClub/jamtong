"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { QuizLinks, recordQuizAnswer } from "@/features/study/PageQuiz";
import type { PageQuizItem } from "@/features/study/build";
import type { WipeQuizData } from "./wipeQuizzes";
import styles from "./WipeQuiz.module.css";

const width = 480;
const height = 320;

function drawCover(canvas: HTMLCanvasElement | null, digital: boolean) {
  const ctx = canvas?.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.globalCompositeOperation = "source-over";
  if (digital) {
    ctx.fillStyle = "#082d35";
    ctx.fillRect(0, 0, width, height);
    ctx.font = "bold 14px monospace";
    for (let y = 0; y < height; y += 20) {
      for (let x = 0; x < width; x += 16) {
        ctx.fillStyle = Math.random() < 0.15 ? "#3caaa4" : "#215761";
        ctx.fillText(Math.random() < 0.5 ? "0" : "1", x, y);
      }
    }
  } else {
    const tint = ctx.createLinearGradient(0, 0, 70, height);
    tint.addColorStop(0, "#83acbf");
    tint.addColorStop(0.5, "#d6efee");
    tint.addColorStop(1, "#8caebd");
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 1350; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = 0.6 + Math.random() ** 5 * 4;
      ctx.fillStyle = "#38617329";
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 1.35, 0, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = "#ffffff99";
      ctx.fillRect(x - r * 0.6, y - r, r, r * 0.7);
    }
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineCap = "round";
}

// 리렌더할 때 닦은 자리가 다시 덮이지 않게 ref를 고정한다.
const fog = (canvas: HTMLCanvasElement | null) => drawCover(canvas, false);
const pixels = (canvas: HTMLCanvasElement | null) => drawCover(canvas, true);

function WipeLayer({ reveal, digital }: { reveal: () => void; digital: boolean }) {
  const last = useRef<{ x: number; y: number } | null>(null);
  const distance = useRef(0);
  const [progress, setProgress] = useState(0);

  function wipe(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    if (!event.isPrimary || !canvas.hasPointerCapture(event.pointerId)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * width / rect.width;
    const y = (event.clientY - rect.top) * height / rect.height;
    const from = last.current ?? { x, y };
    last.current = { x, y };
    distance.current += Math.hypot(x - from.x, y - from.y);
    // 같은 곳을 반복해서 닦아도 마른 부분이 조금씩 넓어진다.
    ctx.lineWidth = 80 + Math.min(140, distance.current * 0.07);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();

    const pixels = ctx.getImageData(0, 0, width, height).data;
    let clear = 0;
    for (let row = 4; row < height; row += 8) {
      for (let col = 4; col < width; col += 8) {
        if (pixels[4 * (row * width + col) + 3] < 128) clear++;
      }
    }
    const percent = Math.round(100 * clear * 64 / (width * height * 0.48));
    if (percent >= 100) reveal();
    else setProgress(percent);
  }

  return (
    <>
      <canvas
        ref={digital ? pixels : fog}
        width={width}
        height={height}
        aria-label="손가락이나 마우스로 문질러 정답 확인하기"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          wipe(event);
        }}
        onPointerMove={wipe}
        onLostPointerCapture={() => { last.current = null; }}
      />
      {!progress && (
        <div className={digital ? styles.digitalDemo : styles.demo} aria-hidden="true">
          <svg viewBox="0 0 100 100" width="68" fill="#fffdf0" stroke="#17343e" strokeWidth="4">
            <path d="M32 86Q25 78 11 55C5 42 14 39 21 46L29 55 22 21Q21 11 31 14L41 43 37 10Q38 1 47 7L53 40 54 12Q59 3 65 13L66 43 73 23Q80 18 83 27L80 66Q79 81 68 90Z" />
            <path d="M30 55Q46 54 49 69" fill="none" />
          </svg>
          ← 좌우로 쓱쓱 →
        </div>
      )}
      <progress aria-label="닦은 정도" max="100" value={progress} />
    </>
  );
}

export function WipeQuiz({ item, quiz }: { item: PageQuizItem; quiz: WipeQuizData }) {
  const digital = item.slug === "ai-top3";
  const { choices, correct, title } = quiz;
  const [choice, setChoice] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLElement>(null);

  function select(index: number | null) {
    if (index !== null) recordQuizAnswer(item, "achievement", index === correct);
    setChoice(index);
    setDone(false);
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="mx-auto max-w-5xl px-5">
      <section id="page-quiz" ref={panel} tabIndex={-1} aria-label={`잼공 ${title} 퀴즈`} className={styles.quiz}>
        <div className={styles.glass}>
          <Image src={`/images/webtoons/${item.slug}/${choice === null ? quiz.before : quiz.after}.webp`} alt="" fill unoptimized />
          {choice === null ? <span className={styles.bubble}>{quiz.bubble}</span> : (
            <>
              <div className={styles.answer} aria-hidden={!done}>
                {quiz.lead}
                <strong>{choices[correct]}</strong>
                {quiz.note}
              </div>
              {!done && <WipeLayer digital={digital} reveal={() => setDone(true)} />}
            </>
          )}
        </div>
        <div className={styles.body} aria-live="polite">
          <div className={styles.label}>잼공　/　{choice === null ? title + " 퀴즈" : "내 선택 · " + choices[choice]}</div>
          {choice === null ? (
            <>
              <h3>{quiz.question[0]}<br />{quiz.question[1]}</h3>
              <div className={styles.options} data-stacked={choices.some((text) => text.length >= 8)}>
                {choices.map((text, i) => (
                  <button key={text} onClick={() => select(i)}><b>{quiz.labels[i]}</b>{text}</button>
                ))}
              </div>
            </>
          ) : done ? (
            <>
              <h3>{choice === correct ? "정답이에요!" : "아까워요!"} {quiz.answer}</h3>
              <p>{item.explain}</p>
              <button className={styles.link} onClick={() => select(null)}>다시 풀기 ↻</button>
            </>
          ) : (
            <>
              <h3>{quiz.instruction}</h3>
              <p>손가락이나 마우스로 문지르면 정답이 보여요.</p>
              <button className={styles.link} onClick={() => setDone(true)}>바로 정답 보기 →</button>
            </>
          )}
        </div>
      </section>
      {done && (
        <div className="mt-3 space-y-2 text-[13px] leading-relaxed">
          <QuizLinks item={item} where="achievement" right={choice === correct} />
        </div>
      )}
    </div>
  );
}
