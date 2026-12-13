import { useId } from "react";
import styles from "./detective.module.css";

export const objects = ["봉인 편지", "사진기", "수첩", "열쇠", "유리병", "회중시계"];

export function Artifact({ id }: { id: number }) {
  return <svg viewBox="0 0 64 64" aria-hidden="true" fill="#ffda76" stroke="#4b3025" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
    {[
      <g key="letter" transform="rotate(-10 32 32)">
        <rect x="5" y="13" width="54" height="39" rx="4" fill="#fff3c8"/>
        <path d="M6 48l21-17h10l21 17" fill="#f3d696"/><path d="M6 16l26 21 26-21" fill="#fff9e7"/>
        <circle cx="32" cy="35" r="8" fill="#df5045"/><path d="M29 34l3-2" stroke="#ffbf9a"/>
      </g>,
      <g key="camera">
        <path d="M12 22V13h9v9m5-2 3-9h14l3 9" fill="#e6c799"/>
        <rect x="4" y="18" width="56" height="35" rx="6" fill="#495d63"/>
        <path d="M5 29h54v-6q0-5-5-5H10q-5 0-5 5Z" fill="#ffdeb2"/>
        <circle cx="34" cy="36" r="14" fill="#ffcb71"/><circle cx="34" cy="36" r="9" fill="#21616f"/>
        <path d="M32 31l-3 3" stroke="#cafff4"/><circle cx="13" cy="36" r="3" fill="#fa7656"/>
      </g>,
      <g key="book" transform="rotate(12 32 32)">
        <rect x="12" y="8" width="40" height="49" rx="5" fill="#fff5cf"/>
        <rect x="12" y="5" width="40" height="45" rx="5" fill="#d95742"/>
        <path d="M20 6v43M38 51v10l4-4 4 4V51"/>
        <path d="M27 16h18v13H27z" fill="#fff3cc"/><path d="M31 22h10" strokeWidth="2"/>
      </g>,
      <g key="key" transform="rotate(40 32 32)">
        <path d="M28 28h8v18h9v11H28z" /><circle cx="32" cy="18" r="14"/><circle cx="32" cy="18" r="6" fill="#af7437"/>
        <path d="M23 15q1-5 6-6M32 34v15" stroke="#fff8c2"/>
      </g>,
      <g key="flask">
        <path d="M24 7h16l-2 12H26Z" fill="#b97542"/><path d="M23 16h18v5h-2v5a18 18 0 1 1-14 0v-5h-2Z" fill="#ddfff5"/>
        <path d="M16 39q6-6 15-1t17 0a16 16 0 1 1-32 1" fill="#45c9be" strokeWidth="1.5"/>
        <path d="M21 40q0-5 6-8" stroke="#fff"/><circle cx="39" cy="45" r="2" stroke="white"/>
      </g>,
      <g key="watch" transform="rotate(14 32 32)">
        <circle cx="32" cy="10" r="8" fill="none"/><path d="M27 10h10v10H27z"/>
        <circle cx="32" cy="37" r="23"/><circle cx="32" cy="37" r="17" strokeWidth="2" fill="#fff6d3"/>
        <path d="M32 24v13l9-5"/><circle cx="32" cy="37" r="2" fill="#ea7156"/>
      </g>,
    ][id]}
  </svg>;
}

function Fern({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} stroke="#235143" strokeWidth="2">
    {[-68,-35,0,32,63].map((a,i) => <g key={a} transform={`rotate(${a}) scale(1 ${i%2 ? .83 : 1})`}>
      <path d="M0 1Q-22-19-5-46Q14-39 0 1Z" fill={["#65a951","#a4cf58","#469758","#90c55b","#52a768"][i]}/>
      <path d="M0 0l-4-33" stroke="#326c46" fill="none"/>
    </g>)}
  </g>;
}

