/**
 * 12·3 빛의 혁명 기념 소품의 정면 도트 그림 — 목록은 room/night1203.ts, 이야기와 출처도 거기.
 *
 *   pnpm night1203:gen                 아직 없는 그림을 모두
 *   pnpm night1203:gen n1203-candle    하나만(있어도 다시)
 *   NIGHT1203_JOBS=3 pnpm night1203:gen
 *
 * 정면 그림을 다 만든 뒤 `pnpm room:iso-gen`으로 아이소 그림을 만든다(그 스크립트가 이 정면 그림을 참고로 붙인다).
 *
 * ★ 그림은 Codex CLI의 내장 이미지 생성(GPT)으로 만든다(scripts/room-iso-gen.ts와 같은 길). `codex login status`가 필요하다.
 * ★ 그림체 참고로 지금 정면 그림 두 장(광장 등불·응원봉)을 붙인다.
 * ★ 배경은 마젠타 단색으로 받아 투명하게 빼고, 다른 정면 그림처럼 높이 184px(칸 46px의 네 배)·너비 184px 안에 맞춘다.
 * ★ 글자·숫자·로고·사람 얼굴을 그리지 않는다. 실제 사진·상품·특정 단체의 깃발을 재현하지 않는다.
 * ★ 프롬프트와 날짜를 public/images/room/prompts-night1203.json에 남긴다. 만든 그림은 사람이 훑어본다.
 */
