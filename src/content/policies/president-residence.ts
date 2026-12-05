import type { PolicyInput } from "./schema";

/**
 * 대통령 한남동 관저 거주와 청와대 관저 이전.
 *
 * 12·3 국민주권의 날 대통령 X 글 답글에 "내란을 말하면서 내란의 상징인 한남동 관저에 계속
 * 머무는 것은 앞뒤가 맞지 않는다"는 말이 달렸다(잼통 Voice). 왜 한남동에 사는지, 청와대 관저로
 * 언제 옮기는지를 청와대 설명과 보도로 적는다.
 *
 * ★ 2026-12-05 처음 등록 — 잼통 Voice 이슈 #323. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const PRESIDENT_RESIDENCE: PolicyInput = {
  slug: "president-residence",
  title: "대통령 한남동 관저 거주와 청와대 관저 이전",
  scope:
    "이재명 대통령이 취임 뒤 한남동 관저에 머문 경위와 청와대의 설명, 2025년 12월 집무실의 청와대 복귀, 관저 이전이 늦어진 이유와 일정",
  ministries: ["청와대"],
  categories: ["institution"],
  asOf: "2026-12-05",
  rumors: [
    {
      id: "rumor-hannam",
      text: "내란을 말하면서 정작 내란의 상징인 한남동 관저에 계속 머무는 것은 앞뒤가 맞지 않는다",
      claimIds: ["claim-since", "claim-why-hannam", "claim-delay", "claim-year-end"],
    },
  ],
  claims: [
    {
      id: "claim-since",
      text:
        "이재명 대통령은 취임 직후인 2025년 6월 5일부터 김혜경 여사와 함께 윤석열 전 대통령 부부가 쓰던 서울 한남동 관저에서 지내고 있다.",
      assertionType: "FACT",
      sourceIds: ["src-dt-20261012", "src-residence-fnnews-20261012"],
      verified: true,
    },
    {
      id: "claim-why-hannam",
      text:
        "대통령실은 청와대 보수와 집무실 이전을 마칠 때까지 한남동 관저를 쓰겠다며, 다른 공간을 쓰면 생길 해당 기관의 업무 차질과 이사 비용 등을 " +
        "고려한 결정이라고 설명했다.",
      assertionType: "CLAIM",
      assertedBy: "대통령실",
      sourceIds: ["src-dt-20261012"],
      verified: true,
    },
    {
      id: "claim-office",
      text: "대통령 집무실은 2025년 12월 29일 용산에서 청와대로 돌아왔다. 관저 이전은 보수 공사가 길어지며 늦춰져 집무실과 관저가 떨어진 상태가 이어졌다.",
      assertionType: "FACT",
      sourceIds: ["src-dt-20261012", "src-residence-fnnews-20261012"],
      verified: true,
    },
    {
      id: "claim-delay",
      text:
        "청와대는 2026년 상반기 관저 이전을 목표로 했다. 대통령 비서실은 국회 서면 답변에서 청와대 관저를 점검한 결과 \"대국민 개방 과정에서 " +
        "이뤄진 훼손과 3년 이상 방치로 인해 심각한 노후화가 확인됐다\"고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "대통령 비서실",
      sourceIds: ["src-thereport-20261029", "src-residence-fnnews-20261012"],
      verified: true,
    },
    {
      id: "claim-year-end",
      text:
        "청와대는 2026년 10월 12일 관저와 부속시설 정비가 마무리 단계라며 \"건물 시운전, 이사 준비 등을 거쳐 연내 가능토록 준비 중\"이라고 밝혔다. " +
        "10월 27일에는 11월 초 이사설을 \"사실이 아니다\"라고 하면서 \"연내 관저 이사를 완료할 예정\"이고 \"이사 날짜는 경호 사항이기에 특정하지 않는다\"고 했다.",
      assertionType: "CLAIM",
      assertedBy: "청와대",
      sourceIds: ["src-ohmynews-20261012", "src-newsis-20261027"],
      verified: true,
    },
    {
      id: "claim-residents",
      text:
        "대통령 비서실은 개혁신당 천하람 의원의 서면 질의에 \"현재 관저에는 이재명 대통령 내외분과 차남이 거주하고 있다\"고 답했다. 이사 뒤 " +
        "한남동 관저를 어떻게 쓸지는 \"검토되거나 결정된 사항이 없다\"고 했다.",
      assertionType: "FACT",
      sourceIds: ["src-thereport-20261029"],
      verified: true,
    },
  ],
  critiqueIds: [],
  timeline: [
    {
      id: "t-move-in",
      date: "2025-06-05",
      datePrecision: "day",
      title: "한남동 관저 거주 시작",
      summary: "취임 직후.",
      claimIds: ["claim-since"],
    },
    {
      id: "t-office",
      date: "2025-12-29",
      datePrecision: "day",
      title: "집무실 청와대 복귀",
      summary: "관저는 보수 중.",
      claimIds: ["claim-office"],
    },
    {
      id: "t-year-end",
      date: "2026-10-27",
      datePrecision: "day",
      title: "청와대 \"연내 관저 이사 완료\"",
      summary: "날짜는 경호 사항.",
      claimIds: ["claim-year-end"],
    },
  ],
  gaps: [
    "2026년 12월 5일 현재 청와대 관저로 실제 이사했는지는 보도로 확인하지 못했다.",
    "청와대 관저 보수 공사의 비용은 공개된 수치를 찾지 못했다.",
  ],
  sources: [
    {
      id: "src-dt-20261012",
      title: "李대통령, 연내 청와대 관저 입주 추진…\"11월 이사는 미확정\"",
      publisher: "디지털타임스",
      url: "https://www.dt.co.kr/article/12088590",
      publishedAt: "2026-10-12",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-residence-fnnews-20261012",
      title: "李대통령, 연내 청와대 관저로 이사하나…靑 \"마무리 단계\"",
      publisher: "파이낸셜뉴스",
      url: "https://www.fnnews.com/news/202610121605348616",
      publishedAt: "2026-10-12",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-ohmynews-20261012",
      title: "이 대통령, 연내 한남동 관저서 청와대로 이사",
      publisher: "오마이뉴스",
      url: "https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003274625",
      publishedAt: "2026-10-12",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-newsis-20261027",
      title: "靑 '이 대통령 다음달 초 청와대 관저 이사 사실 아냐…연내 완료'",
      publisher: "뉴시스(뉴스통 전재)",
      url: "https://www.newstong.co.kr/view3.aspx?seq=14775008",
      publishedAt: "2026-10-27",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-thereport-20261029",
      title: "\"한남동 관저에 이재명 대통령 내외와 차남 거주\"",
      publisher: "더리포트",
      url: "https://www.thereport.co.kr/news/articleView.html?idxno=92824",
      publishedAt: "2026-10-29",
      type: "press",
      license: "link-only",
    },
  ],
};
