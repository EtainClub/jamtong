import { achievementSchema, type AchievementInput } from "@/content/schema";

/**
 * 공영방송 지배구조 개편 — KBS 이사 추천·사장 선임 절차 변경과 방미통위 출범.
 *
 * ★ 2026-11-29 작성. 초안은 Codex(GPT)가 실시간 검색으로 1차 자료(법령·정책브리핑·부처 보도자료)와 보도를 모아 썼고,
 *   에이전트가 출처 페이지를 직접 받아 인용문과 claim의 숫자를 대조한 뒤 내용을 읽어 고쳤다(docs/gov-achievements-p2-review.md).
 * ★ 계획·추진과 시행·완료, 현 정부 이전의 일을 구분했다. 부처의 계획·평가와 비판은 CLAIM(주장한 쪽)으로 적었다.
 */
const raw: AchievementInput = {
  id: "public-broadcasting",
  slug: "public-broadcasting",
  title: "공영방송 지배구조 개편",
  subtitle: "KBS 이사 추천·사장 선임 절차 변경과 방미통위 출범",
  lifeQuestion: "공영방송 이사와 사장을 정하는 절차는 어떻게 바뀌었고, 실제 인선은 어디까지 진행됐나요?",
  kicker: "주요 정책",
  categories: ["institution"],
  summary: "이재명 정부 출범 이후인 2025년 8월 26일 개정 방송법이 시행돼 KBS 이사회 정원이 11명에서 15명으로 늘고 이사 추천 주체가 다양해졌다. 사장후보국민추천위원회와 사장 후보자 확정을 위한 특별다수제, 노사 동수 편성위원회가 법에 도입됐다. 2025년 10월 1일에는 기존 방송통신위원회가 폐지되고 방송미디어통신위원회가 출범했다. KBS는 2026년 10월 이태현을 사장 최종 후보자로 선출했으나, 이사 추천 지연과 헌법소원·가처분 등 분쟁이 이어졌으며 11월 27일에는 대통령의 청문보고서 재송부 요청이 보도됐다.",
  type: "policy",
  publishStatus: "published",
  sourceNote: "방송통신위원회·방송미디어통신위원회 보도자료와 국가법령정보센터의 설치법, 실제 열람한 주요 언론 보도를 토대로 작성했다. 법률상 제도 도입과 실제 구성·운영을 구분했다. 2026년 11월 29일 기준 이번 조사에서 확인한 최신 사장 인선 절차는 11월 27일 청문보고서 재송부 요청이며, 이태현 후보자의 최종 임명·취임은 확인하지 못했다. KBS 이사회 정원 충원 완료, 편성위원회의 전면적 정상 운영, 헌법소원의 최종 결정과 후속 소송 결과도 확인하지 못했다. 방송의 독립성·공정성이 실제로 개선됐다는 효과는 이 자료만으로 판단할 수 없다.",
  headlineKeyNumberId: "pb-kn-board",
  keyNumbers: [
    {"id": "pb-kn-board", "label": "KBS 이사회 법정 정원", "value": "15", "unit": "명", "caption": "종전 11명에서 확대된 정원으로, 실제 선임 인원과 다르다.", "claimId": "pb-board-rule"},
    {"id": "pb-kn-majority", "label": "사장 후보자 확정 의결 기준", "value": "3/5", "caption": "재적이사 기준 특별다수제", "claimId": "pb-president-rule"},
    {"id": "pb-kn-editorial", "label": "편성위원회 구성", "value": "10", "unit": "명", "caption": "방송사업자 추천 5명·종사자 대표 추천 5명", "claimId": "pb-editorial-rule"},
    {"id": "pb-kn-regulator", "label": "방미통위 법정 위원 수", "value": "7", "unit": "명", "caption": "위원장·부위원장·상임위원 1명과 비상임위원 4명", "claimId": "pb-regulator"},
  ],
  timeline: [
    {"id": "pb-t-act", "date": "2025-08-26", "datePrecision": "day", "title": "개정 방송법 시행", "summary": "KBS 이사 정원 확대와 이사 추천 주체 다양화, 사장 후보 추천·편성 참여 절차가 법에 도입됐다.", "claimIds": ["pb-board-rule", "pb-president-rule", "pb-editorial-rule"]},
    {"id": "pb-t-constitutional", "date": "2025-09-12", "datePrecision": "day", "title": "KBS 이사들 헌법소원", "summary": "KBS 이사 6명이 이사회 재구성 부칙에 대해 헌법소원과 효력정지 가처분을 신청했다.", "claimIds": ["pb-constitutional-filing", "pb-constitutional-objection"]},
    {"id": "pb-t-regulator", "date": "2025-10-01", "datePrecision": "day", "title": "방통위 폐지·방미통위 출범", "summary": "설치법 시행으로 방송 규제·진흥 체계를 담당할 새 위원회가 출범했다.", "claimIds": ["pb-regulator"]},
    {"id": "pb-t-board", "date": "2026-07-21", "datePrecision": "day", "title": "KBS 신임 이사 8명 임기 시작", "summary": "법원 결정 보도에서 확인되는 신임 이사 8명의 임기 시작일이다. 법정 정원 15명은 채워지지 않았다.", "claimIds": ["pb-board-implementation"]},
    {"id": "pb-t-injunction", "date": "2026-10-02", "datePrecision": "day", "title": "사장 선임 중단 가처분 기각", "summary": "법원은 박장범 사장의 신청을 기각하면서도 이사회 구성 문제의 최종 판단에는 본안 심리가 필요하다고 밝혔다.", "claimIds": ["pb-injunction"]},
    {"id": "pb-t-additional", "date": "2026-10-15", "datePrecision": "day", "title": "야당 추천 KBS 이사 임명제청", "summary": "방미통위가 국민의힘 추천 2명을 임명 제청하고, 시청자위원회·임직원 추천 지연 해소를 촉구했다.", "claimIds": ["pb-board-pending"]},
    {"id": "pb-t-candidate", "date": "2026-10-20", "datePrecision": "day", "title": "이태현 사장 최종 후보 선출", "summary": "재적이사 10명 중 6표 이상으로 선출됐다. 국민의힘 추천 이사들은 표결에 불참했다.", "claimIds": ["pb-final-candidate"]},
    {"id": "pb-t-hearing", "date": "2026-11-27", "datePrecision": "day", "title": "청문보고서 재송부 요청", "summary": "11월 24일 인사청문회 이후 보고서가 기한 내 채택되지 않아 대통령이 12월 2일까지 재송부를 요청한 사실이 보도됐다.", "claimIds": ["pb-hearing-status"]},
  ],
  counterpoints: [
    {"id": "pb-cp-control", "question": "추천 주체를 늘려도 여권·노조의 방송장악으로 이어지는 것 아닌가요?", "response": "국민의힘은 이사 추천권 배분이 여권과 언론노조 등에 유리하다고 비판했다. 법률상으로는 이사 추천 주체가 늘고 사장 후보자 확정에 재적이사 3/5 이상의 찬성이 필요해졌다. 다만 제도 변경만으로 정치적 영향력이 줄었거나 방송의 공정성이 개선됐다고 입증되지는 않는다.", "claimIds": ["pb-opposition", "pb-board-rule", "pb-president-rule"]},
    {"id": "pb-cp-tenure", "question": "기존 이사와 사장의 임기를 줄여 교체하는 것은 방송 독립성 침해 아닌가요?", "response": "새 이사회 구성을 요구한 부칙 때문에 기존 이사들이 기본권 침해를 주장하며 헌법소원을 제기한 것은 사실이다. 박장범 사장의 별도 선임절차 중단 가처분은 기각됐으나, 재판부는 일부 추천 주체가 빠진 결의에 부적절한 측면이 있다고 지적했다. 가처분 기각을 부칙 전체의 합헌 확정이나 모든 법적 분쟁의 종결로 볼 수 없으며, 이번 조사에서 헌법소원 최종 결정은 확인하지 못했다.", "claimIds": ["pb-constitutional-filing", "pb-constitutional-objection", "pb-injunction"]},
    {"id": "pb-cp-participation", "question": "시청자·직원 추천 이사가 빠진 채 사장을 뽑으면 참여 확대가 실현된 건가요?", "response": "2026년 10월 15일에도 시청자위원회 추천 2명과 임직원 과반수 추천 3명의 추천이 지연된 사실이 공식 확인됐다. 10월 20일 최종 후보자 선출 당시 재적이사는 법정 정원 15명에 못 미치는 10명이었고, 국민의힘 추천 이사들도 표결에 불참했다. 따라서 법률상 참여 통로의 확대와 실제 참여의 충족을 구분해야 하며, 인선과 운영이 모두 완료됐다고 설명할 수 없다.", "claimIds": ["pb-board-rule", "pb-board-pending", "pb-final-candidate"]},
    {"id": "pb-cp-completion", "question": "법 시행 뒤 KBS 새 사장 선임까지 완료됐나요?", "response": "2026년 10월 20일 이태현이 최종 후보자로 선출되고 11월 24일 인사청문회가 열렸다. 11월 27일에는 대통령의 청문보고서 재송부 요청이 보도됐다. 11월 29일 기준 이번 조사에서는 최종 임명과 취임을 확인하지 못했으므로 후보자 선출을 사장 취임으로 설명하지 않는다.", "claimIds": ["pb-final-candidate", "pb-hearing-status"]},
  ],
  claims: [
    { id: "pb-board-rule", text: "2025년 8월 26일 시행된 개정 방송법은 KBS 이사회 정원을 11명에서 15명으로 확대했다. 국회뿐 아니라 방송사 임직원, 시청자위원회, 방송미디어학회, 변호사 단체 등에도 이사 추천권을 부여했다.", assertionType: "FACT", sourceIds: ["src-broadcast-act"], verified: true },
    { id: "pb-president-rule", text: "개정 방송법은 KBS 등에 사장후보국민추천위원회를 두고 이사회가 재적 3/5 이상의 찬성으로 사장 후보자를 확정하도록 정했다. 이는 법률상 선임 절차의 변경이다.", assertionType: "FACT", sourceIds: ["src-broadcast-act"], verified: true },
    { id: "pb-editorial-rule", text: "개정 방송법은 지상파 텔레비전·종합편성·보도전문 방송에 방송사업자 추천 5명과 종사자 대표 추천 5명 등 총 10명의 편성위원회를 구성하도록 했다. KBS 등의 보도책임자를 임명할 때 해당 분야 종사자 과반수의 동의를 얻도록 하는 제도도 도입했다.", assertionType: "FACT", sourceIds: ["src-broadcast-act"], verified: true },
    { id: "pb-regulator", text: "방송미디어통신위원회의 설치 및 운영에 관한 법률은 2025년 10월 1일 시행됐다. 기존 방송통신위원회가 폐지되고 대통령 소속 방송미디어통신위원회가 출범했으며, 법정 위원 구성은 위원장·부위원장·상임위원 1명과 비상임위원 4명 등 총 7명이다.", assertionType: "FACT", sourceIds: ["src-installation-law"], verified: true },
    { id: "pb-opposition", text: "국민의힘 송언석 비상대책위원장 겸 원내대표는 2025년 8월 5일 방송3법이 이사 수를 늘려 민주당·언론노조·민변 등에 배분하는 방식이라며 정권의 방송장악이라고 비판했다. 이는 야당의 정치적 평가다.", assertionType: "CLAIM", assertedBy: "국민의힘 송언석 비상대책위원장 겸 원내대표", sourceIds: ["src-opposition"], verified: true },
    { id: "pb-constitutional-filing", text: "KBS 이사 6명은 2025년 9월 12일 개정 방송법 부칙 제2조 제1항·제2항에 대해 헌법소원과 효력정지 가처분을 신청했다. 해당 부칙은 시행 이후 3개월 이내 새 이사회 구성과 후임자 선임 때까지 기존 이사의 직무 수행을 규정했다.", assertionType: "FACT", sourceIds: ["src-constitutional"], verified: true },
    { id: "pb-constitutional-objection", text: "헌법소원을 제기한 KBS 이사들은 새 이사회 구성에 관한 부칙이 직업 수행의 자유와 방송의 자유를 침해한다고 주장했다.", assertionType: "CLAIM", assertedBy: "2025년 9월 헌법소원을 제기한 KBS 이사 6명", sourceIds: ["src-constitutional"], verified: true },
    { id: "pb-board-implementation", text: "2026년 10월 2일 법원 결정 보도에 따르면 KBS 신임 이사 8명은 같은 해 7월 21일부터 임기를 시작했다. KBS 이사회는 정원 15명을 모두 채우지 못한 상태에서 8월 26일 신임 사장 임명제청 절차와 방법을 만장일치로 의결했다.", assertionType: "FACT", sourceIds: ["src-injunction"], verified: true },
    { id: "pb-injunction", text: "서울남부지법은 2026년 10월 2일 박장범 사장이 제기한 이사회 결의 효력정지 가처분 신청을 기각했다. 재판부는 의결정족수 미달로 보지 않았지만 시청자위원회·임직원 추천 이사 없이 결의한 점에 부적절한 측면이 있다고 지적하고, 최종 판단에는 본안 심리가 필요하다고 밝혔다.", assertionType: "FACT", sourceIds: ["src-injunction"], verified: true },
    { id: "pb-board-pending", text: "방미통위는 2026년 10월 15일 국민의힘이 추천한 KBS 이사 2명을 대통령에게 임명 제청했다. 같은 날 시청자위원회 추천 2명과 임직원 과반수 추천 3명의 추천이 지연되고 있다며 조속한 추천을 촉구했다.", assertionType: "FACT", sourceIds: ["src-board-october"], verified: true },
    { id: "pb-final-candidate", text: "KBS 이사회는 2026년 10월 20일 이태현 전 웨이브 대표를 사장 최종 후보자로 선출했다. 당시 재적이사 10명 가운데 방송법상 기준인 6표 이상을 얻었으며 정확한 득표수는 공개되지 않았다. 국민의힘 추천 이사들은 검증 시간 부족을 이유로 표결 연기를 요청했으나 받아들여지지 않자 표결에 불참했다.", assertionType: "FACT", sourceIds: ["src-final-candidate"], verified: true },
    { id: "pb-hearing-status", text: "이태현 KBS 사장 후보자에 대한 국회 인사청문회는 2026년 11월 24일 열렸다. 11월 27일 보도에 따르면 이재명 대통령은 청문보고서가 기한 내 채택되지 않자 국회에 12월 2일까지 보고서를 다시 보내달라고 요청했다.", assertionType: "FACT", sourceIds: ["src-hearing", "src-resubmission"], verified: true },
  ],
  sources: [
    { id: "src-broadcast-act", title: "개정 「방송법」, 26일부터 시행", url: "https://www.kmcc.go.kr/user.do?boardId=1113&boardSeq=67525&dc=K00000200&mode=view&page=A05030000", publisher: "방송통신위원회", publishedAt: "2025-08-25", type: "official", license: "public", quote: "개정된 「방송법」은 ▲한국방송공사(KBS) 이사 수 확대 및 추천 주체 다양화 ▲사장추천위원회 설치 ▲보도책임자 임명동의제 도입 ▲편성위원회 설치 ▲시청자위원회 설치 대상 확대" },
    { id: "src-installation-law", title: "방송미디어통신위원회의 설치 및 운영에 관한 법률 제정", url: "https://www.law.go.kr/lsInfoP.do?lsiSeq=277303&viewCls=lsRvsDocInfoR", publisher: "국가법령정보센터", publishedAt: "2025-10-01", type: "legislative", license: "public", quote: "[시행 2025. 10. 1.] [법률 제21066호, 2025. 10. 1., 제정]" },
    { id: "src-opposition", title: "국민의힘, 與 방송3법 강행 추진에 “李의 언론 영구 장악 음모”", url: "https://www.donga.com/news/Politics/article/all/20250805/132130039/1", publisher: "동아일보(뉴시스 기사)", publishedAt: "2025-08-05", type: "press", license: "quotable", quote: "이사 수를 늘려서 민주당, 언론노조, 민변 등에 골고루 배분하는 ‘공영방송 나눠먹기법’" },
    { id: "src-constitutional", title: "'3개월 내 이사회 교체' 개정 방송법에 KBS 이사들 헌법소원", url: "https://www.yna.co.kr/view/AKR20250915070600004", publisher: "연합뉴스", publishedAt: "2025-09-15", type: "press", license: "quotable", quote: "KBS 이사 6명은 지난 12일 방송법 부칙 제2조 1항과 2항에 대해 위헌임을 확인해달라는 헌법소원을 내고 효력정지 가처분도 함께 신청했다." },
    { id: "src-injunction", title: "법원, 박장범 가처분 기각…“KBS 이사회 의결에 하자 없어”(종합)", url: "https://www.yna.co.kr/view/AKR20261002090351004", publisher: "연합뉴스", publishedAt: "2026-10-02", type: "press", license: "quotable", quote: "현 단계에서 명백하고 중대한 하자가 있어 무효라고 단정하기는 어렵다" },
    { id: "src-board-october", title: "공영방송 이사 임명제청·임명 및 EBS 감사 임명 의결", url: "https://www.kmcc.go.kr/user.do;jsessionid=CaM6XYo5BhXSoe6MRkdziNY6WjiTGtCVu_LNJcf8.servlet-aihgcldhome10?boardId=1113&boardSeq=69583&cp=1&dc=&mode=view&nop=10&page=A05030000", publisher: "방송미디어통신위원회", publishedAt: "2026-10-15", type: "official", license: "public", quote: "한국방송공사 이사의 경우 국회 교섭단체(국민의힘)가 추천한 2인을 대통령에게 임명 제청했고," },
    { id: "src-final-candidate", title: "이태현 전 웨이브 대표, KBS 사장 최종 후보 선임", url: "https://www.etnews.com/20261020000382?m=1", publisher: "전자신문", publishedAt: "2026-10-20", type: "press", license: "quotable", quote: "이 후보자는 재적이사 10명 중 방송법 기준인 6표 이상을 얻어 최종 후보로 선출됐다." },
    { id: "src-hearing", title: "이태현 KBS 사장 후보자 “보편적 시청권, KBS 책무 중 하나”(종합)", url: "https://www.yna.co.kr/view/AKR20261124098651005", publisher: "연합뉴스", publishedAt: "2026-11-24", type: "press", license: "quotable", quote: "이태현 KBS 사장 후보자가 24일 국회 과학기술방송통신위원회 전체회의에서 열린 인사청문회에서 의원 질의에 답하고 있다." },
    { id: "src-resubmission", title: "李대통령, 이태현 KBS사장 후보 청문보고서 재송부요청…임명수순", url: "https://www.yna.co.kr/view/AKR20261127109900001", publisher: "연합뉴스", publishedAt: "2026-11-27", type: "press", license: "quotable", quote: "이재명 대통령이 이태현 KBS 사장 후보자에 대한 인사청문경과보고서를 내달 2일까지 보내달라고 국회에 다시 요청한 것으로 27일 알려졌다." },
  ],
};

export const publicBroadcasting = achievementSchema.parse(raw);