import { execFile, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";

import { NIGHT1203_FURNITURE } from "../src/features/garden/room/night1203";

const run = promisify(execFile);
const ROOT = process.cwd();
const OUT = join(ROOT, "public", "images", "room");
const WORK = process.env.NIGHT1203_WORK ?? join(ROOT, ".night1203-work");
const JOBS = Number(process.env.NIGHT1203_JOBS ?? 3);
const KEY = "#ff00ff";
const SIZE = 184;
const REFS = ["lantern", "led-blue"].map((r) => join(OUT, `${r}.png`));

/** 그림마다의 설명. 이야기(night1203.ts)와 어긋나지 않게. */
const WHAT: Record<string, string> = {
  "n1203-assembly": "a cute miniature of a domed national assembly building at night: a pale grey stone building with a row of columns and a big turquoise-blue dome on top, a little lit front staircase, and many tiny glowing dots of colorful light (like a crowd holding lightsticks) gathered in front of it on a small dark-blue base",
  "n1203-light-tray": "a small round wooden tray holding about seven small glowing LED lightsticks of different pastel colors (blue, pink, yellow, purple, mint), standing upright, each with a soft glow halo",
  "n1203-candle": "a single small white candle with a warm flame, standing inside a white paper cup used as a wind shield (the cup has the candle visible through the open top), soft orange glow around the flame",
  "n1203-tractor": "a cute miniature red farm tractor with big black rear wheels and small front wheels, with a small plain colored triangular pennant flag (no writing) stuck on a pole at the back, side three-quarter view",
  "n1203-kisses": "a cute round little figure completely wrapped in a shiny silver emergency foil blanket so that it looks like a silver drop-shaped chocolate kiss, with only a tiny peaceful face peeking out, a few white snowflakes resting on top, holding a tiny glowing lightstick",
  "n1203-prepaid": "a small wooden tray with two takeaway coffee cups with sleeves, a small paper-wrapped gimbap roll and a hand warmer pack, and a small blank yellow sticky note (no writing) attached to the tray",
  "n1203-flag": "a colorful whimsical protest flag on a short wooden pole hanging on the wall: a bright cloth flag with a playful pattern of a cute cartoon cat face and stars and stripes in pastel rainbow colors, absolutely no letters or writing on it",
  "n1203-clock": "a round wall clock with a cream face and a wooden rim, with twelve simple tick marks (NO numbers), the short hour hand pointing just past 11 and the long minute hand pointing at about the 22-minute position (a little past the 4 o'clock position), a small warm ribbon on top",
};

function prompt(id: string, label: string, file: string): string {
  return (
    `Use your built-in image generation tool to create ONE image, then copy the generated PNG into the current directory as ${file}. ` +
    "Do not write any code other than the copy command. " +
    `Subject: ${WHAT[id]} (a decorative room item named "${label}" in a cozy room-decorating game). ` +
    "View: straight front-on view like a game inventory icon, the whole object visible. " +
    "Style: match the attached images exactly (other items from this same game) — cute soft Korean cozy-room pixel art, chunky clean pixels, warm pastel palette, dark brown 1-pixel outline, light from the upper left. " +
    `Background: one flat solid pure magenta ${KEY} everywhere outside the object, no gradient, no floor, no shadow, no room, no other objects. ` +
    "Exactly one object, centered, fully inside the frame with margin. Absolutely no text, letters, numbers, logos, watermark, and no realistic human faces."
  );
}

async function make(id: string, label: string): Promise<boolean> {
  const file = `${id}.png`;
  const raw = join(WORK, file);
  const text = prompt(id, label, file);
  const code = await new Promise<number>((resolve) => {
    // stdin을 닫아 둔다 — 열려 있으면 codex가 프롬프트를 더 받으려고 멈춘다.
    const child = spawn("codex", ["exec", "--skip-git-repo-check", "-s", "workspace-write", "-C", WORK, text, "-i", ...REFS], { stdio: ["ignore", "ignore", "pipe"] });
    let err = "";
    child.stderr.on("data", (d) => (err = (err + String(d)).slice(-400)));
    const timer = setTimeout(() => child.kill("SIGTERM"), 10 * 60_000);
    child.on("close", (c) => {
      clearTimeout(timer);
      if (c !== 0) console.error(`  ✗ ${id}: codex 실패(${c})`, err.trim().slice(-200));
      resolve(c ?? 1);
    });
  });
  if (code !== 0) return false;
  if (!existsSync(raw)) {
    console.error(`  ✗ ${id}: 그림이 생기지 않았다`);
    return false;
  }
  // 마젠타 빼기 → 잘라내기 → 184 상자 안에 비율대로 → 반투명 가장자리 없애기 → 색 줄이기.
  await run("magick", [
    raw, "-alpha", "set", "-fuzz", "22%", "-fill", "none", "-draw", "color 0,0 floodfill",
    "-fuzz", "18%", "-transparent", KEY,
    "-trim", "+repage",
    "-resize", `${SIZE}x${SIZE}`,
    "-channel", "A", "-threshold", "50%", "+channel",
    "-colors", "64",
    `PNG32:${join(OUT, file)}`,
  ]);
  const log = join(OUT, "prompts-night1203.json");
  const records = existsSync(log) ? (JSON.parse(readFileSync(log, "utf8")) as Record<string, unknown>) : {};
  records[id] = { tool: "codex exec · built-in image_gen (GPT)", created: new Date().toISOString().slice(0, 10), reference: "room/lantern.png + room/led-blue.png", prompt: text };
  writeFileSync(log, JSON.stringify(records, null, 2) + "\n");
  console.log(`  ✓ ${id}`);
  return true;
}

async function main() {
  mkdirSync(WORK, { recursive: true });
  const only = process.argv[2];
  if (only && !NIGHT1203_FURNITURE.some((f) => f.id === only)) {
    console.error(`모르는 그림: ${only} — ${NIGHT1203_FURNITURE.map((f) => f.id).join(", ")}`);
    process.exit(1);
  }
  const missing = NIGHT1203_FURNITURE.filter((f) => !WHAT[f.id]).map((f) => f.id);
  if (missing.length) throw new Error(`설명(WHAT)이 없다: ${missing.join(", ")}`);
  const jobs = NIGHT1203_FURNITURE.filter((f) => (only ? f.id === only : !existsSync(join(OUT, `${f.id}.png`))));
  console.log(`그릴 그림 ${jobs.length}개 · 동시에 ${JOBS}`);
  let next = 0;
  let failed = 0;
  await Promise.all(
    Array.from({ length: JOBS }, async () => {
      while (next < jobs.length) {
        const f = jobs[next++];
        if (!(await make(f.id, f.label))) failed++;
      }
    }),
  );
  console.log(failed ? `✗ ${failed}개 실패 — 다시 돌리면 빠진 것만 그린다` : "✓ 모두 그렸다 — 훑어본 뒤 pnpm room:iso-gen");
  process.exit(failed ? 1 : 0);
}

void main();
