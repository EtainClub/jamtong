import type { Wear } from "./catalog";
import type { Look } from "./compose";

// 무료 컬렉션. 방·텃밭·공유 카드가 쓰는 20×24 격자에 맞춘다.
export const COLLECTION: Wear[] = [
  {
    id: "jelly", part: "hair", label: "젤리컷", price: 0, hint: "턱선을 따라 층을 내고 끝에 하늘색 포인트.",
    front: { x: 2, y: 1, rows: ["....oooooooo....", "..oohhhhhhhhoo..", ".ohhhhhhhhhhhho.", "ohhEhhhhhhhEhhho", "ohhhhHhhhHhhhhho", "ohhH..HH....Hhho", "ohh..........hho", "ohH..........Hho", "olo..........olo", ".o............o."] },
    back: { x: 1, y: 5, rows: [...Array<string>(7).fill("ohh............hho"), "oHl............lHo", "olH............Hlo", ".oo............oo."] },
  },
  {
    id: "spacebun", part: "hair", label: "더블 번", price: 0, hint: "양쪽으로 돌돌 말아 올린 머리.",
    front: { x: 0, y: 0, rows: [".ooo............ooo.", "ohhho.oooooooo.ohhho", "ohHhoohhhhhhhoohhHho", ".ooohhhhhhhhhhhhooo.", "..ohhhhhhhhhhhhhho..", "..ohhHHHHhhHHHHhho..", "..ohh....H.....hho..", "...o............o..."] },
  },
  {
    id: "track", part: "top", label: "트랙 재킷", price: 0, tint: true, color: 8, hint: "하얀 지퍼와 어깨에 두 줄.",
    front: { x: 5, y: 13, rows: ["..wAwwAw..", ".w..w...w.", "w...w.ww.w", "....w.....", "...Aw.A...", "..AAwAAA.."] },
  },
  {
    id: "bowknit", part: "top", label: "리본 니트", price: 0, tint: true, color: 5, hint: "레이스 칼라와 체리빛 리본.",
    front: { x: 6, y: 13, rows: [".ww..ww.", "..rwwr..", "..rrrr..", "..r..r..", "...w....", ".wwwwww."] },
  },
  {
    id: "crossbag", part: "top", label: "크로스백", price: 0, tint: true, color: 4, hint: "크림색 미니백과 별 참.",
    front: { x: 6, y: 13, rows: ["......n.", ".....n..", "....n...", ".wwwn...", ".wnwy...", ".EEE...."] },
  },
  {
    id: "cargo", part: "bottom", label: "와이드 카고", price: 0, tint: true, color: 11, hint: "양쪽에 큼직한 포켓.",
    front: { x: 5, y: 19, rows: [".obBbbBbo.", "obBbbbbBbo", "oBBboobBBo"] },
  },
  {
    id: "platform", part: "shoes", label: "통굽 운동화", price: 0, tint: true, color: 7, hint: "두툼한 밑창에 컬러 끈.",
    front: { x: 5, y: 22, rows: ["ofwfoofwfo", "owwwoowwwo"] },
  },
  {
    id: "phones", part: "hat", label: "별 헤드폰", price: 0, hint: "실버 헤드폰에 보라색 이어패드.",
    front: { x: 0, y: 0, rows: ["......oooooooo......", "....ooEEEEEEEEoo....", "...oEo........oEo...", "..oEo..........oEo..", "..oEo..........oEo..", ".ooo............ooo.", "ovvvo..........ovvvo", "ovyvo..........ovyvo", "ovvvo..........ovvvo", ".ooo............ooo."] },
  },
  {
    id: "ribbon", part: "hat", label: "왕리본", price: 0, hint: "딸기 우유색 새틴 리본.",
    front: { x: 4, y: 0, rows: ["ooo......ooo", "oppo.oo.oppo", "opwppppppwpo", "oppropporppo", "ooo.roor.ooo", "...rp..pr..."] },
  },
  {
    id: "catcap", part: "hat", label: "고양이 비니", price: 0, hint: "쫑긋한 귀 두 개와 민트 배지.",
    front: { x: 1, y: 0, rows: [".oo............oo.", ".ono..........ono.", ".onnnoooooooonnno.", ".onnnnnnnnnnnnnno.", "onnnnnnnnnnnnggnno", "onnnnnnnnnnnnggnno", ".oooooooooooooooo."] },
  },
  { id: "glint", part: "face", label: "별 글리터", price: 0, hint: "눈 밑에 작은 별 두 개.", front: { x: 4, y: 9, rows: [".y........w.", "ywy......wlw", ".y........w."] } },
  { id: "plush", part: "held", label: "토끼 키링", price: 0, hint: "한 손에 쏙 들어오는 토끼 인형.", held: { dx: 0, dy: -1, rows: [".e...", "w.w..", "wpw..", "wwww.", "wkwk.", ".pp.."] } },
  { id: "melon", part: "held", label: "멜론 소다", price: 0, hint: "톡톡 튀는 초록빛 소다.", held: { dx: 1, dy: -5, rows: ["...pp", "..p..", ".www.", "owwwo", "ogwgo", ".oGo.", ".ooo."] } },
];

export const STYLES = [
  { name: "소다팝", look: { hair: "jelly", hairColor: 8, eyes: "round", top: "track", bottom: "cargo", shoes: "platform", hat: "phones", face: undefined, held: "melon", tint: { top: 8, bottom: 2, shoes: 8 } } },
  { name: "딸기 밀크", look: { hair: "bob", hairColor: 1, eyes: "lash", top: "bowknit", bottom: "skirt", shoes: "socks", hat: "ribbon", face: "glint", held: "plush", tint: { top: 5, bottom: 0, shoes: 9 } } },
  { name: "밤산책", look: { hair: "messy", hairColor: 5, eyes: "tall", top: "crossbag", bottom: "cargo", shoes: "platform", hat: "catcap", face: undefined, held: undefined, tint: { top: 4, bottom: 8, shoes: 4 } } },
  { name: "별사탕", look: { hair: "spacebun", hairColor: 7, eyes: "round", top: "track", bottom: "shorts", shoes: "platform", hat: undefined, face: "glint", held: "plush", tint: { top: 7, bottom: 1, shoes: 5 } } },
] satisfies { name: string; look: Omit<Look, "skin" | "bubble"> }[];
