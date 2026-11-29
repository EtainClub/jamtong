import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 계엄 통제와 권력기관 정비 — 계엄 때 국회를 지키는 법, 경찰국 폐지, 방첩사 해체.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "martial-law-control",
  slug: "martial-law-control",
  title: "계엄 통제와 권력기관 정비",
  subtitle: "계엄 때 국회를 지키는 법, 경찰국 폐지, 방첩사 해체",
  lifeQuestion: "계엄 때 국회 활동을 보호하는 규정과 경찰·군 정보기관의 운영은 어떻게 달라졌을까?",
  kicker: "주요 정책",
  categories: ["institution"],
  summary: "계엄법 개정안은 2025년 7월 3일 국회 본회의를 통과했고, 개정법은 7월 22일 시행됐다. 개정법은 계엄 관련 국무회의 회의록 작성·국회 제출을 의무화하고 국회의원·국회 소속 공무원의 국회 출입 및 회의 방해에 대한 처벌 규정을 신설했다. 행정안전부 경찰국은 2025년 8월 26일 폐지됐으며, 국방부는 2026년 6월 10일 방첩사 해체 및 기능 개편안을 발표했다. 후속 조직은 7월 말 출범하고 8월 창설식까지 진행됐지만, 야당은 이관 준비 부족과 방첩 역량 약화를 우려했다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "2026년 11월 29일 기준으로 국가법령정보센터의 계엄법, 행정안전부·국방부의 공식 발표, KTV의 창설 보도와 언론의 국회 표결·반대 의견 보도를 대조했다. 경찰국 폐지는 8월 26일 시행을 명시한 행안부 자료에 근거하며, 방첩사 후속 조직은 발표 단계에 머문 것이 아니라 출범·창설식이 확인된다. 다만 확보한 자료만으로 경찰의 정치적 중립성 개선, 불법 계엄 재발 억제 효과, 개편 이후 안보수사 성과나 공백 발생 여부를 확정할 수 없다. 야당의 준비 부족 지적은 당시의 주장으로 수록했으며 현재까지 그대로 지속된다고 단정하지 않는다. 별도 방첩 직무수행법 제정과 외부 감찰 인사 등 추가 통제장치의 최종 이행 여부도 이 초안에서는 확인하지 못했다.",
  headlineKeyNumberId: "ml-kn-penalty",
  keyNumbers: [
    {"id": "ml-kn-penalty", "label": "국회 출입·회의 방해 처벌 상한", "value": "5", "unit": "년", "caption": "계엄법 제14조제3항: 징역이나 금고", "claimId": "ml-penalty"},
    {"id": "ml-kn-functions", "label": "방첩사 기능을 나눠 맡는 조직", "value": "3", "unit": "개", "caption": "국방방첩본부·국방보안지원단·조사본부 내 안보수사단", "claimId": "ml-launch"},
  ],
  timeline: [
    {"id": "ml-t-passage", "date": "2025-07-03", "datePrecision": "day", "title": "계엄법 개정안 국회 통과", "summary": "재석 259명 중 찬성 255명, 기권 4명으로 개정안이 가결됐다.", "claimIds": ["ml-passage"]},
    {"id": "ml-t-law", "date": "2025-07-22", "datePrecision": "day", "title": "개정 계엄법 시행", "summary": "국무회의 회의록 작성·제출과 국회 활동 방해 금지·처벌 규정이 마련됐다.", "claimIds": ["ml-records", "ml-penalty", "ml-entry"]},
    {"id": "ml-t-police", "date": "2025-08-26", "datePrecision": "day", "title": "행안부 경찰국 폐지", "summary": "직제와 시행규칙 개정에 따라 경찰국이 폐지됐다.", "claimIds": ["ml-police"]},
    {"id": "ml-t-announcement", "date": "2026-06-10", "datePrecision": "day", "title": "방첩사 해체·기능 개편안 발표", "summary": "국방부는 방첩·보안·안보수사 기능 분산과 동향조사 등 권력형 임무 폐지 방침을 발표했다.", "claimIds": ["ml-reform-plan"]},
    {"id": "ml-t-decrees", "date": "2026-07-21", "datePrecision": "day", "title": "조직 개편 대통령령안 의결", "summary": "국무회의에서 방첩사령부령 폐지령안 등 5개 대통령령안이 의결됐다.", "claimIds": ["ml-decrees"]},
    {"id": "ml-t-launch", "date": "2026-07-31", "datePrecision": "day", "title": "국방방첩본부·보안지원단 출범", "summary": "국방방첩본부는 이날 부대 창설을 명 받았고, 국방보안지원단도 출범했다.", "claimIds": ["ml-launch", "ml-ceremonies"]},
    {"id": "ml-t-ceremonies", "date": "2026-08-03", "datePrecision": "day", "title": "방첩본부·수사단 창설식", "summary": "국방방첩본부와 조사본부의 안보수사단·사이버과학수사단 창설식이 진행됐다.", "claimIds": ["ml-launch", "ml-ceremonies"]},
  ],
  counterpoints: [
    {"id": "ml-cp-haste", "question": "국가안보 조직을 너무 서둘러 해체한 것 아닌가?", "response": "국민의힘 김태규 원내수석대변인은 2026년 7월 24일 업무 범위·책임과 이관 준비가 미흡하다며 개편 중단을 요구했다. 국무회의의 대통령령안 의결과 후속 조직 창설은 확인되지만, 창설 자체가 인력·장비·예산 이관의 원활함을 입증하지는 않는다. 당시 지적이 실제로 어느 정도 발생했고 이후 해소됐는지는 확보한 자료만으로 판단할 수 없다.", "claimIds": ["ml-opposition", "ml-decrees", "ml-launch"]},
    {"id": "ml-cp-security", "question": "정보·수사·보안을 나누면 간첩 수사와 방첩에 공백이 생기지 않을까?", "response": "국민의힘은 정보망과 수사 경험을 단기간에 옮기기 어렵다며 방첩수사 공백을 우려했다. 방첩·보안·안보수사 기능은 세 후속 조직으로 이관됐고, 국방부는 안보수사협의체를 운영해 정보 공유와 공동대응을 하겠다고 밝혔다. 협업 계획은 확인되지만, 실제 협업의 효과나 안보 공백이 없었다는 결론까지 확인된 것은 아니다.", "claimIds": ["ml-opposition", "ml-launch", "ml-coordination"]},
  ],
  claims: [
    { id: "ml-passage", text: "계엄법 일부개정법률안은 2025년 7월 3일 국회 본회의에서 재석 의원 259명 가운데 찬성 255표, 기권 4표로 통과됐다.", assertionType: "FACT", sourceIds: ["src-ml-passage"], verified: true },
    { id: "ml-records", text: "2025년 7월 22일 시행된 개정 계엄법은 대통령이 계엄을 선포하거나 변경하기 위해 국무회의 심의를 거칠 때 일시·장소, 출석자, 발언 내용 등을 기록한 회의록을 즉시 작성하도록 했다. 대통령이 계엄 선포를 국회에 통고할 때에는 그 회의록을 제출하도록 했다.", assertionType: "FACT", sourceIds: ["src-ml-passage", "src-ml-law"], verified: true },
    { id: "ml-penalty", text: "개정 계엄법은 계엄 선포 이후 국회의원 및 국회 소속 공무원의 국회 경내 출입 및 회의를 방해하는 행위를 금지했다. 이를 위반한 자는 제14조제3항에 따라 5년 이하의 징역이나 금고에 처한다.", assertionType: "FACT", sourceIds: ["src-ml-law", "src-ml-passage"], verified: true },
    { id: "ml-entry", text: "개정 계엄법은 계엄 시행 중 계엄사령관의 지휘·감독을 받는 군인·경찰 등의 국회 경내 출입을 제한했다. 국회의장이 요청하거나 허가한 경우는 예외이며, 이를 위반한 출입은 3년 이하의 징역이나 금고 또는 1천만원 이하의 벌금 대상이다.", assertionType: "FACT", sourceIds: ["src-ml-passage", "src-ml-law"], verified: true },
    { id: "ml-police", text: "행정안전부 경찰국은 2025년 8월 26일 「행정안전부와 그 소속기관 직제」 및 직제 시행규칙 개정에 따라 폐지됐다.", assertionType: "FACT", sourceIds: ["src-ml-police"], verified: true },
    { id: "ml-reform-plan", text: "국방부는 2026년 6월 10일 국군방첩사령부를 해체하고 방첩·보안·안보수사 기능을 분산하는 개편안을 발표했다. 동향조사·인사첩보·세평수집과 불법·비리 정보수집 등 권력형 임무를 폐지하겠다는 방침을 제시했다.", assertionType: "CLAIM", assertedBy: "국방부", sourceIds: ["src-ml-announcement"], verified: true },
    { id: "ml-decrees", text: "2026년 7월 21일 국무회의에서 국군방첩사령부령 폐지령안 등 조직 개편을 위한 5개 대통령령안이 의결됐다.", assertionType: "FACT", sourceIds: ["src-ml-decrees"], verified: true },
    { id: "ml-launch", text: "방첩사 해체 이후 방첩·보안·안보수사 기능은 국방방첩본부·국방보안지원단·국방부조사본부 내 안보수사단 등 3개 조직으로 이관됐다. 국방방첩본부는 2026년 7월 31일부로 부대 창설을 명 받았으며 8월 3일 창설식을 진행했다.", assertionType: "FACT", sourceIds: ["src-ml-launch", "src-ml-ceremonies"], verified: true },
    { id: "ml-ceremonies", text: "국방보안지원단은 2026년 7월 31일 출범했다. 국방부조사본부는 8월 3일 안보수사단 및 사이버과학수사단 창설식을 개최했다.", assertionType: "FACT", sourceIds: ["src-ml-ceremonies"], verified: true },
    { id: "ml-opposition", text: "국민의힘 김태규 원내수석대변인은 2026년 7월 24일 방첩사 개편의 준비 기간이 부족하고 조직별 업무 범위·책임과 기능 이관 기준이 명확하지 않다며 중단을 요구했다. 정보망·수사 경험의 이전이 단기간에 어렵다며 방첩수사 공백을 우려했다.", assertionType: "CLAIM", assertedBy: "김태규 국민의힘 원내수석대변인", sourceIds: ["src-ml-opposition"], verified: true },
    { id: "ml-coordination", text: "국방부는 국방방첩본부·국방부조사본부·국방보안지원단이 참여하는 안보수사협의체를 지속 운영해 정보 공유와 공동대응을 추진하겠다고 밝혔다. 기능을 인수한 조직들의 정상적인 임무 수행과 안보 공백 방지를 위한 안정화 대책도 계속 추진하겠다고 밝혔다.", assertionType: "CLAIM", assertedBy: "국방부", sourceIds: ["src-ml-ceremonies", "src-ml-launch"], verified: true },
  ],
  sources: [
    { id: "src-ml-passage", title: "'계엄시 군·경 국회 출입 금지' 계엄법 개정안 국회 본회의 통과", url: "https://www.newspim.com/news/view/20250703000841", publisher: "뉴스핌", publishedAt: "2025-07-03", type: "press", license: "quotable", quote: "국회는 이날 본회의를 열고 계엄법 일부개정법률안을 재석 의원 259명 가운데 찬성 255표, 기권 4표로 통과시켰다." },
    { id: "src-ml-law", title: "계엄법 제14조(벌칙) — 2025년 7월 22일 시행", url: "https://www.law.go.kr/LSW/lsSideInfoP.do?docCls=jo&joBrNo=00&joNo=0014&lsiSeq=272873&urlMode=lsScJoRltInfoR", publisher: "국가법령정보센터", publishedAt: "2025-07-22", type: "legislative", license: "public", quote: "③ 제11조의2를 위반하여 국회의원 및 국회 소속 공무원의 국회 경내 출입 및 회의를 방해한 자는 5년 이하의 징역이나 금고에 처한다." },
    { id: "src-ml-police", title: "8월 26일, 경찰국 폐지 완료", url: "https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=120000", publisher: "행정안전부", publishedAt: "2025-08-25", type: "official", license: "public", quote: "「행정안전부와 그 소속기관 직제」 개정안 공포·시행('25.8.26.)" },
    { id: "src-ml-announcement", title: "국방부, 국군방첩사령부 해체…방첩·보안·안보수사 기능 분산", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148966271", publisher: "국방부·대한민국 정책브리핑", publishedAt: "2026-06-10", type: "official", license: "public", quote: "권력기관화 수단인 동향조사·인사첩보·세평수집 기능과 정보기관 고유 업무가 아닌 불법·비리 정보 수집 등 권력형 임무·기능은 폐지한다." },
    { id: "src-ml-decrees", title: "'방첩사 폐지' 국무회의 의결…이달 말 국방방첩본부·보안지원단 창설", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148968513", publisher: "국방부·대한민국 정책브리핑", publishedAt: "2026-07-21", type: "official", license: "public", quote: "국방부는 21일 국무회의에서 국군방첩사령부 조직개편을 위한 '국군방첩사령부령' 폐지령안 등 5개 대통령령을 의결했다고 밝혔다." },
    { id: "src-ml-launch", title: "국방방첩본부 등 3개 조직 창설···\"어두운 방첩사 결별\"", url: "https://www.ktv.go.kr/news/major/view?autoplay=Y&content_id=758877", publisher: "KTV 국민방송", publishedAt: "2026-08-03", type: "official", license: "public", quote: "국방방첩본부는 2026년 7월 31일부로 부대 창설을 명 받았습니다." },
    { id: "src-ml-ceremonies", title: "군 방첩정보 전문조직 '국방방첩본부' 창설…안보위협 선제 대응", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148969263&pWiseMinistry=ministryNews&repCode=A00005&repCodeType=%EC%A0%95%EB%B6%80%EB%B6%80%EC%B2%98", publisher: "국방부·대한민국 정책브리핑", publishedAt: "2026-08-03", type: "official", license: "public", quote: "한편 국방부조사본부는 3일 박정훈 국방부조사본부장(해병 준장) 주관으로 안보수사단 및 사이버과학수사단 창설식을 개최했다." },
    { id: "src-ml-opposition", title: "국민의힘 \"방첩사 졸속 해체 중단해야…방첩수사 기능 공백 우려\"", url: "https://www.newspim.com/news/view/20260724000494", publisher: "뉴스핌", publishedAt: "2026-07-24", type: "press", license: "quotable", quote: "그는 \"이런 행정적 혼선보다 더욱 우려되는 것은 방첩수사 기능에 공백이 발생할 수 있다는 점\"이라며" },
  ],
};

export const martialLawControl = achievementSchema.parse(raw);
