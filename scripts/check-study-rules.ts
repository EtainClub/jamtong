/**
 * 잼공 기록 규칙 점검 — **로컬 에뮬레이터에만** 붙는다(docs/daily-study.md §11).
 *
 *   firebase emulators:exec --only firestore --project demo-jamtong "pnpm check:study-rules"
 *
 * users/{uid}/study/state — 본인만 읽고 쓰고, 모양과 크기만 본다.
 * studyItems·studyDays·studyDuos — 같이 공부하기(docs/study-together.md). 한 사람이 숫자를 부풀리지 못하는지 본다.
 */
import { initializeApp } from "firebase/app";
import {
  collection,
  connectFirestoreEmulator,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  setDoc,
  writeBatch,
  type Firestore,
} from "firebase/firestore";

const EMU = process.env.FIRESTORE_EMULATOR_HOST;
const PROJECT = process.env.GCLOUD_PROJECT ?? "demo-jamtong";
if (!EMU || !PROJECT.startsWith("demo-")) {
  console.error("에뮬레이터의 demo- 프로젝트에서만 돈다 — firebase emulators:exec로 돌린다.");
  process.exit(1);
}
const [HOST, PORT_TEXT] = EMU.split(":");
const PORT = Number(PORT_TEXT);

let n = 0;
function client(uid: string): Firestore {
  const app = initializeApp({ projectId: PROJECT, apiKey: "x" }, `app${n++}`);
  const db = getFirestore(app);
  connectFirestoreEmulator(db, HOST, PORT, { mockUserToken: { sub: uid, user_id: uid } });
  return db;
}

let failed = 0;
async function expect(allowed: boolean, label: string, fn: () => Promise<unknown>) {
  try {
    await fn();
    if (allowed) console.log(`  ✓ ${label}`);
    else { failed++; console.log(`  ✗ ${label} — 통과했다(막혀야 한다)`); }
  } catch (e) {
    const msg = String((e as { message?: string }).message);
    const denied = (e as { code?: string }).code === "permission-denied" || /permission|insufficient/i.test(msg);
    if (!allowed && denied) console.log(`  ✓ ${label} — 막혔다`);
    else { failed++; console.log(`  ✗ ${label} — ${allowed ? "막혔다" : "다른 오류"}: ${msg.slice(0, 200)}`); }
  }
}

const ME = "uMe", OTHER = "uOther";
const rec = (over: Record<string, unknown> = {}) => ({
  v: 1, goal: 1, days: { "2026-11-28": 1 }, boxes: { "a:daejangdong/ox1": [2, "2026-12-01"] }, wallet: ["a:daejangdong/ox1"],
  intro: true, goalAsked: false, level: 1, stay: false, updatedAt: Date.now(), ...over,
});

