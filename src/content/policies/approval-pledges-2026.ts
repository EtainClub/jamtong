import type { PolicyInput } from "./schema";

/**
 * 국정 지지율과 그 이유 (2026년 11월).
 *
 * 12·3 국민주권의 날 대통령 X 글 답글에 "성과는 없고 약속은 저버린 채 홍보로 여론을 바꾸려 해
 * 지지율이 떨어지고 있다"는 말이 달렸다(잼통 Voice). 지지율은 여론조사의 숫자로, 공약 진행은
 * 법·제도로 확인한 사실로 따로 적는다. 공약별 진행은 policy:pledge-check-2026,
 * 국정과제는 policy:tasks-check-2026에 있다.
 *
 * ★ 여론조사 기관의 해석은 그 기관의 주장(CLAIM)이다. 응답자가 꼽은 이유만 수치로 적는다.
 * ★ 2026-12-05 처음 등록 — 잼통 Voice 이슈 #325. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const APPROVAL_PLEDGES_2026: PolicyInput = {
  slug: "approval-pledges-2026",
  title: "국정 지지율과 그 이유 (2026년 11월)",
  scope:
    "2026년 11월 한국갤럽·리얼미터 대통령 직무 평가 결과와 응답자가 꼽은 긍정·부정 평가 이유, 조사기관의 해석",
  ministries: [],
  categories: ["institution"],
  asOf: "2026-12-05",
  rumors: [
    {
      id: "rumor-no-results",
      text: "성과는 없고 약속은 저버린 채 홍보로 여론을 바꾸려 해 지지율이 떨어지고 있다",
      claimIds: ["claim-gallup", "claim-gallup-reasons", "claim-realmeter", "claim-realmeter-why"],
    },
  ],
  claims: [
    {
      id: "claim-gallup",
      text:
        "한국갤럽이 2026년 11월 17~19일 전국 만 18세 이상에게 전화로 물은 조사에서 대통령 직무 긍정 평가는 40%(전주보다 1%포인트 상승), " +
        "부정 평가는 49%였다(95% 신뢰수준 ±3.1%포인트).",
      assertionType: "FACT",
      sourceIds: ["src-yonhap-gallup-20261120"],
      verified: true,
    },
    {
      id: "claim-gallup-reasons",
      text:
        "같은 조사에서 부정 평가자가 꼽은 이유는 경제·민생 18%, 도덕성 문제·본인 재판 회피 13%, 부동산 정책 12% 순이었고, 긍정 평가자는 " +
        "외교 24%, 경제·민생 12%, 소통 9%를 꼽았다. 한국갤럽은 부정 평가 이유 1순위가 넉 달 만에 부동산에서 경제·민생으로 바뀌었다고 설명했다.",
      assertionType: "FACT",
      sourceIds: ["src-yonhap-gallup-20261120"],
      verified: true,
    },
    {
      id: "claim-realmeter",
      text:
        "리얼미터가 11월 23~27일 전국 만 18세 이상 2,504명에게 무선 ARS로 물은 조사에서 긍정 평가는 36.3%로 전주보다 1.0%포인트 내렸고 " +
        "부정 평가는 60.6%였다(95% 신뢰수준 ±2.0%포인트, 응답률 2.6%). 11월 첫 주부터 35.9%, 36.4%, 37.3%로 오르다 내린 것이다.",
      assertionType: "FACT",
      sourceIds: ["src-mt-realmeter-20261130"],
      verified: true,
    },
    {
      id: "claim-realmeter-why",
      text:
        "리얼미터는 하락 배경으로 5개 부처 개각 인사의 전문성 논란, 조작기소 특검법 공방, 민주당 내 계파 갈등, 증시 급락과 금리 인상에 따른 " +
        "가계 부담을 들었다. 응답자에게 이유를 물은 결과가 아니라 조사기관의 해석이다.",
      assertionType: "INTERPRETATION",
      assertedBy: "리얼미터",
      sourceIds: ["src-mt-realmeter-20261130"],
      verified: true,
    },
  ],
  critiqueIds: [],
  timeline: [
    {
      id: "t-gallup",
      date: "2026-11-20",
      datePrecision: "day",
      title: "한국갤럽 긍정 40%",
      summary: "부정 이유 1순위 경제·민생.",
      claimIds: ["claim-gallup", "claim-gallup-reasons"],
    },
    {
      id: "t-realmeter",
      date: "2026-11-30",
      datePrecision: "day",
      title: "리얼미터 긍정 36.3%",
      summary: "3주 만에 하락.",
      claimIds: ["claim-realmeter"],
    },
  ],
  gaps: [
    "대통령 공약 전체의 이행률을 공식 기관이나 매니페스토실천본부 같은 독립 기관이 2026년에 평가한 결과는 찾지 못했다. 공약별 진행은 policy:pledge-check-2026에 법·제도 기준으로 적었다.",
    "\"홍보로 여론을 바꾸려 한다\"는 주장을 확인하거나 반박할 정부 홍보 예산 자료는 이 페이지에 담지 못했다(정부 광고 집행은 policy:government-ad-allocation 참고).",
  ],
  sources: [
    {
      id: "src-yonhap-gallup-20261120",
      title: "李대통령 지지율 40%…민주 36%·국힘 28%로 오차밖 與우세[한국갤럽](종합)",
      publisher: "연합뉴스(한민족센터 전재)",
      url: "https://www.koreancenter.or.kr/news/articleView.html?idxno=1442710",
      publishedAt: "2026-11-20",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-mt-realmeter-20261130",
      title: "이재명 대통령 지지율 36.3%로 3주 만에 하락…부정평가 60.6%",
      publisher: "머니투데이",
      url: "https://www.mt.co.kr/politics/2026/11/30/2026113008071515014",
      publishedAt: "2026-11-30",
      type: "press",
      license: "link-only",
    },
  ],
};
