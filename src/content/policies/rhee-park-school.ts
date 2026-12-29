import type { PolicyInput } from "./schema";

/**
 * 리박스쿨: 늘봄학교 전수조사, 교육부 대책, 대표 재판.
 *
 * 대통령 X 글 답글에 "리박스쿨 같은 극우 세력이 청소년과 대학생에게 미치는 영향을 조사하고 대책을
 * 세워야 한다"는 말이 달렸다(잼통 Voice). 이미 이뤄진 조사와 대책이 무엇이고 어디까지인지 적는다.
 *
 * ★ 2026년 12월 학생 집회의 배후 주장은 policy:student-rallies-2026에 있다.
 * ★ 2026-12-29 처음 등록 — 잼통 Voice 이슈 #339. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const RHEE_PARK_SCHOOL: PolicyInput = {
  slug: "rhee-park-school",
  title: "리박스쿨: 늘봄학교 조사 결과와 교육 중립성 대책",
  scope:
    "2025년 교육부의 리박스쿨 관련 늘봄학교 강사 전수조사, 2025년 11월 교육 중립성 대응 방안, 손효숙 대표의 댓글 여론조작 혐의 재판",
  ministries: ["교육부"],
  categories: ["institution"],
  asOf: "2026-12-29",
  rumors: [
    {
      id: "rumor-investigate",
      text: "리박스쿨 같은 극우 세력이 청소년과 대학생에게 미치는 영향을 조사하고 대책을 세워야 한다",
      claimIds: ["claim-survey", "claim-survey-limit", "claim-measures", "claim-alt-schools", "claim-trial"],
    },
  ],
  claims: [
    {
      id: "claim-survey",
      text:
        "교육부는 전국 모든 초등학교를 두 차례 전수조사해, 2021년부터 5년 동안 리박스쿨과 관련된 늘봄학교 강사 159명이 298개 초등학교에서 " +
        "수업했다고 2025년 7월 10일 발표했다. 관련 단체 11곳이 학교와 직접 계약한 사례는 없었다.",
      assertionType: "FACT",
      sourceIds: ["src-rp-sedaily-20250710"],
      verified: true,
    },
    {
      id: "claim-survey-limit",
      text:
        "159명 가운데 155명은 관련 단체의 민간 자격증을 딴 사람이다. 교육부는 대부분 과학·예술 수업이었고 역사 프로그램은 없었으며, 1차 조사에서 " +
        "나온 57개교를 현장 점검한 결과 교육 중립성을 어긴 경우는 없었다고 밝혔다.",
      assertionType: "CLAIM",
      assertedBy: "교육부",
      sourceIds: ["src-rp-sedaily-20250710"],
      verified: true,
    },
    {
      id: "claim-measures",
      text:
        "교육부와 17개 시도교육청은 2025년 11월 10일 대응 방안을 확정했다. 학교 강사가 교육 중립성을 어기면 수업에서 빼고 계약을 해지하며, " +
        "늘봄·방과후 강사의 중립성 의무를 법에 적고 결격사유를 새로 두며, 학부모에게 프로그램과 강사 정보를 공개한다는 내용이다.",
      assertionType: "FACT",
      sourceIds: ["src-rp-khan-20251110"],
      verified: true,
    },
    {
      id: "claim-alt-schools",
      text:
        "같은 방안에는 학교 밖도 들어 있다. 등록 대안교육기관은 정기점검하고 부적절하면 예산 지원을 끊거나 등록을 취소하며, 미인가 교육시설이 " +
        "폐쇄명령을 따르지 않으면 이행강제금을 물리는 규정을 마련하기로 했다.",
      assertionType: "FACT",
      sourceIds: ["src-rp-khan-20251110"],
      verified: true,
    },
    {
      id: "claim-trial",
      text:
        "손효숙 리박스쿨 대표는 2025년 대선을 앞두고 댓글 여론조작을 벌인 혐의(공직선거법 위반 등)로 기소돼 2026년 6월 8일 서울중앙지법에서 " +
        "첫 공판을 받았다. 손 대표 측은 컴퓨터 등 장애 업무방해 혐의만 인정하고 나머지는 부인했다. 유죄가 확정된 것이 아니다.",
      assertionType: "FACT",
      sourceIds: ["src-rp-khan-20260608"],
      verified: true,
    },
    {
      id: "claim-late",
      text:
        "경향신문은 이 대책을 강사들의 중립성 위반 의혹이 불거진 뒤 \"뒤늦게 마련된 조치\"라고 평가했고, 대안교육기관은 등록제로 예산까지 지원하면서도 " +
        "운영 실태 감독이 약했다는 지적을 전했다.",
      assertionType: "OPINION",
      sourceIds: ["src-rp-khan-20251110"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-late"],
  timeline: [
    { id: "t-survey", date: "2025-07-10", datePrecision: "day", title: "교육부 전수조사 결과", summary: "강사 159명, 298개교.", claimIds: ["claim-survey", "claim-survey-limit"] },
    { id: "t-measures", date: "2025-11-10", datePrecision: "day", title: "교육 중립성 대응 방안 확정", summary: "수업 배제·계약 해지, 대안교육기관 점검.", claimIds: ["claim-measures", "claim-alt-schools"] },
    { id: "t-trial", date: "2026-06-08", datePrecision: "day", title: "손효숙 대표 첫 공판", summary: "업무방해만 인정.", claimIds: ["claim-trial"] },
  ],
  gaps: [
    "2차 조사에서 나온 241개교의 현장점검 결과와, 대응 방안에 담긴 법 개정이 끝났는지는 찾지 못했다.",
    "손효숙 대표의 1심 선고 보도는 2026년 12월 29일 현재 찾지 못했다.",
    "정부가 대학생을 대상으로 리박스쿨의 영향을 조사했다는 자료는 찾지 못했다. 확인된 조사는 초등학교 늘봄학교에 대한 것이다.",
  ],
  sources: [
    { id: "src-rp-sedaily-20250710", title: "리박스쿨 관련 늘봄강사 116명 추가 확인", publisher: "서울경제", url: "https://www.sedaily.com/article/14090083", publishedAt: "2025-07-10", type: "press", license: "link-only" },
    { id: "src-rp-khan-20251110", title: "'리박스쿨 사태'에 뒤늦게 칼 뽑은 교육부···중립성 위반 강사·교육시설 관리감독 강화", publisher: "경향신문", url: "https://www.khan.co.kr/article/202511100825001", publishedAt: "2025-11-10", type: "press", license: "link-only" },
    { id: "src-rp-khan-20260608", title: "'댓글 조작 의혹' 리박스쿨 손효숙…\"자발적 활동\" 주장", publisher: "경향신문", url: "https://www.khan.co.kr/article/202606082045005", publishedAt: "2026-06-08", type: "press", license: "link-only" },
  ],
};
