import { claimSchema } from "@/content/schema";
import { EX_RESTAREA_2026, MTN_RESTAREA_FEE_2026, NEWSIS_RESTAREA_REFORM_2026 } from "@/content/sources";

import { cartelSchema, type CartelEntry, type CartelInput } from "./schema";

/**
 * 휴게소 — 구조를 적을 수 있는 드문 표적.
 *
 * 열둘 가운데 "무엇이 문제인가"를 근거를 달아 적을 수 있는 몇 안 되는
 * 자리다. 값이 비싸다는 것은 평가지만, 도로공사에서 운영업체를 거쳐
 * 입점매장으로 이어지는 **다단계 구조**는 자료에 적힌 사실이다.
 *
 * ★ 2026-12-13 갱신 — 국토부 개편안(7월, 도성회 배제 포함)과 시범사업 착수(10월 30일),
 *   전국 203개 휴게소 평균 수수료율 33.2%(의원실 분석)를 더했다. 도성회는 도로공사 퇴직자
 *   단체라 「관료」의 전관 문제와도 닿지만, 조치가 휴게소 개편 안에 있어 여기 둔다.
 *
 * ★ 값이 내렸다고 적지 않는다.
 *   자료가 말하는 것은 "낮아질 것으로 기대한다"까지다. 시범이 돌기 시작한
 *   지 얼마 되지 않았고 아무도 아직 재지 않았다. 기대를 결과로 옮기는 것이
 *   이 자리에서 가장 하기 쉬운 잘못이다.
 */

const claims = [
  claimSchema.parse({
    id: "ct-restarea-tiers",
    text:
      "고속도로 휴게소는 한국도로공사에서 휴게소 운영업체를 거쳐 입점매장으로 이어지는 다단계 임대 구조였고, 단계마다 수수료가 붙었다. 도로공사는 공사가 입점매장과 직접 계약하면 그 구조가 단순해져 입점매장이 부담하던 수수료율이 대폭 낮아진다고 밝혔다.",
    assertionType: "FACT",
    sourceIds: [EX_RESTAREA_2026.id],
    verified: true,
  }),
  claimSchema.parse({
    id: "ct-restarea-fee-rate",
    text:
      "더불어민주당 조인철 의원이 한국도로공사 자료를 분석한 결과, 2026년 기준 직영 등을 제외한 전국 203개 휴게소의 평균 수수료율은 33.2%였고 40%를 넘는 곳이 28곳이었다.",
    assertionType: "FACT",
    sourceIds: [MTN_RESTAREA_FEE_2026.id],
    verified: true,
  }),
  claimSchema.parse({
    id: "ct-restarea-doseong",
    text:
      "국토교통부는 2026년 7월 9일 휴게소 개편안에서 한국도로공사 퇴직자 단체인 도성회와 그 자회사가 앞으로 휴게소 사업에 참여하지 못하게 하고, 운영 중인 6곳은 즉시 매각하도록 도성회 정관을 개정한다고 밝혔다.",
    assertionType: "FACT",
    sourceIds: [NEWSIS_RESTAREA_REFORM_2026.id],
    verified: true,
  }),
];

const raw: CartelInput = {
  id: "rest-area",
  slug: "rest-area",
  name: "휴게소",
  summary:
    "고속도로 휴게소의 임대 구조가 어떻게 바뀌고 있는지. 다단계 구조를 없애는 개편안이 나왔고 여덟 곳 직계약 시범은 2027년 설 연휴 개장을 준비 중입니다. 값이 내렸는지는 아직 재지 않았습니다.",
  problems: [
    {
      id: "rp-tiers",
      text:
        "도로공사에서 운영업체를 거쳐 입점매장으로 이어지는 다단계 임대 구조였고, 단계마다 수수료가 붙었습니다. 그 수수료가 음식값에 얹힌다는 것이 이 구조를 손보는 이유로 제시됐습니다.",
      claimId: "ct-restarea-tiers",
      headline: "다단계 임대 구조",
      tags: ["한국도로공사", "휴게소 운영업체", "입점매장"],
      tagKind: "steps",
    },
    {
      id: "rp-fee",
      text:
        "직영 등을 뺀 전국 203개 휴게소의 평균 수수료율은 33.2%였고, 40%를 넘는 곳도 28곳이었습니다. 국회의원실이 도로공사 자료를 분석한 수치입니다.",
      claimId: "ct-restarea-fee-rate",
      headline: "평균 수수료율은 33.2%",
      tags: ["203개 휴게소", "28곳"],
    },
    {
      id: "rp-doseong",
      text:
        "도로공사 퇴직자 단체인 도성회와 그 자회사가 휴게소를 운영해 왔습니다. 정부 개편안은 이들을 휴게소 사업에서 빼고 운영 중인 6곳을 팔게 하겠다고 밝혔습니다.",
      claimId: "ct-restarea-doseong",
      headline: "도성회",
      tags: ["한국도로공사 퇴직자 단체", "6곳은 즉시 매각"],
    },
  ],
  milestoneIds: ["ct-restarea-reform", "ct-restarea-direct"],
  openQuestions: [
    "시범 이후 실제로 값이 내렸는지 확인하지 못했습니다. 자료가 말하는 것은 “낮아질 것으로 기대한다”까지입니다.",
    "시범 여덟 곳의 사업자 선정(12월 초 예정) 결과를 확인하지 못했습니다.",
    "도성회가 운영하던 6곳을 실제로 팔았는지 확인하지 못했습니다.",
    "민간 자본이 보유한 휴게소에도 직계약이 적용되는지 확인하지 못했습니다. 직계약이 100여 곳까지 실제로 늘어나는지는 2027년에 봐야 합니다.",
  ],
  sourceNote:
    "시범사업 착수는 국토교통부 발표(정책브리핑)로, 개편안과 수수료율은 보도로 확인했습니다. 값에 미친 영향은 " +
    "아직 측정되지 않았습니다. 2026년 12월 13일 기준입니다.",
};

export const restArea: CartelEntry = {
  cartel: cartelSchema.parse(raw),
  claims,
  sources: [EX_RESTAREA_2026, MTN_RESTAREA_FEE_2026, NEWSIS_RESTAREA_REFORM_2026],
};
