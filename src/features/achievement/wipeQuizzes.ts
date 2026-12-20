import type { PageQuizItem } from "@/features/study/build";

// 같은 내용을 묻는 잼공 문항에 풀이 기록과 선물을 연결한다.
const quizzes = {
  "a:inbound-tourism/ox4": {
    title: "비행기 창문 닦기", before: 4, after: 8,
    bubble: "방한 외국인 관광객 역대 최다!",
    question: ["2026년 11월 12일 문체부 발표", "연간 방한객이 처음 넘은 숫자는?"],
    labels: "①②③", choices: ["2,000만 명", "2,300만 명", "3,000만 명"], correct: 0,
    lead: "1,000만 명 돌파 14년 만에", note: "2026년 11월 12일 · 문체부 추정",
    answer: "사상 처음 2,000만 명을 넘었어요.",
    instruction: "비행기 창문을 문질러 방한객 기록을 확인해 보세요!",
  },
  "a:youth-future-savings/ox1": {
    title: "통장 닦기", before: 5, after: 7,
    bubble: "2027년 청년미래적금 예산",
    question: ["지방 중소기업 우대 대상이라면", "월 20만 원 넣을 때 정부 기여금은?"],
    labels: "①②③", choices: ["1만 2천 원", "5만 원", "3만 원"], correct: 1,
    lead: "20만 원 × 25%", note: "2027년 예산 · 지방 중소기업 우대 대상",
    answer: "정부가 5만 원을 보태요.",
    instruction: "통장을 문질러 정부 기여금을 확인해 보세요!",
  },
  "a:export-surplus/ox3": {
    title: "노트북 화면 닦기", before: 1, after: 5,
    bubble: "반도체를 빼도 늘었을까?",
    question: ["2026년 1~10월, 전년 동기 대비", "반도체를 뺀 한국 수출액은?"],
    labels: "①②③", choices: ["20% 감소", "변동 없음", "20% 증가"], correct: 2,
    lead: "반도체를 뺀 수출액도", note: "20대 수출 품목 중 16개 품목에서 수출 증가",
    answer: "20% 늘었어요.",
    instruction: "노트북 화면을 문질러 결과를 확인해 보세요!",
  },
  "a:arctic-route/ox1": {
    title: "선교 유리창 닦기", before: 4, after: 7,
    bubble: "부산으로 돌아갈 땐?",
    question: ["팬스타 아크로호가 유럽에서", "부산으로 돌아온 뱃길은?"],
    labels: "①②③", choices: ["수에즈 운하", "희망봉", "북동항로"], correct: 2,
    lead: "갈 때도, 돌아올 때도", note: "국내 선사 컨테이너선 첫 북극항로 왕복",
    answer: "북동항로예요.",
    instruction: "선교 유리창을 문질러 뱃길을 확인해 보세요!",
  },
  "a:nuclear-submarine/ox2": {
    title: "잠망경 닦기", before: 1, after: 9,
    bubble: "대한민국 핵추진잠수함",
    question: ["한미 공동 팩트시트에서 미국이", "한국에 승인한 것은 무엇일까요?"],
    labels: "①②③", choices: ["연료 이전", "잠수함 건조", "작전 배치"], correct: 1,
    lead: "미국이 승인한 것은", note: "연료 조달은 후속 협의 사항",
    answer: "핵추진잠수함 건조예요.",
    instruction: "잠망경을 문질러 정답을 확인해 보세요!",
  },
  "a:oil-supply/ox3": {
    title: "차창 닦기", before: 2, after: 5,
    bubble: "기름값에 상한이 있다고?!",
    question: ["휘발유 최고가격은", "어느 가격에 적용될까요?"],
    labels: "AB", choices: ["주유소 판매가", "정유사 공급가"], correct: 1,
    lead: "정부가 상한을 둔 건", note: "정유사 → 주유소·대리점",
    answer: "정유사 공급가예요.",
    instruction: "차창을 문질러 정답을 확인해 보세요!",
  },
  "a:ai-top3/ox2": {
    title: "서버 화면 닦기", before: 6, after: 7,
    bubble: "0 하나 더 붙인 거 아냐?!",
    question: ["GPU 26만 장 이상 도입 계획,", "민간 기업 몫은 약 몇 장일까요?"],
    labels: "ABC", choices: ["5만 장", "13만 장", "21만 장"], correct: 2,
    lead: "민간 기업 도입 예정 물량", note: "전체의 약 81%",
    answer: "약 21만 장이에요.",
    instruction: "서버 화면을 문질러 숫자를 찾아보세요!",
  },
  "a:stock-market/ox1": {
    title: "주총 화면 닦기", before: 1, after: 7,
    bubble: "1주 가진 저도요?",
    question: ["개정 상법에 따르면 이사는", "누구의 이익을 공평하게 대우해야 할까요?"],
    labels: "①②③", choices: ["대주주만", "장기 주주만", "전체 주주"], correct: 2,
    lead: "1주를 가진 주주도 포함한", note: "상법 제382조의3",
    answer: "전체 주주의 이익이에요.",
    instruction: "주총 화면을 문질러 정답을 확인해 보세요!",
  },
  "a:housing-stabilization/ox1": {
    title: "창문 닦기", before: 2, after: 7,
    bubble: "누나, 수도권에 135만 호래!",
    question: ["2026~2030년 수도권 주택 공급 계획", "135만 호의 기준은?"],
    labels: "①②③", choices: ["분양", "착공", "입주"], correct: 1,
    lead: "수도권 주택 135만 호", note: "5년간 연평균 27만 호",
    answer: "착공이에요.",
    instruction: "창문을 문질러 공사 현장을 확인해 보세요!",
  },
};

export type WipeQuizData = (typeof quizzes)[keyof typeof quizzes];

export function findWipeQuiz(items: PageQuizItem[]) {
  for (const item of items) {
    if (Object.hasOwn(quizzes, item.id)) {
      return { item, quiz: quizzes[item.id as keyof typeof quizzes] };
    }
  }
}