(async () => {
  await fetch(`http://${HOST}:${PORT}/emulator/v1/projects/${PROJECT}/databases/(default)/documents`, { method: "DELETE" });
  const me = client(ME), other = client(OTHER);
  const mine = (db: Firestore, id = "state") => doc(db, "users", ME, "study", id);

  console.log("잼공 기록 — 본인만, 모양과 크기");
  await expect(true, "내 기록 쓰기", () => setDoc(mine(me), rec()));
  await expect(true, "내 기록 읽기", () => getDoc(mine(me)));
  await expect(true, "단계·목표 물음 칸이 없는 옛 기록(3.0)", () => {
    const old: Record<string, unknown> = rec();
    for (const key of ["level", "goalAsked", "stay"]) delete old[key];
    return setDoc(mine(me), old);
  });
  await expect(false, "남이 내 기록 읽기", () => getDoc(mine(other)));
  await expect(false, "남이 내 기록 쓰기", () => setDoc(mine(other), rec()));
  await expect(false, "state 말고 다른 문서", () => setDoc(mine(me, "extra"), rec()));
  await expect(false, "버전 2", () => setDoc(mine(me), rec({ v: 2 })));
  await expect(false, "목표 4판", () => setDoc(mine(me), rec({ goal: 4 })));
  await expect(false, "단계 6", () => setDoc(mine(me), rec({ level: 6 })));
  await expect(false, "날 401개", () => setDoc(mine(me), rec({ days: Object.fromEntries(Array.from({ length: 401 }, (_, k) => [`d${k}`, 1])) })));
  await expect(false, "상자가 목록", () => setDoc(mine(me), rec({ boxes: [] })));
  await expect(false, "안내 여부가 글자", () => setDoc(mine(me), rec({ intro: "yes" })));
  await expect(true, "내 기록 지우기", () => deleteDoc(mine(me)));


  console.log("\n함께 푼 첫 답 — studyItems");
  const KEY = "a:daejangdong~ox1";
  const vote = (db: Firestore, uid: string, ok: boolean, n: number, r: number, key = KEY) => {
    const b = writeBatch(db);
    b.set(doc(db, "studyItems", key, "voters", uid), { ok, at: serverTimestamp() });
    b.set(doc(db, "studyItems", key), { n, r, at: serverTimestamp() });
    return b.commit();
  };
  await expect(true, "첫 답(맞힘) — n 1, r 1", () => vote(me, ME, true, 1, 1));
  await expect(false, "같은 사람이 또", () => vote(me, ME, true, 2, 2));
  await expect(false, "남이 틀렸는데 r을 올림", () => vote(other, OTHER, false, 2, 2));
  await expect(false, "n을 둘 올림", () => vote(other, OTHER, false, 3, 1));
  await expect(true, "남의 첫 답(틀림) — n 2, r 1", () => vote(other, OTHER, false, 2, 1));
  await expect(false, "표식 없이 숫자만", () => setDoc(doc(other, "studyItems", KEY), { n: 3, r: 1, at: serverTimestamp() }));
  await expect(false, "문항 id 모양이 아님", () => vote(me, ME, true, 1, 1, "x:bad~ox1"));
  await expect(true, "스페셜 배움길 문항(s:)", () => vote(me, ME, true, 1, 1, "s:dec3-night~ox1"));
  await expect(true, "숫자는 누구나 읽는다", () => getDoc(doc(client("uAnon"), "studyItems", KEY)));
  await expect(false, "남의 답 표식 읽기", () => getDoc(doc(other, "studyItems", KEY, "voters", ME)));

  console.log("\n오늘 함께 — studyDays");
  const DAY = "2026-12-01";
  const round = (db: Firestore, uid: string, n: number, learners: number, rounds: number) => {
    const b = writeBatch(db);
    b.set(doc(db, "studyDays", DAY, "learners", uid), { n, at: serverTimestamp() });
    b.set(doc(db, "studyDays", DAY), { learners, rounds });
    return b.commit();
  };
  await expect(true, "첫 판 — 사람 1, 판 1", () => round(me, ME, 1, 1, 1));
  await expect(false, "두 번째 판인데 사람도 올림", () => round(me, ME, 2, 2, 2));
  await expect(true, "두 번째 판 — 사람 1, 판 2", () => round(me, ME, 2, 1, 2));
  await expect(false, "판을 둘 올림", () => round(me, ME, 3, 1, 4));
  await expect(false, "표식 없이 판만", () => setDoc(doc(other, "studyDays", DAY), { learners: 1, rounds: 3 }));
  await expect(true, "남의 첫 판 — 사람 2, 판 3", () => round(other, OTHER, 1, 2, 3));
  for (let k = 3; k <= 12; k++) await round(me, ME, k, 2, k + 1);
  await expect(false, "하루 13번째 판", () => round(me, ME, 13, 2, 14));

  console.log("\n같이 풀기 — studyDuos");
  const CODE = "abcde23456";
  const duo = (over: Record<string, unknown> = {}) => ({ ids: ["a:x/ox1", "a:x/ox2", "a:x/ox3"], picks: [1, 0, 1], at: serverTimestamp(), ...over });
  await expect(true, "한 판 열기", () => setDoc(doc(me, "studyDuos", CODE), duo()));
  await expect(false, "다시 쓰기(고치기)", () => setDoc(doc(me, "studyDuos", CODE), duo({ picks: [0, 0, 0] })));
  await expect(false, "문항 둘", () => setDoc(doc(me, "studyDuos", "zzzzz23456"), duo({ ids: ["a", "b"], picks: [1, 0] })));
  await expect(false, "답 수가 다름", () => setDoc(doc(me, "studyDuos", "yyyyy23456"), duo({ picks: [1] })));
  await expect(false, "보낸 사람 칸", () => setDoc(doc(me, "studyDuos", "xxxxx23456"), duo({ uid: ME })));
  await expect(true, "코드로 읽기", () => getDoc(doc(client("uAnon2"), "studyDuos", CODE)));
  await expect(false, "목록 읽기", () => getDocs(collection(other, "studyDuos")));
  await expect(true, "같이 푼 답", () => setDoc(doc(other, "studyDuos", CODE, "mates", OTHER), { picks: [1, 1, 1], at: serverTimestamp() }));
  await expect(false, "같이 푼 답 고치기", () => setDoc(doc(other, "studyDuos", CODE, "mates", OTHER), { picks: [0, 0, 0], at: serverTimestamp() }));
  await expect(false, "남 이름으로", () => setDoc(doc(me, "studyDuos", CODE, "mates", "uThird"), { picks: [1, 1, 1], at: serverTimestamp() }));
  await expect(false, "답 수가 다름", () => setDoc(doc(client("uFour"), "studyDuos", CODE, "mates", "uFour"), { picks: [1], at: serverTimestamp() }));
  await expect(true, "같이 푼 답 읽기", () => getDocs(collection(me, "studyDuos", CODE, "mates")));

  console.log(failed ? `\n✗ ${failed}개 어긋남` : "\n✓ 모두 맞다");
  process.exit(failed ? 1 : 0);
})();
