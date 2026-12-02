/**
 * 콘텐츠 검증 — CI 게이트.
 *
 * 검토 문서 4.2의 불변식, 참조 무결성, 공개 조건을 빌드 전에 강제한다.
 * Firestore였다면 불가능했을 검사다. 콘텐츠가 리포지토리에 있기 때문에 가능하다.
 */
import { ACHIEVEMENTS } from "../src/content/achievements";
import { validateAchievement, validateMilestones } from "../src/content/schema";
import { MILESTONES, ALL_CLAIMS, ALL_SOURCES } from "../src/content/milestones";
import { STATEMENTS } from "../src/content/words";
import { validateStatement } from "../src/content/words/schema";
import { CHEERS } from "../src/content/cheers";
import { validateCheers } from "../src/content/cheers/schema";
import { BOOKS } from "../src/content/books";
import { validateBook } from "../src/content/books/schema";
import { translationReport } from "../src/content/books/translations";
import { POLICIES } from "../src/content/policies";
import { VERDICTS, validateVerdicts } from "../src/content/policies/verdicts";
import { CORRECTIONS, validateCorrections } from "../src/content/corrections";
import { archiveEntry } from "../src/content/source-archive";
import { ARRIVALS } from "../src/features/garden/arrivals";
import { buildCatalog } from "../src/features/garden/catalog";
import { studyCount, validateDebate, validateNumbers, validatePolicyOx, validateSort, validateSpecial, validateSpeech, validateStudy, validateWeakness, validateWeigh } from "../src/content/study/validate";

let failed = false;

for (const achievement of ACHIEVEMENTS) {
  const errors = validateAchievement(achievement);
  const pending = achievement.claims.filter((c) => !c.verified);
  const badge = achievement.publishStatus === "published" ? "공개" : "초안";

  if (errors.length > 0) {
    failed = true;
    console.error(`\n\u2717 ${achievement.slug} [${badge}]`);
    for (const error of errors) console.error(`    ${error}`);
    continue;
  }

  console.log(
    `\u2713 ${achievement.slug} [${badge}] \u2014 claim ${achievement.claims.length}, ` +
      `source ${achievement.sources.length}, \ubbf8\uac80\uc99d ${pending.length}`,
  );

  for (const claim of pending) {
    console.warn(`  \u26a0 \uac80\uc99d \uc804: ${claim.id} \u2014 ${claim.text.slice(0, 60)}\u2026`);
  }
}

const achErrors = validateMilestones({
  milestones: MILESTONES,
  claims: ALL_CLAIMS,
  sources: ALL_SOURCES,
});
const achPending = ALL_CLAIMS.filter((c) => !c.verified);

if (achErrors.length > 0) {
  failed = true;
  console.error(`\n\u2717 \uc131\uacfc \uce74\ub4dc`);
  for (const error of achErrors) console.error(`    ${error}`);
} else {
  console.log(
    `\u2713 \uc131\uacfc \uce74\ub4dc \u2014 ${MILESTONES.length}\uac74, ` +
      `claim ${ALL_CLAIMS.length}, source ${ALL_SOURCES.length}, \ubbf8\uac80\uc99d ${achPending.length}`,
  );
}


/*
 * 언행.
 *
 * 검사는 하나뿐이다 — 쉽게 보기의 인용이 원문 안에 그대로 있는가.
 * 이게 없으면 '쉽게 보기'는 그냥 우리가 쓴 글이 되고, 원문과 얼마나
 * 다른지 아무도 모르게 된다.
 */
for (const statement of STATEMENTS) {
  const errors = validateStatement(statement);
  const points = statement.easy?.points.length ?? 0;

  if (errors.length > 0) {
    failed = true;
    console.error(`\n✗ 언행 ${statement.slug}`);
    for (const error of errors) console.error(`    ${error}`);
    continue;
  }

  console.log(
    `✓ 언행 ${statement.slug} — ${statement.body ? `원문 ${statement.body.length}자` : "영상 개요"}, ` +
      `쉬운 토막 ${points}, 말풀이 ${statement.glossary.length}`,
  );
}

/*
 * 지지자 응원.
 *
 * 여기서 볼 것은 겹침뿐이다. 영상 내용은 우리가 검증하지 않는다 — 검증한
 * 것처럼 보이게 하는 순간 업적에 붙는 근거와 구분이 사라진다. 다만 같은
 * 영상이 두 번 걸리는 것은 우리 잘못이므로 빌드에서 잡는다.
 */