function Detective() {
  return <g stroke="#492e27" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M154 199q-30 2-30-31q2-16 14-9q7 4 4 15l19 3" fill="#eb9749"/>
    <path d="M155 201q-6-68 46-67t43 67" fill="#b97440"/>
    <path d="M166 152l14 30 9-7 11 17 13-16 9 5 12-28" fill="#ffcb78"/>
    <path d="M168 155l63-8-6 15-35 6-20-4Z" fill="#d64e3e"/>
    <g className={styles.cat}>
      <path d="M151 111 150 63Q151 47 183 76Q201 68 220 79Q256 52 253 74L249 110Q264 160 201 160T151 111" fill="#f4a54e"/>
      <path d="M156 92l-1-23 19 14M230 84l17-12-2 23" fill="#e48769" strokeWidth="2"/>
      <path d="M153 122Q167 109 181 125Q198 109 218 123Q235 109 248 122Q248 156 201 158T153 122" fill="#fff3d5" stroke="none"/>
      <path d="M151 110l11 4m-12 5 11 3m81-12 8-2m-8 10 8-2" stroke="#a25330"/>
      <g fill="#3a2722" className={styles.eyes}>
        <ellipse cx="178" cy="120" rx="4" ry="6"/><ellipse cx="222" cy="120" rx="4" ry="6"/>
      </g>
      <path d="M196 127h8l-4 4zM200 132q-6 9-11 1m11-1q4 9 11 1" fill="none" strokeWidth="2.8"/>
      <path d="M166 131h9m49 0h9" stroke="#f59a7f" strokeWidth="5"/>
      <path d="M153 93q6-42 49-42t46 42" fill="#b87942"/>
      <path d="M178 88q0-30 24-37 14 7 19 36M171 65q26 10 60-2" stroke="#805130" fill="none" strokeWidth="2"/>
      <ellipse cx="201" cy="50" rx="7" ry="5" fill="#785032"/>
      <path d="M149 91Q196 78 241 89Q254 101 230 101L182 99Q142 108 149 91Z" fill="#d3924e"/>
      <path d="M163 94q31-9 75 1" stroke="#ffce83" fill="none"/>
      <path d="M203 69q-3-16 15-19-2 18-15 19" fill="#97c553" strokeWidth="2"/>
    </g>
    <path d="M236 140l25 25" strokeWidth="13"/><path d="M236 140l25 25" stroke="#aa6338" strokeWidth="7"/>
    <circle cx="222" cy="121" r="27" fill="#ffcf68"/>
    <circle cx="222" cy="121" r="21" fill="#9eddde"/>
    <ellipse cx="222" cy="122" rx="7" ry="10" fill="#392925"/>
    <path d="M208 115q2-6 8-8m9 7 3-2" stroke="#fff" strokeWidth="4"/>
    <path d="M151 196q-5-21 14-20t16 20Zm95-42q6-11 18-4 14 10 1 21t-19-1q-10-6 0-16" fill="#ffedc3"/>
    <path d="M159 194v-5m10 5v-5m83-30 5-5m1 11 5-5" strokeWidth="2"/>
  </g>;
}

