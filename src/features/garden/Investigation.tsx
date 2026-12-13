import { useRef, useState } from "react";
import Link from "next/link";
import { Artifact, Conservatory, objects } from "./DetectiveArt";
import { gardenFeedback } from "./feedback";
import { investigation } from "./clueLayout";
import { KIND_LABEL } from "./parts";
import type { Case } from "./types";
import css from "./detective.module.css";

const positions = [[11,31],[89,31],[11,59],[89,59],[24,83],[76,83]];

export function Investigation({ c, variant, pick }: {
  c: Case; variant: number; pick: (i: number) => void;
}) {
  const [{ shelf, clues }] = useState(() => investigation(c.id));
  const [found, setFound] = useState<number[]>([]);
  const [excluded, setExcluded] = useState<number[]>([]);
  const [active, setActive] = useState(-1);
  const [hint, setHint] = useState(-1);
  const [message, setMessage] = useState("");
  const scene = useRef<HTMLDivElement>(null);
  const option = c.options[active];
  const note = option?.note;
  const remaining = clues.findIndex((_,i) => !found.includes(i));

  function inspect(id: number) {
    const i = clues.indexOf(id);
    if (i < 0) {
      setMessage(objects[id] + "에는 단서가 없어요. 그림자를 봐요!");
      gardenFeedback("tap");
      return;
    }
    if (!found.includes(i)) {
      setFound([...found,i]);
      gardenFeedback("plant");
    } else gardenFeedback("tap");
    setMessage("");
    setHint(-1);
    setActive(i);
    requestAnimationFrame(() => {
      const article = scene.current?.closest("article");
      if (article && article.getBoundingClientRect().bottom > window.innerHeight - 76) {
        article.scrollIntoView({ block: "start" });
      }
    });
  }
  function submit() {
    if (!option || excluded.includes(active)) return;
    if (!option.answer) setExcluded([...excluded, active]);
    pick(active);
  }

  return <>
    <div ref={scene} className={css.scene}>
      <Conservatory variant={variant} />
      {shelf.map((id, pos) => {
        const i = clues.indexOf(id);
        return <button type="button" key={id} className={css.prop}
          style={{left: positions[pos][0]+"%", top: positions[pos][1]+"%"}}
          aria-label={objects[id]+" 조사"} data-found={found.includes(i)}
          data-guide={hint >= 0 && hint === i} onClick={() => inspect(id)}>
          <Artifact id={id}/>
        </button>;
      })}
    </div>
    <div className={css.tray}>
      <div className={css.count}>단서 <b>{found.length}/3</b></div>
      {clues.map((id,i) => <button key={id} type="button" data-found={found.includes(i)}
        data-out={excluded.includes(i)} aria-pressed={i === active}
        aria-label={objects[id] + (excluded.includes(i) ? " 제외됨" : found.includes(i) ? " 단서 읽기" : " 위치 힌트")}
        onClick={() => {
          if (found.includes(i)) inspect(id);
          else { setHint(i); setMessage(objects[id]+"을 찾아보세요!"); }
        }}><Artifact id={id}/></button>)}
      <button type="button" className={css.hint} disabled={remaining < 0}
        onClick={() => { setHint(remaining); setMessage(objects[clues[remaining]]+"을 찾아보세요!"); }}>
        {remaining < 0 ? "완료" : "힌트"}
      </button>
    </div>
    <div aria-live="polite" className={css.status}>
      {message || (active < 0 ? "그림자와 같은 물건을 온실에서 찾아요!" : remaining < 0 ? "단서를 눌러 비교하고 근거를 제출해요." : "다른 단서도 찾아볼까요?")}
    </div>
    {note && <div key={active} className={css.evidence}>
      <header>
        <Artifact id={clues[active]}/>
        <b>{KIND_LABEL[note.kind]}{note.by && " · " + note.by}{note.verified === false && " · 미검증"}</b>
        <span>{note.sourceTitle}</span>
      </header>
      <p>{note.text}</p>
      {excluded.includes(active) ? <div role="status" className={css.wrong}>
        이건 <Link href={option.href} target="_blank" rel="noopener noreferrer">「{option.policyTitle}」</Link> 이야기예요. 다른 단서를 골라요.
      </div> : <button className={css.submit} type="button" onClick={submit}>이 근거로 사건 해결하기</button>}
    </div>}
  </>;
}