const cheerErrors = validateCheers(CHEERS);
if (cheerErrors.length > 0) {
  failed = true;
  console.error("\n✗ 지지자 응원");
  for (const error of cheerErrors) console.error(`    ${error}`);
} else {
  console.log(`✓ 지지자 응원 — 영상 ${CHEERS.length}편`);
}
/*
 * 자서전.
 *
 * 두 가지를 본다. 옮긴 토막이 발췌에 실재하는가(언행과 같은 규율), 그리고
 * 챕터마다 행동이 하나라도 있는가. 뒤의 것이 이 섹션의 존재 이유다 —
 * 읽고 끝나는 글을 하나 더 만들려는 것이 아니다.
 */
for (const book of BOOKS) {
  const errors = validateBook(book);
  const actions = book.chapters.reduce((n, c) => n + c.actions.length, 0);
  const bodies = book.chapters.filter((c) => c.body).length;

  if (errors.length > 0) {
    failed = true;
    console.error(`\n\u2717 자서전 ${book.slug}`);
    for (const error of errors) console.error(`    ${error}`);
    continue;
  }

  if (book.chapters.length === 0) {
    console.warn(`  \u26a0 자서전 ${book.slug} — 챕터가 아직 없습니다 (서지 정보만)`);
    continue;
  }

  console.log(
    `\u2713 자서전 ${book.slug} — 챕터 ${book.chapters.length}, ` +
      `본문 ${bodies}, 행동 ${actions}`,
  );
}

/*
 * 옮긴 자서전 (docs/book-i18n.md).
 *
 * 원본과 맞는가(id·도형·옮긴 자리), 옮긴 본문 안에서 인용이 실재하는가. 맞지 않으면 실패한다.
 * 원본이 바뀐 뒤 갱신하지 않은 번역과 검수 전 번역은 경고만 한다 — 화면이 그렇게 밝힌다.
 */
for (const { locale, slug, errors, localized } of translationReport()) {
  if (errors.length > 0) {
    failed = true;
    console.error(`\n\u2717 자서전 번역 ${slug} (${locale})`);
    for (const error of errors) console.error(`    ${error}`);
    continue;
  }
  const infos = Object.entries(localized.info);
  console.log(`\u2713 자서전 번역 ${slug} (${locale}) — 장 ${infos.length}`);
  for (const [id, info] of infos) {
    if (info.stale) console.warn(`  \u26a0 ${locale}/${id}: 원문이 바뀐 뒤 갱신하지 않은 번역 — 다시 옮긴 뒤 basedOn을 ${info.fingerprint}로 올린다`);
    if (!info.review.reviewed) console.warn(`  \u26a0 ${locale}/${id}: 원어민 검수 전`);
  }
}

const unsourced = BOOKS.filter((book) => !book.source.verified);
if (unsourced.length > 0) {
  console.warn(
    `  \u26a0 서지 정보를 1차 자료로 대조하지 않은 책 ${unsourced.length}권: ` +
      unsourced.map((b) => b.slug).join(", "),
  );
}

/*
 * 정부 정책 팩트. 스키마 검사는 POLICIES를 불러올 때 이미 했다.
 * 여기서는 출처 id가 다른 곳과 겹치지 않는지 본다 — 위키 앵커 `source:<id>`는
 * id 하나로 자료를 찾으므로, 겹치면 엉뚱한 자료로 링크된다.
 */
const otherSourceIds = new Set([
  ...ALL_SOURCES.map((s) => s.id),
  ...ACHIEVEMENTS.flatMap((a) => a.sources.map((s) => s.id)),
]);
const policySourceIds = new Set<string>();
for (const policy of POLICIES) {
  const clashes = policy.sources
    .map((s) => s.id)
    .filter((id) => otherSourceIds.has(id) || policySourceIds.has(id));
  for (const s of policy.sources) policySourceIds.add(s.id);
  if (clashes.length > 0) {
    failed = true;
    console.error(`\n✗ 정책 ${policy.slug} — 출처 id가 겹친다: ${clashes.join(", ")}`);
    continue;
  }
  const unverified = policy.claims.filter((c) => !c.verified).length;
  console.log(
    `✓ 정책 ${policy.slug} — claim ${policy.claims.length} (미검증 ${unverified}), ` +
      `도는 주장 ${policy.rumors.length}, 출처 ${policy.sources.length}`,
  );
}

/* 정정 기록. 날짜와 id만 기계로 본다 — 무엇을 고쳤는지는 사람이 적는다. */
const correctionErrors = validateCorrections();
if (correctionErrors.length > 0) {
  failed = true;
  for (const e of correctionErrors) console.error(`\n✗ ${e}`);
} else {
  console.log(`✓ 정정 기록 ${CORRECTIONS.length}건`);
}

