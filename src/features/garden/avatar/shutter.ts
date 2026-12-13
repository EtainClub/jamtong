export const SCENES = [
  { name: "레몬 소풍", sky: "#90dcff", ground: "#a5de71", accent: "#ffdb54", period: 2900, line: "도시락보다 내가 먼저야!" },
  { name: "복숭아 노을", sky: "#ffb6ae", ground: "#978add", accent: "#fff5a9", period: 2400, line: "노을이 내 볼에 묻었어." },
  { name: "민트 설원", sky: "#81d9cc", ground: "#edfaff", accent: "#fffafa", period: 2050, line: "눈사람이랑 눈싸움 중!" },
  { name: "별빛 무대", sky: "#493a91", ground: "#8968dc", accent: "#ff99d8", period: 1650, line: "오늘은 내가 엔딩 요정!" },
];

export interface Shot { x: number; points: number }
export const LIMIT = 5500;
export function cameraX(round: number, variant: number) {
  return [132, 190, 154, 178][round] + variant;
}

export function runnerX(round: number, ms: number) {
  const phase = ms / SCENES[round].period * Math.PI * 2;
  return 160 + (round % 2 ? 1 : -1) * 101 * Math.cos(phase);
}

export function capture(x: number, target: number): Shot {
  const error = Math.abs(x - target);
  return { x, points: error <= 14 ? 3 : error <= 32 ? 2 : error <= 52 ? 1 : 0 };
}
