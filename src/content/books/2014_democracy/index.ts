import { bookSchema, type Book } from "../schema";
import { bodyOf, loadChapter, minutesOf } from "../body";
import { CHAPTERS } from "./chapters";

/**
 * 『오직 민주주의, 꼬리를 잡고 몸통을 흔들다』 (리북, 2014).
 *
 * 서른여섯 편(프롤로그 1, 챕터 1의 4편, 챕터 2의 14편, 챕터 3의 17편)을
 * 요약으로 옮겼다. 본문은 `text/`에서 빌드 때 읽어 붙인다.
 *
 * ★ 서지 정보의 출처는 아직 한국어 위키백과다(`verified: false`).
 *   출판사나 국립중앙도서관 자료로 대조하면 true로 올린다.
 *
 * ★ 여기 실린 본문은 저자의 문장이 아니다(bodyKind: "summary").
 *   각 장은 출간 시점(2014년)의 기록과 구상을 요약한 것이다.
 *
 * 01~19.md 제목 줄의 마크다운 굵게 표시(`**`)와 프롤로그의 "요약:"을 다듬고,
 * 02~19.md 제목의 " - "는 가름표(`—`)로 바꾼다.
 */

const chapters = CHAPTERS.map((meta, index) => {
  const loaded = loadChapter("2014_democracy", meta.file, meta.drop);

  return {
    id: `democracy-${meta.file.replace(".md", "")}`,
    slug: meta.slug,
    order: index + 1,
    title: loaded.title
      .replace(/^\*\*|\*\*$/g, "")
      .replace(/\s*요약:\s*/, ": ")
      .replace(" - ", " — "),
    summary: meta.summary,
    minutes: minutesOf(loaded),
    easy: { lead: meta.lead, points: meta.points },
    body: bodyOf(loaded, meta.cutAt),
    bodyKind: "summary" as const,
    bodySource: `『오직 민주주의, 꼬리를 잡고 몸통을 흔들다』 ${index + 1}장`,
    truncated: meta.truncated,
    actions: meta.actions,
    shorts: meta.shorts ?? [],
  };
});

export const DEMOCRACY_BOOK: Book = bookSchema.parse({
  id: "book-democracy",
  slug: "only-democracy",
  title: "오직 민주주의, 꼬리를 잡고 몸통을 흔들다",
  publisher: "리북",
  year: 2014,
  tone: "moss",
  source: {
    title: "이재명 — 저서",
    publisher: "한국어 위키백과",
    url: "https://ko.wikipedia.org/wiki/%EC%9D%B4%EC%9E%AC%EB%AA%85",
    verified: false,
  },
  note: "2014년 민선 5기 성남시장 임기 말에 낸 책입니다. 프롤로그는 소년노동자에서 시립의료원 운동을 거쳐 시장이 되기까지, 1부(챕터 1)는 방송인 김미화와의 대담, 2부(챕터 2)는 탄천 출근길과 소통을 다룬 에세이, 3부는 모라토리엄 극복·시립의료원·공약이행·제1공단·대장동·노상방담 등 민선 5기 성남 시정 17편을 담고 있습니다. 여기 실린 글은 저자의 문장이 아니라 우리가 읽고 다시 쓴 요약이며, 수와 구상은 2014년 출간 시점의 것입니다.",
  chapters,
});