/*
 * 출처 보존. 막지 않고 알린다 — 아카이브가 늦게 잡는 것이 콘텐츠의 잘못은
 * 아니다. 다만 끊긴 링크는 대체 출처를 찾을 일감이라 이름까지 적는다.
 */
{
  const urls = [
    ...ALL_SOURCES,
    ...ACHIEVEMENTS.flatMap((a) => a.sources),
    ...POLICIES.flatMap((p) => p.sources),
  ]
    .map((s) => s.url)
    .filter((u): u is string => Boolean(u));
  const unique = [...new Set(urls)];
  const entries = unique.map((u) => [u, archiveEntry(u)] as const);
  const unchecked = entries.filter(([, e]) => !e).length;
  const archived = entries.filter(([, e]) => e?.archivedAt).length;
  const gone = entries.filter(([, e]) => e?.status === "gone").map(([u]) => u);
  console.log(`✓ 출처 보존본 ${archived}/${unique.length} (아직 점검 안 함 ${unchecked})`);
  if (unchecked > 0) console.warn("  ⚠ pnpm sources:archive로 새 출처를 점검하세요");
  for (const u of gone) console.warn(`  ⚠ 원문 링크 끊김: ${u}`);
}

/*
 * 정원 품종 장부. 콘텐츠를 더하면 품종이 저절로 늘지만, 들어온 날은 장부에 적어야
 * 신품종 장마가 열린다. 빠진 채로 배포하면 새 콘텐츠가 장마 없이 지나간다.
 */
{
  const missing = buildCatalog().filter((s) => !(s.id in ARRIVALS)).map((s) => s.id);
  if (missing.length > 0) {
    failed = true;
    console.error(`\n✗ 정원 품종 장부에 없는 품종 ${missing.length}개 — pnpm garden:arrivals를 돌리세요`);
    for (const id of missing) console.error(`    ${id}`);
  } else {
    console.log(`✓ 정원 품종 장부 ${Object.keys(ARRIVALS).length}개`);
  }
}

/*
 * 도는 말 판정(src/content/policies/verdicts.ts) — 판정이 근거보다 세지 않은지. 승인된 것만 밖에 나간다.
 */
{
  const verdictErrors = validateVerdicts(POLICIES);
  if (verdictErrors.length > 0) {
    failed = true;
    console.error(`\n✗ 도는 말 판정 ${verdictErrors.length}건`);
    for (const e of verdictErrors) console.error(`    ${e}`);
  } else {
    const all = Object.values(VERDICTS);
    console.log(`✓ 도는 말 판정 ${all.length}건(승인 ${all.filter((v) => v.approved).length}건) — 근거보다 세게 말하지 않음`);
  }
}

/*
 * 잼공 문항. 근거 앵커가 실재하고, 주장·해석을 사실처럼 쓰지 않았는지 본다(src/content/study/validate.ts).
 */
{
  const published = ACHIEVEMENTS.filter((a) => a.publishStatus === "published");
  const studyErrors = [
    ...validateStudy(published),
    ...validateSort(published, POLICIES),
    ...validateNumbers(published),
    ...validateDebate(published),
    ...validateWeakness(POLICIES),
    ...validateWeigh(published, POLICIES, STATEMENTS),
    ...validateSpeech(STATEMENTS),
    ...validatePolicyOx(POLICIES),
    ...validateSpecial(POLICIES, published),
  ];
  if (studyErrors.length > 0) {
    failed = true;
    console.error(`\n✗ 잼공 문항 ${studyErrors.length}건`);
    for (const e of studyErrors) console.error(`    ${e}`);
  } else {
    const { items, units, policyOx, policyUnits, sort, numbers, debate, weakness, weigh, speech } = studyCount();
    console.log(
      `✓ 잼공 문항 — 알기 O/X ${items}개(업적 ${units}건)·정책 ${policyOx}개(${policyUnits}건), 가리기 사실·주장 ${sort}개·숫자 ${numbers}개, 따지기 ${weigh}개, 답하기 쟁점 ${debate}개·약점 ${weakness}개, 말하기 뼈대 ${speech}개`,
    );
  }
}

if (failed) {
  console.error("\n\ucf58\ud150\uce20 \uac80\uc99d \uc2e4\ud328.");
  process.exit(1);
}

console.log("\n\uac80\uc99d \ud1b5\uacfc.");
