/* /showcase 전용 데이터: 숫자 띠와 ⌘K 한 장 요약. 값은 이력서·저장소에서 확인된 것만 둔다. */
type L = { ko: string; en: string };

export const ticker: { value: string; label: L }[] = [
  { value: "5", label: { ko: "소개하는 프로젝트", en: "featured projects" } },
  { value: "25", label: { ko: "상담 예약 사용자", en: "reservation users" } },
  { value: "409", label: { ko: "예약 중복 요청 응답", en: "reservation conflict response" } },
  { value: "30/31", label: { ko: "MCM 실서버 API 연동", en: "MCM live APIs integrated" } },
  { value: "23→2.3MB", label: { ko: "NADOK 첫 방문 전송량", en: "NADOK first-visit transfer" } },
  { value: "6", label: { ko: "Overlap으로 확정한 회의", en: "meetings settled with Overlap" } },
  { value: "오프라인", label: { ko: "Cropy 기기 내 진단", en: "Cropy on-device diagnosis" } },
];

export const profile = {
  name: "김헌영",
  role: "프론트엔드 개발자",
  school: "한성대학교 컴퓨터공학부 웹공학트랙",
  graduation: "2027.02 졸업예정",
  gpa: "학점 3.95 / 4.5",
  honor: "3-2 단과대 최우수 장학금",
  email: "rlagjsdud3@gmail.com",
  github: "https://github.com/khy1121",
  resume: "/이력서_김헌영.pdf",
  looking: "인턴 · 전환형 인턴 · 신입",
  certs: ["정보처리기사 필기 합격", "SQLD"],
  highlights: [
    { k: "소개하는 프로젝트", v: "7개" },
    { k: "상담 예약 사용자", v: "교수 3 · 학생 22" },
    { k: "예약 중복 요청 응답", v: "HTTP 409" },
    { k: "MCM 인증 상태", v: "3가지" },
    { k: "MCM 실서버 API 연동", v: "31개 중 30개" },
    { k: "NADOK 첫 방문 사전 캐시", v: "23MB → 2.3MB" },
  ],
  principles: [
    "내가 먼저 쓰는 제품을 만든다",
    "무엇을 만들지 않을지를 더 오래 고민한다",
    "초안은 도구, 판단은 사람, 게이트는 CI",
  ],
} as const;
