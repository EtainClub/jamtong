import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";

import { ACHIEVEMENTS, getAchievement } from "@/content/achievements";
import { statementsFor } from "@/content/words";
import { KIND_LABEL } from "@/content/words/schema";
import { findScene, validateAchievement, type Achievement } from "@/content/schema";
import { ACHIEVEMENT_OX } from "@/content/study/ox";

import { AchievementHero } from "@/features/achievement/AchievementHero";
import { Section } from "@/features/achievement/Section";
import { ShortsSection } from "@/features/achievement/ShortsSection";
import { EvidenceStatus } from "@/features/achievement/EvidenceStatus";
import { QuickCheck } from "@/features/achievement/QuickCheck";
import { findWipeQuiz } from "@/features/achievement/wipeQuizzes";
import { WipeQuiz } from "@/features/achievement/WipeQuiz";
import { StorySection } from "@/features/achievement/StorySection";
import { SeedGiftLink } from "@/features/garden/SeedGiftLink";
import { StudyPracticeLink } from "@/features/study/StudyPracticeLink";
import { PageQuiz } from "@/features/study/PageQuiz";
import { pageQuizItems } from "@/features/study/build";
import { EvidenceDrawer } from "@/features/evidence/EvidenceDrawer";
import { withArchives } from "@/content/source-archive";
import { ShareButton } from "@/features/achievement/ShareButton";
import { SceneNav } from "@/features/achievement/SceneNav";
import { BackButton } from "@/features/app/BackButton";
import { CorrectionLink } from "@/features/correction/CorrectionLink";
import { JsonLd, articleLd, breadcrumbLd } from "@/lib/seo/jsonld";
import { BottomNav } from "@/features/app/BottomNav";
import { scenesFor } from "@/features/achievement/scenes";
import { AskGuide } from "@/features/agent/AskGuide";
import { ViewSwitch, ViewToggle } from "@/features/achievement/ViewSwitch";
import { OutlookFork } from "@/features/motion/OutlookFork";
import { ReactionBoard } from "@/features/motion/ReactionBoard";
import { Eli5Section } from "@/features/eli5/Eli5Section";
import { UrlSyncBoundary } from "@/features/achievement/UrlSyncBoundary";
import { ArcticRouteLayout } from "@/features/achievement/layouts/ArcticRouteLayout";
import { DaejangdongLayout } from "@/features/achievement/layouts/DaejangdongLayout";
import { StockMarketLayout } from "@/features/achievement/layouts/StockMarketLayout";
import { SeongnamWelfareLayout } from "@/features/achievement/layouts/SeongnamWelfareLayout";
import { SeongnamDebtLayout } from "@/features/achievement/layouts/SeongnamDebtLayout";
import { NarrativeLayout } from "@/features/achievement/layouts/NarrativeLayout";

/**
 * 스토리 페이지 = 공통 골격 + 스토리별 레이아웃 분기.
 *
 * 씬 구성을 데이터로 기술하는 엔진(설계서 10장)은 아직 만들지 않는다.
 * 스토리 2개로는 어떤 축이 데이터이고 어떤 축이 코드인지 알 수 없다.
 * (설계 검토 문서 5.1)
 */

type LayoutConfig = {
  Layout: (props: { achievement: Achievement }) => React.ReactNode;
  heroHighlights?: { claimId: string; label: string }[];
  /** AI 안내 패널을 열었을 때 먼저 보여줄 질문. */
  askSuggestions: string[];
};

