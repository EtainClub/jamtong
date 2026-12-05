import type { PolicyInput } from "./schema";

/**
 * 내란 특수본: 특검 뒤 남은 사건의 수사 체계.
 *
 * 12·3 국민주권의 날 대통령 X 글 답글에 "특검이 끝났는데도 진상규명을 이어가는 것은 끝없는
 * 보복이고 수사력 낭비다", "당부만 하지 말고 대통령이 직접 진상조사위나 특별수사단을 만들어야
 * 한다"는 말이 달렸다(잼통 Voice). 특검이 남긴 사건을 누가 어떻게 수사하는지와 대통령의 지시를
 * 적는다.
 *
 * ★ 계엄 관여 공직자에 대한 행정 조사는 policy:insurrection-officials-tf에 있다.
 * ★ 2026-12-05 처음 등록 — 잼통 Voice 이슈 #324. 모든 claim은 출처 기사 본문과 대조했다.
 */
export const INSURRECTION_SPECIAL_HQ: PolicyInput = {
  slug: "insurrection-special-hq",
  title: "내란 특수본: 특검이 남긴 사건의 수사와 대통령 지시",
  scope:
    "2026년 11월 30일 구성된 중수청·경찰청 합동 특별수사본부(내란 특수본)의 구성과 수사 대상, 12월 3일 대통령 발언, 12월 4일 대통령의 특수본 방문과 지시, 반대 측 우려",
  ministries: ["중대범죄수사청", "경찰청", "청와대"],
  categories: ["institution"],
  asOf: "2026-12-05",
  rumors: [
    {
      id: "rumor-revenge",
      text: "특검이 끝났는데도 진상규명을 이어가는 것은 전 정부를 향한 끝없는 보복이고, 안보 위협에 써야 할 수사력을 낭비한다",
      claimIds: ["claim-launch", "claim-scope", "claim-concern"],
    },
    {
      id: "rumor-act",
      text: "대통령은 직속 진상조사위원회나 특별수사단을 만들고 법안을 낼 권한이 있으니 당부만 하지 말고 직접 나서야 한다",
      claimIds: ["claim-launch", "claim-visit", "claim-reward"],
    },
  ],
  claims: [
    {
      id: "claim-launch",
      text:
        "중대범죄수사청과 경찰청은 2026년 11월 30일 「내란 등 종합특검 인계사건 중수청·경찰청 합동 특별수사본부」를 구성하고 12월 1일 서울 중구 " +
        "사무실에서 현판식을 열었다. 수사 인력은 중수청 10여 명, 경찰청 60여 명 등 70여 명이고, 김정환 서울지방중수청 반부패수사국장과 " +
        "강일구 경무관이 공동 본부장을 맡았다.",
      assertionType: "FACT",
      sourceIds: ["src-ishq-lawtimes-20261130"],
      verified: true,
    },
    {
      id: "claim-scope",
      text:
        "특수본이 맡는 것은 2차 종합특검이 수사를 마치지 못하고 국가수사본부로 넘긴 사건이다. 군 관련 사건은 국방부 조사본부와 협조하고, " +
        "고소·고발과 제보를 받는 창구를 따로 연다.",
      assertionType: "FACT",
      sourceIds: ["src-ishq-lawtimes-20261130"],
      verified: true,
    },
    {
      id: "claim-dec3",
      text:
        "대통령은 12월 3일 국민주권의 날 기념식에서 \"12·3 내란 가담자에 대한 철저한 단죄로 다시는 누구도 내란을 꿈꿀 수 없는 민주공화국을 " +
        "완성하겠다\"고 말했다.",
      assertionType: "FACT",
      sourceIds: ["src-ishq-fnnews-20261204"],
      verified: true,
    },
    {
      id: "claim-visit",
      text:
        "대통령은 12월 4일 오후 내란 특수본을 찾아 \"누구도 다시는 감히 내란을 꿈꿀 수 없도록 수사해달라\", \"예산이나 인력이 필요하면 언제든 " +
        "얘기하라\"고 말했다. 김지용 중수청장과 김종철 경찰청장이 함께했다.",
      assertionType: "FACT",
      sourceIds: ["src-ishq-fnnews-20261204"],
      verified: true,
    },
    {
      id: "claim-reward",
      text:
        "대통령은 같은 자리에서 \"신고와 제보를 활성화하기 위한 포상 방안을 검토하고, 필요하다면 관련 운영 지침이나 규정을 마련할 수 있는지도 " +
        "함께 살펴봐야 한다\"고 지시했다. 포상 방안이 정해졌다는 발표는 아직 없다.",
      assertionType: "FACT",
      sourceIds: ["src-ishq-fnnews-20261204"],
      verified: true,
    },
    {
      id: "claim-concern",
      text:
        "2차 종합특검이 수사를 마치지 못해 특수본을 다시 띄우는 데 대해 인력·예산 소모라는 지적과, 인력난을 겪는 중수청의 부담이 커진다는 " +
        "우려가 나왔다고 보도됐다.",
      assertionType: "OPINION",
      sourceIds: ["src-ishq-fnnews-20261204"],
      verified: true,
    },
  ],
  critiqueIds: ["claim-concern"],
  timeline: [
    {
      id: "t-launch",
      date: "2026-11-30",
      datePrecision: "day",
      title: "내란 특수본 구성",
      summary: "중수청·경찰 70여 명, 12월 1일 현판식.",
      claimIds: ["claim-launch"],
    },
    {
      id: "t-dec3",
      date: "2026-12-03",
      datePrecision: "day",
      title: "첫 국민주권의 날 대통령 기념사",
      summary: "\"가담자 철저한 단죄\".",
      claimIds: ["claim-dec3"],
    },
    {
      id: "t-visit",
      date: "2026-12-04",
      datePrecision: "day",
      title: "대통령, 특수본 방문",
      summary: "예산·인력 지원, 제보 포상 검토 지시.",
      claimIds: ["claim-visit", "claim-reward"],
    },
  ],
  gaps: [
    "특수본에 넘어간 사건의 건수와 목록은 공개된 자료로 확인하지 못했다.",
    "특수본 운영 기한이 따로 없다는 보도가 있으나 공식 발표문으로 확인하지 못했다.",
    "대통령 직속 진상조사위원회 설치나 관련 법안 제출 계획은 찾지 못했다.",
  ],
  sources: [
    {
      id: "src-ishq-lawtimes-20261130",
      title: "중수청·경찰 합동 '내란 특수본' 출범… 잔여사건 수사",
      publisher: "법률신문",
      url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=230301",
      publishedAt: "2026-11-30",
      type: "press",
      license: "link-only",
    },
    {
      id: "src-ishq-fnnews-20261204",
      title: "'내란 특수본' 찾은 李대통령 \"예산·인력 지원\"…신고 포상도 검토(종합2보)",
      publisher: "뉴스1(파이낸셜뉴스 전재)",
      url: "https://www.fnnews.com/news/202612042033464479",
      publishedAt: "2026-12-04",
      type: "press",
      license: "link-only",
    },
  ],
};
