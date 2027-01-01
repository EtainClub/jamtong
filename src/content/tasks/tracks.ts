import type { PledgeTrack } from "@/content/pledges/schema";

/**
 * 국정과제 주요내용의 이행 표시. 열쇠는 `<과제 번호>:<원문 소제목>`이다.
 *
 * 공약과 같은 규칙을 따른다. 근거는 이 사이트에 이미 있는 업적·정책의 claim만 쓰고,
 * note에는 그 claim에 있는 내용만 적는다. 한 줄에 여러 일이 들어 있는데 일부만
 * 확인했으면 "추진 중"으로 두고 무엇이 남았는지 note에 적는다.
 *
 * 없는 과제·소제목을 가리키면 빌드가 멈춘다(index.ts).
 */
const P = "policy:pledge-check-2026#";
const T = "policy:tasks-check-2026#";

export const TASK_TRACKS: Record<string, PledgeTrack> = {
  "1:국민투표법 개정": {
    status: "underway",
    ref: `${T}claim-referendum-act`,
    note: "재외국민 투표·18세 투표권을 담은 국민투표법 개정안이 2026년 3월 국회를 통과했다. 공포·시행일은 확인하지 못했다.",
  },
  "1:국회 개헌특위 구성 요청": {
    status: "underway",
    ref: `${T}claim-amendment-failed`,
    note: "개헌안이 2026년 5월 국회에 상정됐으나 표결이 성립하지 않아 6·3 동시 국민투표는 무산됐다.",
  },
  "2:군 정보기관 개편": {
    status: "done",
    ref: "martial-law-control#ml-launch",
    note: "방첩사가 해체되고 그 기능을 맡을 국방방첩본부·국방보안지원단·국방부조사본부 안보수사단이 2026년 7~8월 창설됐다.",
  },
  "4:경찰국 폐지": {
    status: "done",
    ref: `${T}claim-police-bureau`,
    note: "행정안전부 경찰국을 없애는 직제 개정령이 2025년 8월 26일 공포·시행됐다.",
  },
  "20:국가AI위원회 역할 강화": {
    status: "done",
    ref: `${T}claim-ai-committee`,
    note: "대통령이 위원장을 맡는 국가인공지능전략위원회가 2025년 9월 8일 출범했다.",
  },
  "21:독자 AI모델 개발 지원": {
    status: "underway",
    ref: `${T}claim-ai-model`,
    note: "2025년 12월 독자 AI 파운데이션 모델 정예팀 5곳의 1차 결과가 공개됐다. 개발은 단계평가를 거치며 진행 중이다.",
  },
  "26:R&D 투자시스템 혁신": {
    status: "underway",
    ref: `${T}claim-rnd-budget`,
    note: "2026년 정부 R&D 예산이 35조 5,000억 원(19.9% 증가)으로 확정됐다. 총지출 대비 5% 도달 여부는 확인하지 못했다.",
  },
  "60:대중교통비 절감": {
    status: "underway",
    ref: "policy:everyone-transit-card#flat-types",
    note: "기준금액을 넘게 쓴 교통비를 돌려주는 모두의카드 일반형·플러스형이 운영 중이다. 무제한 정액패스와 같은지는 근거에 없다.",
  },
  "71:해상풍력 등 추진": {
    status: "underway",
    ref: `${T}claim-offshore-wind`,
    note: "해상풍력특별법이 2026년 3월 26일 시행됐다. 계획입지(예비지구) 지정은 연내 계획이다.",
  },
  "78:본 제도 시행": {
    status: "done",
    ref: `${T}claim-care-integration`,
    note: "통합돌봄 본사업이 2026년 3월 27일 전국 229개 시·군·구에서 시작됐다.",
  },
  "79:발달장애인 돌봄 국가책임제 실시": {
    status: "underway",
    ref: `${T}claim-dev-disability`,
    note: "정부가 주간활동서비스 대상을 2027년 2만 명, 2030년 3만 명으로 늘리겠다고 밝혔다.",
  },
  "89:청년 주거 안정 강화": {
    status: "underway",
    ref: "policy:youth-monthly-rent#quota",
    note: "청년 월세 지원이 2026년에도 이어져 신규 6만 명을 모집한다. 특화공공임대·기숙사형 주택은 확인하지 못했다.",
  },
  "89:자산형성 지원 강화": {
    status: "underway",
    ref: "youth-future-savings#ys-launch-fact",
    note: "청년미래적금이 2026년 6월 가입 신청을 시작했다. 재무상담·중소기업 근속 인센티브는 확인하지 못했다.",
  },
  "94:노동존중문화 확산": {
    status: "underway",
    ref: `${T}claim-labor-day`,
    note: "근로자의 날을 노동절로 바꾸는 법이 2025년 10월 국회를 통과했다. 교사·공무원 노동기본권은 확인하지 못했다.",
  },
  "97:성평등 거버넌스 강화": {
    status: "done",
    ref: `${T}claim-gender-ministry`,
    note: "여성가족부가 2025년 10월 1일 성평등가족부로 확대 개편됐다.",
  },
  "110:전작권 전환": {
    status: "underway",
    ref: "policy:opcon-transfer#claim-scm-delay",
    note: "2026년 11월 예정이던 한미안보협의회(SCM)가 2027년 초로 미뤄졌다. FOC 검증 완료와 전환 목표연도는 아직 발표되지 않았다.",
  },
  "114:통일부 조직 정상화 및 역량 강화": {
    status: "done",
    ref: `${T}claim-unification-org`,
    note: "2025년 11월 4일 통일부 직제 개편으로 남북회담본부 등이 복원되고 정원이 600명으로 늘었다.",
  },
  "119:견고하고 성숙한 한일관계 구축": {
    status: "underway",
    ref: `${T}claim-japan-shuttle`,
    note: "2025년 8월 방일과 9월 부산 정상회담으로 셔틀외교가 재개됐다. 분야별 협력의 진행은 이 근거에 없다.",
  },
  "119:한중관계를 명실상부한 전략적 협력 동반자 관계로 발전": {
    status: "underway",
    ref: `${T}claim-china-summit`,
    note: "2025년 11월 경주 한중 정상회담에서 70조 원 통화스왑과 경제협력 공동계획 MOU를 맺었다.",
  },
  "2:민주적 통제 강화": {
    status: "underway",
    ref: `${P}claim-martial-law`,
    note: "개정 계엄법이 2025년 7월 시행돼 계엄 중 국회 출입·회의 방해를 처벌한다. 군인복무기본법 정비는 확인하지 못했다.",
  },
  "3:수사·기소의 완전한 분리": {
    status: "done",
    ref: "policy:prosecution-launch#claim-launch",
    note: "2026년 10월 2일 검찰청이 폐지되고 중대범죄수사청·공소청이 출범했다.",
  },
  "6:인력 증원·처우 개선": {
    status: "underway",
    ref: "judicial-reform#claim-bench",
    note: "대법관 14명→26명 증원법이 통과됐고, 증원은 2028년 3월부터 3년에 걸쳐 한다. 판사 증원·수사인력 처우는 확인하지 못했다.",
  },
  "7:방송 공공성·자율성 회복": {
    status: "underway",
    ref: `${P}claim-broadcasting-act`,
    note: "개정 방송법이 2025년 8월 26일 시행돼 공영방송 이사회·사장 선임 구조와 편성위원회가 바뀌었다. 방심위 심의 제도 개선은 확인하지 못했다.",
  },
  "20:AI컴퓨팅인프라 확충": {
    status: "underway",
    ref: "ai-top3#t3-infra",
    note: "추경으로 산 GPU 약 1만 3,100장이 국내 구축을 마치고 쓰이고 있다(2026년 11월 보도). GPU 5만 장 확보는 아직이다.",
  },
  "37:주요국 협력": {
    status: "underway",
    ref: "policy:us-investment#claim-tariff",
    note: "2025년 10월 한미 관세 합의로 상호관세가 25%에서 15%로 낮아졌다. 중국·일본·EU와의 협력은 이 근거에 없다.",
  },
  "37:글로벌 사우스 진출": {
    status: "underway",
    ref: "resource-diplomacy#claim-central",
    note: "2026년 9월 서울에서 중앙아시아 5개국 정상이 처음 다자 형식으로 모여 협정·양해각서 74건을 맺었다.",
  },
  "38:에너지고속도로 신속 구축": {
    status: "underway",
    ref: `${P}claim-grid-act`,
    note: "국가기간 전력망 확충 특별법이 2025년 9월 시행되고 송전·변전 사업 99개가 지정됐다.",
  },
  "40:2030 감축목표 달성": {
    status: "underway",
    ref: `${P}claim-ndc-2035`,
    note: "2026~2030년 배출권 할당계획이 확정돼 발전 부문 유상할당을 2030년 50%까지 올린다.",
  },
  "40:2035 이후 로드맵 수립": {
    status: "underway",
    ref: `${P}claim-ndc-2035`,
    note: "2035년 감축목표(2018년 대비 53~61%)가 2025년 11월 확정됐다. 장기 감축 로드맵은 확인하지 못했다.",
  },
  "46:100조원+α 규모 국민성장펀드 신설": {
    status: "done",
    ref: `${P}claim-growth-fund`,
    note: "2025년 12월 150조 원 이상 규모로 국민성장펀드가 출범했다.",
  },
  "47:주주가치 제고": {
    status: "underway",
    ref: "stock-market#claim-buyback",
    note: "2025년 7월 이사 충실의무 확대에 이어 2026년 3월 상법 개정으로 자기주식 취득 후 1년 안에 소각할 의무가 생겼다.",
  },
  "47:공정한 시장질서 확립": {
    status: "underway",
    ref: `${T}claim-one-strike`,
    note: "2025년 7월 주가조작 합동대응단이 가동되고 '원스트라이크 아웃'(계좌 지급정지, 부당이득 2배 과징금)이 발표됐다. 제도화 완료는 확인하지 못했다.",
  },
  "47:주식시장 수요기반 확충": {
    status: "underway",
    ref: "stock-market#claim-reform",
    note: "2026년 3월 시장접근성 제고를 포함한 자본시장 체질개선 방안이 발표됐다. MSCI 편입 로드맵은 확인하지 못했다.",
  },
  "50:국가중추시설 이전": {
    status: "underway",
    ref: `${P}claim-sejong-office`,
    note: "대통령 세종집무실은 2027년 8월 착공, 2029년 8월 입주를 목표로 설계 중이다.",
  },
  "53:지역사랑상품권 활성화": {
    status: "underway",
    ref: "local-currency#lc-dates",
    note: "국가·지자체의 지원을 의무화한 개정법이 2026년 1월 1일 시행됐다. 발행 규모 확대는 확인하지 못했다.",
  },
  "56:해양수도 완성": {
    status: "underway",
    ref: "arctic-route#claim-hq-relocation",
    note: "해양수산부가 부산 이전을 마쳤다. 해운선사 유치는 확인하지 못했다.",
  },
  "56:북극항로 개척": {
    status: "underway",
    ref: "arctic-route#claim-trial-voyage",
    note: "2026년 8~10월 국내 컨테이너선이 수출 화물을 싣고 부산~유럽 북극항로 왕복 시범운항을 마쳤다. 상업 운항은 준비 단계다.",
  },
  "59:채무부담 경감": {
    status: "underway",
    ref: "policy:new-leap-fund#claim-cumulative",
    note: "새도약기금이 2026년 10월까지 장기 연체채권 3조 8,551억 원을 소각했다.",
  },
  "60:주거비 부담 경감": {
    status: "underway",
    ref: "policy:youth-monthly-rent#quota",
    note: "청년 월세 지원이 2026년에도 이어져 신규 6만 명을 모집한다. 월세 세액공제 확대는 확인하지 못했다.",
  },
  "61:금융비용 절감": {
    status: "underway",
    ref: "policy:new-leap-fund#claim-cumulative",
    note: "새도약기금이 장기 연체채권 11조 7,000억 원을 사들여 일부를 소각했다. 분할상환·금리감면 확대는 확인하지 못했다.",
  },
  "69:소득안전망 강화": {
    status: "underway",
    ref: `${P}claim-grain-act`,
    note: "농산물 가격안정제를 담은 농안법 개정안이 2025년 8월 국회를 통과했다. 공익직불 확대는 확인하지 못했다.",
  },
  "77:상병수당 확대": {
    status: "underway",
    ref: `${P}claim-sick-pay`,
    note: "정부가 상병수당을 2027년 하반기 전국 본사업으로 바꾸는 방안을 추진한다고 밝혔다.",
  },
  "82:청년미래적금 신설": {
    status: "done",
    ref: "youth-future-savings#ys-launch-fact",
    note: "청년미래적금이 2026년 6월 22일 가입 신청을 시작했다.",
  },
  "84:지역·필수·공공의료 인력 양성": {
    status: "underway",
    ref: "regional-doctors#rd-enforcement",
    note: "지역의사법이 2026년 2월 24일 시행됐다. 공공의료 사관학교·의대 신설은 확인하지 못했다.",
  },
  "85:비대면진료 확대": {
    status: "underway",
    ref: "regional-doctors#rd-telemedicine-date",
    note: "비대면진료를 제도화한 개정 의료법이 2026년 12월 24일 시행될 예정이다. 보건소 비대면진료·원격협진 체계는 확인하지 못했다.",
  },
  "86:간병 부담 완화": {
    status: "underway",
    ref: `${P}claim-care-cost`,
    note: "정부가 2027년 상반기 요양병원 간병비 급여화 시범사업을 하겠다고 밝혔다.",
  },
  "87:양육지원 강화": {
    status: "underway",
    ref: "policy:child-allowance#claim-age-schedule",
    note: "아동수당이 2026년 만 9세 미만으로 올랐고 해마다 한 살씩 늘어 2030년 13세 미만이 된다.",
  },
  "93:비정규직 권리보장 확대": {
    status: "underway",
    ref: `${P}claim-yellow-envelope`,
    note: "개정 노동조합법 2·3조가 2026년 3월 10일 시행됐다. 노동자 추정·파견수수료 상한·공무직위원회법은 확인하지 못했다.",
  },
  "95:노동시간 단축": {
    status: "underway",
    ref: `${P}claim-working-hours`,
    note: "2026년 1월 실노동시간 단축 로드맵이 발표됐다. 포괄임금제 금지는 확인하지 못했다.",
  },
  "96:고용안전망 확대": {
    status: "underway",
    ref: "policy:national-employment-support#allowance-2026",
    note: "구직촉진수당 기본 월액이 2026년 1월 50만 원에서 60만 원으로 올랐다.",
  },
  "120:외교다변화": {
    status: "underway",
    ref: "resource-diplomacy#claim-central",
    note: "2026년 9월 첫 한-중앙아시아 정상회의가 서울에서 열렸다.",
  },
  "121:다자경제 협의체 의장국 수임을 통한 글로벌 경제외교 선도": {
    status: "underway",
    ref: `${P}claim-apec`,
    note: "2025년 경주 APEC에서 경주선언이 만장일치로 채택됐다. 2028년 G20 의장국은 앞으로의 일이다.",
  },
  "50:자족기능 확충": {
    status: "underway",
    ref: "policy:administrative-capital#claim-agencies-31",
    note: "중앙행정기관 31곳의 세종 이전계획이 2026년 11월 고시됐고 22곳은 2027년에 먼저 옮긴다. 기업혁신허브 조성은 확인하지 못했다.",
  },
  "50:행정수도 제도기반 마련": {
    status: "underway",
    ref: "policy:administrative-capital#claim-december",
    note: "행정수도특별법 제정안 5건이 국회 소위에서 조문별 심사를 마쳤지만 2026년 12월 8일 보류됐다. 국회 통과 전이다.",
  },
  "51:2차 공공기관 이전": {
    status: "underway",
    ref: "agency-relocation#ar-gazette",
    note: "이전 대상 174곳 가운데 140곳이 2026년 12월 31일 고시됐다. 이전 TF를 꾸려 기관별 계획을 세우는 단계로, 옮긴 기관은 아직 없다.",
  },
  "55:서울대 10개 만들기 실현": {
    status: "underway",
    ref: "policy:progress-check-2026-12#claim-flagship-univ",
    note: "2026년 9월 부산대·전남대·충남대가 첫 지원 대학으로 뽑혀 5년간 각 5,000억 원을 받는다.",
  },
  "78:지자체 중심": {
    status: "underway",
    ref: "integrated-care#ic-staff",
    note: "복지부는 2026년 기준인건비에 통합돌봄 전담인력 5,346명을 반영하고 신규인력 2,400명분 예산을 지원했으며 지자체 채용이 진행 중이라고 밝혔다.",
  },
  "88:한부모·이주배경 가족 등 지원 강화": {
    status: "underway",
    ref: "policy:single-parent-support#claim-income",
    note: "2026년 한부모 아동양육비 대상이 기준중위소득 65% 이하로 넓어졌다. 지원금 상향 폭은 이 근거에 없다.",
  },
  "92:정년연장 추진": {
    status: "underway",
    ref: "policy:progress-check-2026-12#claim-retirement-bill",
    note: "2037년 정년 65세를 담은 고령자고용법 개정안이 2026년 12월 3일 발의됐다. 국회 통과 전이다.",
  },
};