const LAYOUTS: Record<string, LayoutConfig> = {
  "ai-top3": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "목표를 세우고 어디까지 왔나",
          timelineLede: "전략위 출범, GPU 공급 계획, AI기본법 시행, 독자 모델 단계평가, 2027년 예산 확정을 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "예산은 범위(정부 전체·과기정통부)를, GPU는 계획·확보·활용을 구분해 적었습니다.",
          relationsHeading: "누가 무엇을 맡나",
          relationsLede: "전략위·정부·국회·공급사·정예팀의 역할을 나눠 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "t3-budget-2026", label: "2026년 AI 예산 9.9조 원" },
      { claimId: "t3-infra", label: "정부 GPU 약 2.1만 장 확보" },
      { claimId: "t3-model-second", label: "독자 모델 3개 팀 남음" },
    ],
    askSuggestions: ["한국은 이미 3대 AI 강국인가요?", "GPU 26만 장은 다 들어왔나요?", "AI 예산은 얼마인가요?"],
  },
  "rnd-budget": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "삭감에서 회복까지",
          timelineLede: "2024년 예산 확정부터 2027년 예산안까지의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "확정 예산과 정부안을 구분했습니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "rnd-total", label: "2026년 35.5조 원 확정" },
      { claimId: "rnd-cut", label: "2024년은 26.5조 원" },
    ],
    askSuggestions: ["R&D 예산은 얼마나 늘었나요?", "2024년 삭감은 회복됐나요?", "기초연구는 어떻게 되나요?"],
  },
  "growth-fund": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "발표에서 집행까지",
          timelineLede: "기본방안 발표, 출범, 확대 계획과 승인·집행 실적을 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "계획·승인·집행을 구분해 적었습니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "gf-financing", label: "5년 150조 원 계획" },
      { claimId: "gf-approval", label: "10월 말 승인 22.3조 원" },
    ],
    askSuggestions: ["돈은 어디서 마련하나요?", "실제로 얼마나 집행됐나요?", "손실이 나면 누가 부담하나요?"],
  },
  "climate-energy": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "목표와 법 시행",
          timelineLede: "감축목표 확정, 탈석탄동맹 가입, 두 특별법 시행의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "목표와 계획은 달성 실적이 아닙니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ce-ndc", label: "2035 감축목표 53~61%" },
      { claimId: "ce-ppca", label: "탈석탄동맹 가입" },
    ],
    askSuggestions: ["2035 감축목표는 무엇인가요?", "석탄발전소는 언제 닫나요?", "산업계 부담은 없나요?"],
  },
  "martial-law-control": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "계엄법에서 방첩사 해체까지",
          timelineLede: "계엄법 개정, 경찰국 폐지, 방첩사 해체와 후속 조직 창설의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "법 조문과 국방부 발표 기준입니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ml-penalty", label: "국회 방해 처벌 규정" },
      { claimId: "ml-police", label: "경찰국 폐지" },
    ],
    askSuggestions: ["계엄법은 무엇이 바뀌었나요?", "방첩사를 없애면 안보 공백은 없나요?", "경찰국은 왜 없앴나요?"],
  },
  "public-broadcasting": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "법 시행에서 사장 인선까지",
          timelineLede: "방송법 시행, 방미통위 출범, KBS 이사·사장 인선과 분쟁의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "법률상 정원·기준입니다. 실제 선임 인원과 다릅니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "pb-board-rule", label: "KBS 이사 11→15명" },
      { claimId: "pb-regulator", label: "방미통위 출범" },
    ],
    askSuggestions: ["KBS 이사는 누가 추천하나요?", "새 사장은 임명됐나요?", "방송장악이라는 비판은 무엇인가요?"],
  },
  "truth-commission": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "출범에서 조사 개시까지",
          timelineLede: "출범, 위원 구성, 첫 조사 개시와 신청 현황의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "접수·조사 개시 건수이며 진실규명 결정 건수가 아닙니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "tc-scope", label: "조사 시기 2001년 11월까지" },
      { claimId: "tc-investigation", label: "중단 사건 조사 재개" },
    ],
    askSuggestions: ["지금도 신청할 수 있나요?", "2기와 무엇이 다른가요?", "신청 1만 건은 무슨 뜻인가요?"],
  },
  "apec-diplomacy": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "한일 회담에서 경주까지",
          timelineLede: "한일 상호 방문, 경주 APEC과 한미·한중 정상회담의 합의를 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "합의·체결 당시의 규모이며 이행 실적이 아닙니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "apec-declaration", label: "경주선언 등 3건 채택" },
      { claimId: "apec-swap", label: "한중 통화스왑 70조 원 갱신" },
    ],
    askSuggestions: ["경주선언에는 무엇이 담겼나요?", "대미 투자 부담은 얼마나 되나요?", "통화스왑은 새 돈인가요?"],
  },
  "integrated-care": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "시행과 첫 실태조사",
          timelineLede: "전국 시행부터 첫 실태조사, 인력 점검까지 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보건복지부 발표 수치입니다. 신청·연계 인원은 8월 31일 기준입니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ic-launch", label: "229개 시군구 전국 시행" },
      { claimId: "ic-use", label: "신청 9만 3천여 명" },
    ],
    askSuggestions: ["통합돌봄은 누가 신청할 수 있나요?", "신청한 사람은 얼마나 되나요?", "지역마다 받을 수 있는 서비스가 다른가요?"],
  },
  "regional-doctors": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "법 통과에서 시행까지",
          timelineLede: "두 법이 언제 통과·공포·시행되는지, 아직 남은 일정은 무엇인지 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "법률과 보건복지부·교육부 안내의 수치입니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "rd-service", label: "10년 지역 의무복무" },
      { claimId: "rd-telemedicine-date", label: "비대면진료 2026.12.24 시행" },
    ],
    askSuggestions: ["지역의사는 어떻게 뽑나요?", "비대면진료는 언제부터 바뀌나요?", "의료계는 왜 반대하나요?"],
  },
  "working-hours": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "로드맵에서 현장까지",
          timelineLede: "노사정 공동선언부터 참여 기업 집계까지의 경과입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "고용노동부 발표 수치입니다. 참여 기업은 7월 말 기준입니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "wh-target", label: "2030년 연 1,700시간대 목표" },
      { claimId: "wh-support", label: "1인당 최대 720만 원 지원" },
    ],
    askSuggestions: ["주 4.5일제 지원은 누가 받을 수 있나요?", "참여 기업은 얼마나 되나요?", "경영계는 무엇을 우려하나요?"],
  },
  "local-currency": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "개정에서 기본계획까지",
          timelineLede: "국회 통과, 공포, 조항별 시행일과 첫 기본계획을 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "행정안전부 발표 수치입니다.",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "lc-support", label: "국가·지자체 지원 의무화" },
      { claimId: "lc-optional", label: "발행 자체는 의무 아님" },
    ],
    askSuggestions: ["무엇이 의무가 됐나요?", "모든 지자체가 상품권을 발행해야 하나요?", "재정 부담은 없나요?"],
  },
  "yellow-envelope": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "통과에서 시행 뒤까지",
          timelineLede: "국회 통과와 시행, 정부 지침, 시행 뒤 교섭 현황을 순서대로 봅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "노동부 자료를 인용한 보도의 집계입니다(10월 1일 기준).",
          relationsHeading: "",
          relationsLede: "",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ye-employer", label: "원청의 사용자성 인정" },
      { claimId: "ye-damages", label: "손해배상 책임비율·감면" },
    ],
    askSuggestions: ["하청 노동자는 원청과 교섭할 수 있나요?", "파업 손해배상은 어떻게 달라졌나요?", "교섭은 실제로 얼마나 타결됐나요?"],
  },
  "agency-relocation": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "원칙에서 고시까지",
          timelineLede: "정부 발표와 반대 움직임을 한 줄에 놓았습니다. 2027년 일정은 예정입니다.",
          numbersHeading: "계획의 숫자",
          numbersLede: "정부 발표입니다. 아직 옮긴 기관은 없고, 인원은 정부 전망입니다.",
          relationsHeading: "누가 정하고, 누가 반대하나",
          relationsLede: "정부, 국회, 한국은행, 이전 대상 기관과 노조가 어떻게 얽혀 있는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ar-plan", label: "174곳 이전 계획" },
      { claimId: "ar-gazette", label: "140곳 고시" },
      { claimId: "ar-bok-law", label: "한국은행은 법 개정 필요" },
    ],
    askSuggestions: ["한국은행은 언제 세종으로 가나요?", "우리 지역에는 어떤 기관이 오나요?", "1차 이전은 효과가 있었나요?"],
  },
  "inbound-tourism": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "문을 연 순서와 기록",
          timelineLede: "비자 완화가 시행된 날과 관광객 기록이 발표된 날을 함께 봅니다.",
          numbersHeading: "관광객과 지출의 숫자",
          numbersLede: "문화체육관광부 발표입니다. 목표치는 전망이라 따로 표시했습니다.",
          relationsHeading: "누가 오고, 어디서 썼나",
          relationsLede: "정부의 비자 정책, 관광객, 업계, 비수도권 지역 사이에 무엇이 오갔는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "tr-20m", label: "사상 첫 2,000만 명" },
      { claimId: "tr-oct", label: "1~10월 21.8% 증가" },
      { claimId: "tr-regional-plan", label: "2028년 지역관광 목표" },
    ],
    askSuggestions: ["외국인 관광객이 정말 역대 최다인가요?", "중국 무비자는 누가 시작했나요?", "연말 목표 2,300만 명은 달성했나요?"],
  },
  "birth-rebound": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "반등이 이어진 순서",
          timelineLede: "출생아가 늘기 시작한 때부터 정부 계획과 최신 통계까지 봅니다.",
          numbersHeading: "출생 통계의 숫자",
          numbersLede: "국가데이터처 인구동향을 전한 보도입니다. 증가 원인은 통계에 나오지 않습니다.",
          relationsHeading: "통계와 정책은 누구를 향하나",
          relationsLede: "정부 계획과 통계가 혼인·출산 가구와 어떻게 이어지는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "br-streak", label: "27개월 연속 증가" },
      { claimId: "br-natural", label: "아직 자연감소" },
    ],
    askSuggestions: ["출생아가 정말 늘고 있나요?", "정부 정책 덕분인가요?", "인구는 늘고 있나요?"],
  },
  "export-surplus": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "숫자가 나온 순서",
          timelineLede: "관세 협상부터 2분기 경상수지, 수출 1조 달러 돌파까지 시점을 함께 봅니다.",
          numbersHeading: "흑자와 수출의 숫자",
          numbersLede: "수출은 산업통상부 발표(1조 달러는 잠정 집계), 경상수지는 IMF·한국은행 통계를 인용한 보도입니다.",
          relationsHeading: "누가 흐름에 관여했나",
          relationsLede: "수출 기업, 정부, 미국, AI 투자를 하는 빅테크 사이에 무엇이 오갔는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "es-fourth", label: "세계 네 번째 수출 1조 달러" },
      { claimId: "es-q2-rank", label: "2분기 경상흑자 세계 2위" },
    ],
    askSuggestions: ["세계 4위 수출국이 됐다는 뜻인가요?", "경상수지 세계 2위는 어떤 기준인가요?", "정부가 한 일인가요?"],
  },
  "housing-stabilization": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "대책이 나온 순서",
          timelineLede: "대출 규제부터 양도세 중과와 그 한시 완화, 서울 아파트값 하락 전환까지 발표와 시행 시점을 함께 봅니다.",
          numbersHeading: "1년 뒤의 숫자",
          numbersLede: "한국부동산원 통계를 인용한 보도입니다. 오른 곳과 덜 오른 곳을 같이 적었습니다.",
          relationsHeading: "대책은 누구를 겨냥했나",
          relationsLede: "정부, 금융회사, 다주택자, 구입자, 세입자 사이에 무엇이 바뀌었는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "hs-1015", label: "서울 전역 규제지역" },
      { claimId: "hs-seoul-price", label: "1년 뒤 서울 아파트값" },
      { claimId: "hs-turn", label: "11월 말 하락 전환" },
    ],
    askSuggestions: ["집값이 안정됐나요?", "다주택자 양도세를 다시 깎아 준 건가요?", "전셋값은 어떻게 됐나요?"],
  },
  "youth-future-savings": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "출시와 다음 모집",
          timelineLede: "1·2차 모집 실적과 2027년 지원 확대, 3차 모집 계획을 함께 봅니다.",
          numbersHeading: "지원 조건과 신청 규모",
          numbersLede: "금융위의 신청자 발표, 최종 가입자 발표, 상품 조건을 구분해 적었습니다.",
          relationsHeading: "누가 저축하고 누가 보태나",
          relationsLede: "청년의 납입, 정부의 지원, 금융기관의 적금 운용을 나눠 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "ys-expansion", label: "2027년 기여금 확대" },
      { claimId: "ys-product", label: "정부 기여금·비과세" },
      { claimId: "ys-second-final", label: "2차 최종 가입 41.4만" },
    ],
    askSuggestions: ["2027년 기여금은 어떻게 달라지나요?", "3차 모집은 언제인가요?", "19.4%는 은행 금리인가요?"],
  },
  "arctic-route": {
    Layout: ArcticRouteLayout,
    heroHighlights: [
      { claimId: "claim-shortest-route", label: "최단거리 항로" },
      { claimId: "claim-trial-voyage", label: "시범운항 왕복" },
      { claimId: "claim-trial-analysis", label: "적재율 16%" },
    ],
    askSuggestions: [
      "얼마나 짧아지나요?",
      "시범운항은 돈이 됐나요?",
      "러시아 제재가 왜 변수인가요?",
    ],
  },
  daejangdong: {
    Layout: DaejangdongLayout,
    heroHighlights: [
      { claimId: "claim-combined-district", label: "결합 개발구역" },
      { claimId: "claim-land-use", label: "토지이용계획" },
    ],
    askSuggestions: [
      "공공이 가져간 게 뭔가요?",
      "민간개발이었으면 어떻게 달랐나요?",
      "2014년에 무슨 결정이 있었나요?",
    ],
  },
  "gyeonggi-microloan": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "은행 밖의 사람들에게",
          timelineLede: "시점을 옮기면 그때까지 무엇이 있었는지가 나타납니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보도로 확인된 것만 적었습니다.",
          relationsHeading: "거절당한 사람 앞에 있던 것",
          relationsLede:
            "제도권에서 거절당하면 갈 곳이 사채뿐이었습니다. 경기도가 어디에 끼어들었는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-loan", label: "대출 조건" },
      { claimId: "claim-scale", label: "지원 규모" },
    ],
    askSuggestions: [
      "누가 빌릴 수 있나요?",
      "얼마나 갚았나요?",
      "왜 이런 대출을 하나요?",
    ],
  },
  "gyeonggi-comfort-women": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "조례에서 서한까지",
          timelineLede: "시점을 옮기면 그때까지 성립한 관계만 남습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "규모가 작습니다. 그것이 이 업적의 성격입니다.",
          relationsHeading: "누가 무엇을 맡았나",
          relationsLede:
            "정부가 맡은 몫과 경기도가 더 얹은 몫이 있습니다. 그 구분이 이 업적의 내용입니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-raise", label: "지원금 인상" },
      { claimId: "claim-ordinance", label: "근거 조례" },
    ],
    askSuggestions: [
      "지원금이 얼마나 올랐나요?",
      "몇 분이 계셨나요?",
      "베를린 서한은 무엇인가요?",
    ],
  },
  "gyeonggi-ilsan-bridge": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "22일, 그리고 3년 뒤",
          timelineLede:
            "시점을 옮기면 그때 무엇이 있었는지가 나타납니다. 이 일은 대법원에서 끝났습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "시작과 끝이 또렷한 일입니다.",
          relationsHeading: "무엇이 무엇을 막았나",
          relationsLede:
            "행정처분과 법원 결정이 맞부딪힌 일입니다. 어느 쪽이 무엇을 했는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-free", label: "무료화 시작" },
      { claimId: "claim-final", label: "최종 결과" },
    ],
    askSuggestions: [
      "며칠 동안 무료였나요?",
      "왜 다시 유료가 됐나요?",
      "결국 어떻게 됐나요?",
    ],
  },
  "gyeonggi-child-meal": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "세 가지를 차례로 고쳤다",
          timelineLede:
            "시점을 옮기면 그때 무엇이 달라져 있었는지가 나타납니다. 금액과 사용처와 카드 모양은 서로 다른 문제였습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보도로 확인된 것만 적었습니다.",
          relationsHeading: "한 끼를 막고 있던 것들",
          relationsLede:
            "돈이 모자란 것, 쓸 데가 없는 것, 눈치가 보이는 것. 셋은 서로 다른 문제이고 각각 다르게 풀렸습니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-6000", label: "단가 인상" },
      { claimId: "claim-card", label: "사용처 확대" },
    ],
    askSuggestions: [
      "급식단가가 얼마나 올랐나요?",
      "왜 편의점에서만 썼나요?",
      "카드 모양을 왜 바꿨나요?",
    ],
  },
  "gyeonggi-construction": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "성남에서 시작해 경기도로",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 보이게 됐는지가 나타납니다. 원가 공개는 2016년 성남시가 먼저입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보도로 확인된 것만 적었습니다.",
          relationsHeading: "보이게 하면 누가 못 하게 되나",
          relationsLede:
            "가려져 있던 것을 드러내는 일이 이 두 정책의 공통된 방법입니다. 반발한 쪽도 함께 그립니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-cost", label: "원가 공개" },
      { claimId: "claim-paper-yearly", label: "사전단속 실적" },
    ],
    askSuggestions: [
      "원가를 왜 공개하나요?",
      "페이퍼컴퍼니를 얼마나 적발했나요?",
      "건설업계는 왜 반대했나요?",
    ],
  },
  "gyeonggi-or-cctv": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "한 병원에서 전국 법까지, 3년",
          timelineLede:
            "시점을 옮기면 그때까지 어디에 달려 있었는지가 나타납니다. 마지막 시점은 병원이 아니라 법입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보도로 확인된 것만 적었습니다.",
          relationsHeading: "어떻게 법이 됐나",
          relationsLede:
            "한 지자체가 먼저 해 본 것이 어떻게 전국의 법이 됐는지 봅니다. 반대한 쪽도 함께 그립니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-first", label: "전국 최초 설치" },
      { claimId: "claim-law", label: "전국 의무화" },
    ],
    askSuggestions: [
      "언제 어디서 처음 했나요?",
      "환자들은 촬영에 동의했나요?",
      "의료계는 왜 반대했나요?",
    ],
  },
  "gyeonggi-shincheonji": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "열하루 사이에 일어난 일",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 있었는지 나타납니다. 지시에서 검체 채취까지 열하루입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "보도로 날짜와 인원이 확인된 것만 적었습니다.",
          relationsHeading: "무엇이 무엇을 가능하게 했나",
          relationsLede:
            "법과 명단과 시간이 이 대응의 세 축입니다. 어느 하나가 없으면 나머지가 성립하지 않습니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-entry", label: "강제 역학조사" },
      { claimId: "claim-survey", label: "전수조사" },
    ],
    askSuggestions: [
      "무엇을 언제 했나요?",
      "강제 역학조사의 근거가 뭔가요?",
      "몇 명을 조사했나요?",
    ],
  },
  "nuclear-submarine": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "열린 문과 아직 잠긴 문",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 정해졌는지가 나타납니다. 마지막 두 시점은 아직 진행 중입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "2026년 12월 13일 기준입니다. 사업비는 확정 예산이 아니라 사업 윤곽입니다.",
          relationsHeading: "무엇이 무엇에 걸려 있나",
          relationsLede:
            "승인은 받았는데 연료가 남았습니다. 그 연료가 무엇에 걸려 있는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-approve", label: "건조 승인" },
      { claimId: "claim-fuel", label: "연료는 아직" },
    ],
    askSuggestions: [
      "무엇이 승인된 건가요?",
      "연료 문제가 뭔가요?",
      "언제 배가 나오나요?",
    ],
  },
  "resource-diplomacy": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "남미에서 중앙아시아까지",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 합의됐는지가 나타납니다. 마지막 시점은 사흘 전입니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "합의 건수와 실제 도입량을 나눠 적었습니다.",
          relationsHeading: "어디서 무엇을 받기로 했나",
          relationsLede:
            "협정으로 확정된 것과 양해각서로 합의된 것은 무게가 다릅니다. 나눠 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-central", label: "74건 합의" },
      { claimId: "claim-argentina", label: "아르헨 원유" },
    ],
    askSuggestions: [
      "어느 나라와 무엇을 합의했나요?",
      "양해각서와 협정이 뭐가 다른가요?",
      "광물이 실제로 들어오고 있나요?",
    ],
  },
  "oil-supply": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "전쟁이 난 해에 한 일들",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 시행됐는지가 나타납니다. 값이 오른 시점도 함께 있습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "정부가 공개한 수치와 주유소 평균가입니다.",
          relationsHeading: "기름이 어디서 오고 값이 어디서 붙들리나",
          relationsLede:
            "외교로 한 일과 국내 규제로 한 일이 섞여 있습니다. 나눠 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-share", label: "중동 비중" },
      { claimId: "claim-price", label: "국내 유가" },
    ],
    askSuggestions: [
      "중동 의존도가 얼마나 줄었나요?",
      "기름값이 싸진 건가요?",
      "최고가격제가 뭔가요?",
    ],
  },
  "mexico-visit": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "16년 만의 국빈방문",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 정해졌는지가 나타납니다. 투자보장협정은 서명과 비준이 남았습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "타결된 협정과 맺은 문건 수를 나눠 적었습니다.",
          relationsHeading: "누가 무엇을 맺었나",
          relationsLede:
            "타결·신설처럼 정해진 것과 검토·요청 단계인 것은 무게가 다릅니다. 나눠 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-bit", label: "투자보장협정 타결" },
      { claimId: "claim-docs", label: "17건 문건" },
    ],
    askSuggestions: [
      "투자보장협정은 언제 효력이 생기나요?",
      "원유를 들여오기로 한 건가요?",
      "방산 협력은 어디까지 합의됐나요?",
    ],
  },
  "rail-merger": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "한 달 사이에 끝난 통합",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 끝나 있었는지가 나타납니다. 앱이 먼저였고 회사가 나중이었습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "국토교통부가 통합 운행 시작에 맞춰 밝힌 것입니다.",
          relationsHeading: "한 선로를 둘이 쓰던 구조",
          relationsLede:
            "같은 철길 위에 회사가 둘이었습니다. 무엇이 하나로 합쳐졌고 그래서 무엇이 달라졌는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-merge", label: "기관 통합" },
      { claimId: "claim-fare", label: "운임 인하" },
    ],
    askSuggestions: [
      "무엇이 어떻게 합쳐졌나요?",
      "요금이 얼마나 내렸나요?",
      "좌석은 얼마나 늘었나요?",
    ],
  },
  "judicial-reform": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "통과, 공포, 그리고 아직 오지 않은 것",
          timelineLede:
            "시점을 옮기면 그때 무엇이 시행돼 있었는지가 나타납니다. 셋의 시행 시점이 서로 다릅니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "2026년 9월 19일 기준입니다.",
          relationsHeading: "다시 볼 길이 어디로 났나",
          relationsLede:
            "대법원에서 끝나던 길이 어디로 이어졌는지 봅니다. 반대한 쪽도 함께 그립니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-pass", label: "3법 공포" },
      { claimId: "claim-bench", label: "대법관 증원" },
    ],
    askSuggestions: [
      "세 법이 각각 무엇인가요?",
      "언제부터 시행되나요?",
      "어떤 반대가 있었나요?",
    ],
  },
  "prosecution-reform": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "정해진 것과 실제로 바뀐 것",
          timelineLede:
            "시점을 옮기면 그때까지 무엇이 정해졌고 무엇이 시행됐는지가 나타납니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "2026년 12월 13일 기준입니다. 출범 뒤 수치는 10월~11월 초 보도입니다.",
          relationsHeading: "두 일이 어디로 갈라지나",
          relationsLede:
            "한 기관이 쥐던 수사와 기소가 각각 어디로 갔는지 봅니다. 시행일 이후의 관계는 그 시점부터 나타납니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-launch", label: "10월 2일 출범" },
      { claimId: "claim-first-month", label: "출범 한 달" },
    ],
    askSuggestions: [
      "검찰청은 정말 없어졌나요?",
      "검사는 무엇을 하게 되나요?",
      "출범 뒤 수사는 잘 되고 있나요?",
    ],
  },
  "gyeonggi-basic-income": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "세 차례, 그때마다 대상이 달랐다",
          timelineLede:
            "시점을 옮기면 그때 누가 받았는지가 나타납니다. 1·2차와 3차는 대상이 다릅니다.",
          numbersHeading: "규모로 보면",
          numbersLede: "회차마다 대상과 금액이 다릅니다.",
          relationsHeading: "돈이 어디서 나와 어디에 머물렀나",
          relationsLede:
            "이 정책의 핵심은 금액이 아니라 지급 방식입니다. 기금에서 나온 돈이 지역화폐를 거쳐 어디에 남았는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-first", label: "1차 전 도민" },
      { claimId: "claim-third", label: "3차 대상" },
    ],
    askSuggestions: [
      "얼마를 누구에게 줬나요?",
      "왜 현금이 아니라 지역화폐인가요?",
      "3차는 왜 전 도민이 아닌가요?",
    ],
  },
  "gyeonggi-valley": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "2년에 걸쳐 걷어냈다",
          timelineLede:
            "경기도가 수치를 밝힌 시점만 짚습니다. 시점을 옮기면 그때까지 성립한 관계만 남습니다.",
          numbersHeading: "숫자로 보면",
          numbersLede: "마지막 발표 시점 기준입니다.",
          relationsHeading: "누가 걷어내고, 누구에게 돌아갔나",
          relationsLede:
            "힘으로 밀어붙인 것이 아니라는 것이 이 정책의 핵심입니다. 자진철거와 행정대집행이 각각 어디에 걸리는지 봅니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-2021", label: "정비 완료" },
      { claimId: "claim-2020", label: "자진철거 비중" },
    ],
    askSuggestions: [
      "얼마나 걷어냈나요?",
      "강제로 철거한 곳은 얼마나 되나요?",
      "아직 남은 곳이 있나요?",
    ],
  },
  "seongnam-meals": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "1학년에서 모든 학년까지, 11년",
          timelineLede:
            "시점을 옮기면 그때 누가 포함돼 있었는지가 나타납니다. 시작한 시정과 넓힌 시정과 완성한 시정이 다릅니다.",
          numbersHeading: "얼마나 넓어졌나",
          numbersLede: "고등학교까지 포함한 뒤의 규모입니다.",
          relationsHeading: "어디까지 갔나",
          relationsLede:
            "한 정책이 어디까지 넓어졌는지 봅니다. 위 연표에서 시점을 옮기면 그때까지 포함된 대상만 남습니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-expand", label: "의무교육 전면" },
      { claimId: "claim-scale", label: "지원 규모" },
    ],
    askSuggestions: [
      "언제부터 공짜였나요?",
      "고등학교는 언제부터인가요?",
      "몇 명이 받나요?",
    ],
  },
  "seongnam-hospital": {
    Layout: (props) => (
      <NarrativeLayout
        {...props}
        copy={{
          timelineHeading: "17년이 걸렸습니다",
          timelineLede:
            "시점을 옮기면 그때 무엇이 멈춰 있었는지가 나타납니다. 조례가 통과되고도 7년이 비어 있습니다.",
          numbersHeading: "무엇이 지어졌나",
          numbersLede: "문을 열었을 때의 규모입니다.",
          relationsHeading: "누가 만들었나",
          relationsLede:
            "가운데가 성남시민입니다. 발의한 쪽과 통과시킨 쪽, 지은 쪽이 각각 다릅니다. 위 연표에서 시점을 옮기면 그때까지 성립한 관계만 남습니다.",
          shareWhat: "보고 있는 시점과 열어 둔 근거가 링크에 담깁니다.",
        }}
      />
    ),
    heroHighlights: [
      { claimId: "claim-first", label: "전국 첫 주민발의" },
      { claimId: "claim-groundbreak", label: "가결 7년 뒤 착공" },
    ],
    askSuggestions: [
      "누가 만들자고 했나요?",
      "왜 17년이나 걸렸나요?",
      "언제 문을 열었나요?",
    ],
  },
  "seongnam-debt": {
    Layout: SeongnamDebtLayout,
    heroHighlights: [
      { claimId: "claim-moratorium", label: "선언한 빚" },
      { claimId: "claim-graduation", label: "3년 6개월" },
    ],
    askSuggestions: [
      "무슨 빚이었나요?",
      "왜 모라토리엄을 선언했나요?",
      "정말 다 갚았나요?",
    ],
  },
  "seongnam-welfare": {
    Layout: SeongnamWelfareLayout,
    heroHighlights: [
      { claimId: "claim-three", label: "세 가지를 묶어서" },
      { claimId: "claim-withdraw", label: "결론 없이 취하" },
    ],
    askSuggestions: [
      "무엇을 공짜로 해줬나요?",
      "정부는 왜 막았나요?",
      "소송은 어떻게 끝났나요?",
    ],
  },
  "stock-market": {
    Layout: StockMarketLayout,
    heroHighlights: [
      { claimId: "claim-index-series", label: "지수 추이" },
      { claimId: "claim-drawdown", label: "고점 대비 44%" },
      { claimId: "claim-reform", label: "체질개선 방안" },
    ],
    askSuggestions: [
      "지수가 왜 다시 내렸나요?",
      "무슨 제도가 바뀌었나요?",
      "2026년 3월에 무슨 발표가 있었나요?",
    ],
  },
};

