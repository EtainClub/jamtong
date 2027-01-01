/**
 * 2차 공공기관 지방이전 — 쉬운 설명 삽화.
 *
 * 칸과 막대는 실제 수의 비율대로 그린다. 아직 옮긴 기관이 없으므로
 * 이사가 끝난 것처럼 보이는 그림은 쓰지 않는다.
 */

const LABEL = { fontFamily: "inherit", fontWeight: 800 } as const;
const NUM = { fontVariantNumeric: "tabular-nums" } as const;

/** 340칸을 셋으로 나눈다. 칸 하나가 기관 하나다. */
export function ArPick() {
  const fillOf = (i: number) => (i < 174 ? "var(--navy)" : i < 282 ? "var(--graphite)" : "var(--stone)");
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="img"
         aria-label="공공기관 340곳 가운데 174곳은 이전, 108곳은 잔류, 58곳은 대상 아님">
      <text x={160} y={32} textAnchor="middle" fontSize={15} {...LABEL} fill="var(--ink)">칸 하나 = 기관 하나</text>
      {Array.from({ length: 340 }, (_, i) => (
        <rect key={i} x={26 + Math.floor(i / 10) * 7.9} y={48 + (i % 10) * 12} width={6} height={9} rx={1.5} fill={fillOf(i)} />
      ))}
      {[
        { x: 70, n: "174", label: "옮김(계획)", fill: "var(--navy)" },
        { x: 180, n: "108", label: "남음", fill: "var(--graphite)" },
        { x: 262, n: "58", label: "대상 아님", fill: "var(--ash)" },
      ].map((r) => (
        <g key={r.label}>
          <text x={r.x} y={194} textAnchor="middle" fontSize={18} {...LABEL} fill={r.fill} style={NUM}>{r.n}</text>
          <text x={r.x} y={214} textAnchor="middle" fontSize={12} fill="var(--smoke)">{r.label}</text>
        </g>
      ))}
    </svg>
  );
}

/** 기능이 비슷한 기관을 묶어 보낸다. */
export function ArWhere() {
  const rows = [
    { what: "금융정책·행정 지원", where: "세종", n: 27 },
    { what: "과학기술", where: "대전", n: 19 },
    { what: "기금·공제회", where: "전북", n: 15 },
    { what: "해양·무역", where: "부산", n: 14 },
  ];
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="img"
         aria-label="금융정책과 행정 지원 기관은 세종 27곳, 과학기술은 대전 19곳, 기금과 공제회는 전북 15곳, 해양과 무역은 부산 14곳">
      {rows.map((r, i) => {
        const y = 24 + i * 48;
        return (
          <g key={r.where}>
            <rect x={16} y={y} width={126} height={34} rx={8} fill="var(--navy-tint)" />
            <text x={79} y={y + 22} textAnchor="middle" fontSize={12} {...LABEL} fill="var(--navy)">{r.what}</text>
            <path d={`M150 ${y + 17} h22 m-7 -6 l7 6 l-7 6`} fill="none" stroke="var(--ash)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <text x={184} y={y + 22} fontSize={14} {...LABEL} fill="var(--ink)">{r.where}</text>
            <rect x={222} y={y + 8} width={r.n * 2} height={18} rx={4} fill="var(--navy)" />
            <text x={222 + r.n * 2 + 5} y={y + 22} fontSize={13} {...LABEL} fill="var(--navy)" style={NUM}>{r.n}</text>
          </g>
        );
      })}
      <text x={160} y={228} textAnchor="middle" fontSize={11} fill="var(--ash)">지역별 전체 기관 수 · 대표 분야만 적음</text>
    </svg>
  );
}

/** 140은 고시됐고 34는 법령을 기다린다. */
export function ArGazette() {
  const w = 264;
  const done = (w * 140) / 174;
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="img"
         aria-label="174곳 가운데 140곳 고시, 34곳은 법령 개정 대기">
      <text x={160} y={56} textAnchor="middle" fontSize={15} {...LABEL} fill="var(--ink)">이전 대상 174곳</text>
      <rect x={28} y={80} width={w} height={54} rx={10} fill="var(--pending-tint)" stroke="var(--pending)" strokeDasharray="4 4" />
      <rect x={28} y={80} width={done} height={54} rx={10} fill="var(--navy)" />
      <text x={28 + done / 2} y={114} textAnchor="middle" fontSize={20} {...LABEL} fill="var(--canvas)" style={NUM}>140</text>
      <text x={28 + done + (w - done) / 2} y={114} textAnchor="middle" fontSize={18} {...LABEL} fill="var(--pending)" style={NUM}>34</text>
      <text x={28 + done / 2} y={160} textAnchor="middle" fontSize={13} {...LABEL} fill="var(--navy)">12월 31일 고시</text>
      <text x={292} y={160} textAnchor="end" fontSize={12} {...LABEL} fill="var(--pending)">법령 먼저</text>
      <text x={160} y={206} textAnchor="middle" fontSize={12} fill="var(--ash)">실제 이사는 2027년 하반기부터(예정)</text>
    </svg>
  );
}

/** 한국은행과 세종 사이에 국회의 문이 닫혀 있다. */
export function ArBok() {
  const bank = (x: number, ghost: boolean) => (
    <g fill={ghost ? "none" : "var(--navy)"} stroke={ghost ? "var(--ash)" : "none"} strokeWidth={2} strokeDasharray={ghost ? "4 4" : undefined}>
      <path d={`M${x} 104 L${x + 36} 80 L${x + 72} 104 Z`} />
      {[6, 24, 42, 60].map((dx) => <rect key={dx} x={x + dx} y={110} width={7} height={40} />)}
      <rect x={x} y={154} width={72} height={9} />
    </g>
  );
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="img"
         aria-label="서울의 한국은행이 세종으로 가려면 국회가 한국은행법을 고쳐야 함">
      {bank(20, false)}
      {bank(228, true)}
      <text x={56} y={186} textAnchor="middle" fontSize={13} {...LABEL} fill="var(--navy)">지금: 서울</text>
      <text x={264} y={186} textAnchor="middle" fontSize={13} {...LABEL} fill="var(--smoke)">계획: 세종</text>
      <path d="M100 134 h26 M194 134 h26" stroke="var(--ash)" strokeWidth={2} strokeDasharray="4 4" />
      <rect x={130} y={84} width={60} height={82} rx={6} fill="var(--pending-tint)" stroke="var(--pending)" strokeWidth={2.5} />
      <path d="M160 84 V166" stroke="var(--pending)" strokeWidth={2} />
      <circle cx={153} cy={126} r={3} fill="var(--pending)" />
      <circle cx={167} cy={126} r={3} fill="var(--pending)" />
      <text x={160} y={70} textAnchor="middle" fontSize={14} {...LABEL} fill="var(--pending)">국회: 법 개정</text>
      <text x={160} y={218} textAnchor="middle" fontSize={12} fill="var(--ash)">언제, 얼마나 옮길지는 미정</text>
    </svg>
  );
}