export function Conservatory({ variant }: { variant: number }) {
  const uid = useId();
  const sky = ["#8dded8","#ffad80","#6f79bb"][variant];
  return <svg className={styles.art} viewBox="0 0 400 246" aria-hidden="true">
    <defs>
      <linearGradient id={uid+"sky"} x2="0" y2="1"><stop stopColor={sky}/><stop offset="1" stopColor="#fff6ba"/></linearGradient>
      <linearGradient id={uid+"wood"} x2="0" y2="1"><stop stopColor="#f6bf76"/><stop offset="1" stopColor="#b96f42"/></linearGradient>
    </defs>
    <rect width="400" height="246" fill={`url(#${uid}sky)`}/>
    <circle cx="263" cy="46" r="27" fill="#fff6b7"/>
    <path d="M0 70Q60 60 101 92Q142 44 193 95Q237 81 264 99Q342 32 400 72V200H0" fill="#8cc789"/>
    <path d="M0 120Q76 74 179 149Q268 76 400 103V197H0" fill="#509b75"/>
    <path d="M87 0h35L74 172H44ZM231 0h13l-70 149h-13ZM288 0h68L155 222h-60Z" fill="#fffbdc" opacity=".22"/>
    <g stroke="#316358" strokeWidth="8" fill="none">
      <path d="M0 90H400M127 0v176M273 0v176M200 0v45M46 160Q46-10 203-10T354 160"/>
      <path d="M0 12H400" strokeWidth="16"/>
    </g>
    <path d="M0 9H400M127 0v155M273 0v155" stroke="#83ad7b" strokeWidth="2"/>
    {[0,1].map(i => <g key={i} transform={i ? "translate(400) scale(-1 1)" : undefined}>
      <rect y="36" width="89" height="160" fill="#5d3c2f"/>
      <path d="M5 47h77v46H5Zm0 69h77v58H5Z" fill="#835036"/>
      {[36,103,174].map(y => <g key={y}><rect x="-5" y={y} width="105" height="12" rx="4" stroke="#543529" strokeWidth="3" fill="#bd7241"/><path d={`M0 ${y+2}h95`} stroke="#ffc980" strokeWidth="3"/></g>)}
      <Fern x={8} y={45} scale={1.3}/><Fern x={63} y={24} scale={.82}/>
      <Fern x={111} y={164} scale={.85}/><path d="M88 157h47l-6 33H94Z" fill="#d8774e" stroke="#623f2c" strokeWidth="3"/>
      <rect x="84" y="153" width="55" height="11" rx="4" fill="#ffae69" stroke="#623f2c" strokeWidth="3"/>
      <path d="M100 0q23 44-7 104" fill="none" stroke="#255341" strokeWidth="3"/>
      {Array.from({length:6},(_,n) => <path key={n} transform={`translate(${106-n*n*.46} ${n*15+6}) scale(${n%2?1:-1} 1)`} d="M0 0Q-17-6-15 15Q-1 15 0 0Z" fill={n%3?"#569951":"#9ac94b"} stroke="#346543" strokeWidth="2"/>)}
    </g>)}
    <path d="M115 12Q205 65 298 13" fill="none" stroke="#60402d" strokeWidth="2"/>
    {[133,165,200,236,270].map((x,i) => <g key={x} transform={`translate(${x} ${[23,33,38,35,26][i]})`}><circle r="10" fill="#fff195" opacity=".35"/><circle r="5" fill="#fff8b6" stroke="#af7438" strokeWidth="1.5"/></g>)}
    <Detective/>
    <path d="M0 187H400V246H0Z" fill={`url(#${uid}wood)`} stroke="#613928" strokeWidth="4"/>
    <path d="M0 193H400M0 226H400M37 193l-12 33m300 0 13 20" stroke="#a55732" strokeWidth="2"/>
    <path d="M143 209q28-9 58 2 26-10 56-2l9 26q-41-5-65 3-23-6-65-3Z" stroke="#69452e" strokeWidth="3" fill="#fff5cc"/>
    <path d="M201 212v25m-52-19 35 1m-38 6 30 1m38-8 36-2m-38 10 24-2" stroke="#cd9e66" strokeWidth="3"/>
    <Fern x={5} y={250} scale={1.25}/><Fern x={395} y={250} scale={1.35}/>
  </svg>;
}

export function DetectiveBadge() {
  return <svg width="74" height="66" viewBox="100 30 200 180" aria-hidden="true">
    <circle cx="200" cy="124" r="80" fill="#ffe28b"/>
    <Detective />
    <path fill="#ffda72" d="m129 48 6 15 13 5-13 5-6 16-5-16-13-5 13-5zm144 42 5 12 12 5-12 4-5 13-4-13-12-4 12-5z"/>
  </svg>;
}