export function generateStaticParams() {
  return ACHIEVEMENTS.map((achievement) => ({ slug: achievement.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/achievement/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const achievement = getAchievement(slug);
  if (!achievement) return {};

  const isDraft = achievement.publishStatus === "draft";

  return {
    title: achievement.title,
    description: achievement.summary,
    // 검증 전 골격은 색인되지 않는다.
    robots: isDraft ? { index: false, follow: false } : undefined,
    /*
     * 화면 상태가 주소에 실린다(`?view=full&scene=…&at=…`). 그대로 두면 같은
     * 업적이 수십 개의 주소로 색인될 수 있다. 정본은 쿼리 없는 주소 하나다.
     */
    alternates: { canonical: `/achievement/${slug}` },
    openGraph: {
      type: "article",
      url: `/achievement/${slug}`,
      title: `${achievement.title} — ${achievement.subtitle}`,
      description: achievement.summary,
    },
  };
}

export default async function AchievementPage({ params }: PageProps<"/achievement/[slug]">) {
  const { slug } = await params;
  const achievement = getAchievement(slug);
  const config = achievement ? LAYOUTS[achievement.slug] : undefined;
  if (!achievement || !config) notFound();

  // 참조 무결성과 공개 조건은 빌드 시점에 깨진다.
  const errors = validateAchievement(achievement);
  if (errors.length > 0) {
    throw new Error(`콘텐츠 검증 실패 (${achievement.slug}):\n${errors.join("\n")}`);
  }

  const { Layout, heroHighlights, askSuggestions } = config;
  const scenes = scenesFor(achievement);
  const outlook = findScene(achievement, "outlook");
  const reactions = findScene(achievement, "reactions");
  const words = statementsFor(achievement.slug);

  const quizItems = achievement.publishStatus === "published" && ACHIEVEMENT_OX[achievement.slug]?.length
    ? pageQuizItems([achievement.slug])
    : [];
  const wipeQuiz = findWipeQuiz(quizItems);

  /*
   * ⑦ 쇼츠. 업적마다 따로 붙이면 빠뜨리는 곳이 생기므로 여기서 한 번에 건다.
   *
   * 두 보기 모두에서 앞쪽에 둔다. 1분짜리 영상이 이 업적으로 들어오는 가장
   * 짧은 문이고, 맨 아래에 묻어 두면 대부분은 그 문을 지나친다.
   *   쉬운 보기 — 쉬운 카드 바로 밑, "직접 움직여보기" 위
   *   원문 보기 — 보기 전환 바로 밑, 본문보다 위
   *
   * 껍데기를 둘로 나눈 이유: 쉬운 보기의 쇼츠는 캐러셀 안에 들어가는데,
   * Section은 제 폭(max-w-5xl)과 좌우 여백을 다시 잡는다. 그대로 넣으면
   * 쉬운 카드보다 안쪽으로 밀려 두 덩어리의 세로선이 어긋난다.
   */
  const SHORTS_HEADING = "짧게 보기";
  const hasShorts = achievement.shorts.length > 0;
  const storyIntros: Record<string, string> = {
    "oil-supply": "석유 최고가격제는 웹툰으로, 원유 수급 대책은 영상으로 살펴보세요.",
    "nuclear-submarine": "경주 한미정상회담에서 장보고-N까지, 핵추진잠수함 건조 승인 과정을 웹툰과 영상으로 살펴보세요.",
    "arctic-route": "팬스타 아크로호의 첫 왕복 항해는 웹툰으로, 북극항로와 수에즈 항로의 거리 차이는 영상으로 살펴보세요.",
  };
  const storyInShorts = hasShorts && Boolean(storyIntros[achievement.slug]);
  const SHORTS_LEDE = storyIntros[achievement.slug] ??
    "이 업적을 1분 안에 전하는 영상입니다. 영상에서 말한 내용의 근거도 함께 있습니다.";

  /*
   * 프레임은 두 곳에서 각자 만든다.
   *
   * 한 번 만들어 둔 엘리먼트를 두 껍데기에 같이 넣었더니 React가 키 경고를
   * 냈다 — 엘리먼트는 값이 아니라 트리의 한 자리에 매인 것이어서, 같은
   * 인스턴스가 두 자리에 놓이면 React가 그 자리를 배열의 한 칸으로 본다.
   * 한쪽만 마운트되니 화면은 멀쩡했고, 그래서 쇼츠가 붙은 업적에서만 조용히
   * 경고가 났다.
   */
  const shortsFull = hasShorts ? (
    <Section scene="shorts" heading={SHORTS_HEADING} lede={SHORTS_LEDE} first>
      {storyInShorts && <StorySection achievement={achievement} embedded />}
      <ShortsSection shorts={achievement.shorts} claims={achievement.claims} />
    </Section>
  ) : null;

  const shortsEasy = hasShorts ? (
    <section
      key="shorts-easy"
      data-scene="shorts"
      aria-labelledby="sec-shorts-easy"
      className="mt-8 scroll-mt-14 border-t border-stone pt-8"
    >
      <h2 id="sec-shorts-easy" className="text-xl font-light tracking-[-0.02em] text-ink">
        {SHORTS_HEADING}
      </h2>
      <p className="mt-1.5 text-[13px] leading-relaxed text-smoke">{SHORTS_LEDE}</p>
      <div className="mt-6">
        {storyInShorts && <StorySection achievement={achievement} embedded />}
        <ShortsSection shorts={achievement.shorts} claims={achievement.claims} />
      </div>
    </section>
  ) : null;

  return (
    <>
      <JsonLd
        data={articleLd({
          path: `/achievement/${achievement.slug}`,
          headline: achievement.title,
          description: achievement.summary,
          image: `/achievement/${achievement.slug}/opengraph-image`,
        })}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "홈", path: "/" },
          { name: "업적", path: "/explore" },
          { name: achievement.title, path: `/achievement/${achievement.slug}` },
        ])}
      />

      <Suspense fallback={null}>
        <UrlSyncBoundary achievementId={achievement.id} />
      </Suspense>

      <header className="sticky top-0 z-40 h-14 border-b border-stone bg-canvas/85 backdrop-blur">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-5">
          {/* 뒤로와 로고를 한 덩어리로. 왼쪽 위는 '나가는 길'이 있는 자리다. */}
          <div className="flex min-w-0 items-center gap-1.5">
            <BackButton />
            <Link
              href="/"
              className="shrink-0 text-sm font-semibold text-smoke transition-colors hover:text-ink"
            >
              이재명 업적 위키
            </Link>
          </div>
          <SceneNav scenes={scenes} />
          <ShareButton compact />
        </div>
      </header>

      <main id="main" className="flex-1 pb-8">
        <AchievementHero achievement={achievement} highlights={heroHighlights} />
        <EvidenceStatus achievement={achievement} />
        <QuickCheck achievement={achievement} />
        {!storyInShorts && <StorySection achievement={achievement} />}

        {achievement.eli5 && (
          <div className="mx-auto max-w-5xl px-5 pb-8">
            <ViewToggle />
          </div>
        )}

        <div className={achievement.publishStatus === "draft" ? "mt-12" : ""}>
          <ViewSwitch
            easy={
              achievement.eli5 ? (
                <Eli5Section
                  eli5={achievement.eli5}
                  claims={achievement.claims}
                  below={shortsEasy}
                />
              ) : null
            }
            full={
              <>
                {shortsFull}
                <Layout achievement={achievement} />
              </>
            }
          />
        </div>

        {/*
         * 기업 반응도 보기 방식과 상관없이 끝에 둔다. 정부가 한 일이 아니라
         * 시장의 반응이고, 바로 아래 전망이 이 반응에 기댄다.
         */}
        {reactions && (
          <Section scene="reactions" heading={reactions.heading} lede={reactions.lede}>
            <ReactionBoard reactions={reactions.reactions} claims={achievement.claims} />
          </Section>
        )}

        {/*
         * 전망은 보기 방식과 상관없이 맨 끝에 둔다. 쉽게 보기만 보는 사람도
         * "앞으로"를 읽어야 하고, 업적 본문 사이에 끼면 이룬 일과 섞여 읽힌다.
         */}
        {outlook && (
          <Section scene="outlook" heading={outlook.heading} lede={outlook.lede}>
            {achievement.slug === "arctic-route" && storyInShorts && (
              <a href="#story-heading" className="mb-6 inline-block text-sm font-semibold text-navy underline underline-offset-4">
                첫 왕복 항해 웹툰 보러 가기 ↑
              </a>
            )}
            <OutlookFork outlook={outlook.outlook} claims={achievement.claims} />
          </Section>
        )}

        {/*
         * 대통령이 이 일을 두고 한 말. 업적 본문과 섞지 않고 끝에 따로 둔다 —
         * 본인의 말은 근거가 아니라 원문이고, 대개 앞으로 하겠다는 말이 섞여 있다.
         */}
        {words.length > 0 && (
          <section aria-labelledby="related-words" className="mx-auto mt-10 max-w-[560px] px-5">
            <h2 id="related-words" className="text-[13px] font-bold text-ink">
              대통령이 이 일을 두고 한 말
            </h2>
            <p className="mt-1 text-[12px] leading-relaxed text-ash">
              원문 그대로 실었습니다. 계획이나 본인의 평가가 섞여 있을 수 있습니다.
            </p>
            <ul className="mt-3 space-y-2">
              {words.map((statement) => (
                <li key={statement.id}>
                  <Link
                    href={`/words/${statement.slug}`}
                    className="block rounded-card border border-stone px-4 py-3 transition-colors hover:border-graphite"
                  >
                    <span className="text-[11px] font-semibold text-navy">
                      {KIND_LABEL[statement.kind]} · {statement.displayDate}
                    </span>
                    <span className="mt-0.5 block text-[14px] font-bold leading-snug text-ink">
                      {statement.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {quizItems.length > 0 && (
          <div className="mt-10">
            {wipeQuiz ? (
              <WipeQuiz key={wipeQuiz.item.id} {...wipeQuiz} />
            ) : (
              <PageQuiz items={quizItems} where="achievement" />
            )}
          </div>
        )}

        {achievement.publishStatus === "published" && (
          <div className="mt-3">
            <SeedGiftLink speciesId={`a:${achievement.slug}`} title={achievement.title} />
          </div>
        )}

        {achievement.publishStatus === "published" && (ACHIEVEMENT_OX[achievement.slug]?.length ?? 0) > 0 && (
          <div className="mt-3">
            <StudyPracticeLink slug={achievement.slug} title={achievement.title} />
          </div>
        )}

        <div className="mt-10">
          <CorrectionLink
            page={`/achievement/${achievement.slug}`}
            contentPaths={[`src/content/achievements/${achievement.slug}/`]}
          />
        </div>
      </main>

      {/* 상세에서도 하단 탭을 둔다. 들어오면 나갈 길이 없던 것이 가장 큰 불편이었다. */}
      <BottomNav />

      <AskGuide
        achievementSlug={achievement.slug}
        achievementTitle={achievement.title}
        claims={achievement.claims}
        suggestions={askSuggestions}
      />
      <EvidenceDrawer claims={achievement.claims} sources={withArchives(achievement.sources)} />
    </>
  );
}
