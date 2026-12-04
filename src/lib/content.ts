export type Lang = "ko" | "en";

type L = { ko: string; en: string };

export type Case = { title: string; problem: string; solution: string; result: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  shot?: string;
  thumb?: string; // 갤러리용 16:10 미리보기
  /* 배포 화면을 녹화한 동작 미리보기(애니메이션 WebP)와 정지 프레임. note는 녹화 조건 */
  preview?: { src: string; poster: string; note?: string };
  period: string;
  /* 운영 상태와 팀 구성. 카드·상세 상단 메타에 쓴다 */
  status: "운영 중" | "진행 중" | "종료";
  team: string;
  /* 홈에서 크게 보여 줄 대표 프로젝트 */
  featured?: boolean;
  role: L;
  summary: L;
  problem: L;
  result: L;
  /* 기본 페이지(/)의 "문제와 해결 과정"에 펼쳐 보이는 사례. 프로젝트마다 3개 */
  cases: Case[];
  /* 이력서(/resume)용 한두 줄 요약. 자세한 과정은 상세 페이지에 둔다 */
  resumeLines: string[];
  /* 제출용 이력서에서 숫자 줄 대신 쓰는 한 줄. 없으면 stats를 쓰고, null이면 숫자 줄을 싣지 않는다 */
  resumeStat?: string | null;
  /* 제출용 이력서 맨 위 '내 역할' 한 줄. 직함 대신 실제로 맡은 일과 팀원이 맡은 부분을 적는다 */
  resumeRole?: string;
  /* 제출용 이력서에 실을 사례 번호. 없으면 첫 번째 */
  resumeCase?: number;
  /* 사전에 정한 목표(없으면 외부 기준)와 실제 성과. 기준: 이력서/목표성과_기준문안_2026-12-04.md */
  goal?: { target: L; outcome: L };
  stats: { value: string; label: L }[];
  stack: string[];
  repo?: string;
  demo?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "overlap",
    preview: { src: "/previews/overlap.webp", poster: "/previews/overlap-poster.webp", note: "배포 사이트 녹화 · 본인 테스트 약속" },
    thumb: "/shots/thumbs/overlap.webp",
    title: "Overlap",
    kind: "팀 회의 일정 조율",
    period: "2026.11",
    status: "운영 중",
    team: "개인",
    featured: true,
    role: { ko: "개인 · 기획·개발·운영", en: "Solo · planning, development and operation" },
    summary: {
      ko: "각자 되는 시간을 칠하면 모두가 겹치는 시간을 찾아 제안하는 웹앱",
      en: "A web app that finds the time everyone shares once each person paints their availability",
    },
    problem: {
      ko: "해커톤 팀 회의를 잡을 때 일정을 등록하고도 서너 번 연락을 주고받아야 했다.",
      en: "Scheduling a hackathon team meeting still took three or four rounds of messages after entering availability.",
    },
    result: {
      ko: "초대된 약속에 일정을 한 번 입력하면 전원이 되는 시간과 추천 시간을 계산. Supabase Realtime으로 입력을 동기화하고 RLS로 본인 일정만 수정하게 제한. 출시 2주 만에 16명이 가입했고, 3주 동안 가입 19명 중 14명이 일정을 입력해 2~7명이 참여한 회의 6건을 확정.",
      en: "One entry per person yields the shared and recommended slots. Supabase Realtime syncs input and RLS limits edits to your own schedule. 16 people signed up in the first two weeks; over three weeks 14 of 19 sign-ups entered availability and 6 meetings of 2–7 people were settled.",
    },
    cases: [
      { title: "여러 명이 동시에 칠하는 시간표", problem: "각자 시간표를 칠하는 동안 다른 사람 입력이 보이지 않으면 결국 메신저로 다시 확인해야 했다.", solution: "Supabase Realtime으로 입력을 바로 동기화하고, RLS로 자기 일정만 고칠 수 있게 했다.", result: "전원 가능 시간과 추천 시간을 연속 구간으로 보여 주고, 입력자가 절반 미만이면 초대부터 권한다." },
      { title: "가입과 초대의 부담", problem: "일정 하나 맞추자고 이메일 가입을 요구하면 팀원이 들어오지 않는다.", solution: "이메일 없이 가입하게 하고, Edge Function이 SHA-256(이름|생년월일)로 내부 식별자를 만든다. 카카오 로그인과 카톡 공유 초대를 붙였다.", result: "생년월일은 저장하지 않는다. Google 캘린더는 free/busy 범위만 요청해 일정 내용은 받지 않는다." },
      { title: "직접 쓰면서 찾은 버그", problem: "카카오톡 인앱 브라우저·갤럭시 큰 글꼴에서 화면이 옆으로 밀렸고, 새 버전 배포 직후 흰 화면이 떴다.", solution: "뷰포트 폭과 글꼴 확대에 맞춰 레이아웃을 고치고, 배포 직후 MIME text/html로 깨지는 경우를 막았다.", result: "앱을 켜 둔 사이 새 버전이 나오면 새로고침 안내를 띄운다. \"스크롤과 칠하기가 겹쳐 불편하다\"는 사용자 의견은 받은 당일 '길게 눌러 칠하기'로 반영했다." },
    ],
    resumeLines: ["사용자 의견을 받은 당일 '길게 눌러 칠하기'로 바꾸고, 운영 중 발견한 인앱 브라우저·배포 직후 흰 화면 문제 수정"],
    goal: {
      target: { ko: "출시 2주 안에 가입 10명, 실제 약속 확정 2회", en: "10 sign-ups and 2 confirmed meetings within 2 weeks of launch" },
      outcome: { ko: "2주째 가입 16명(목표의 1.6배), 5명 이상 참여한 회의 3건 확정", en: "16 sign-ups by week 2 (1.6× the goal), 3 meetings of 5+ people confirmed" },
    },
    stats: [
      { value: "6", label: { ko: "확정한 회의 · 2~7명", en: "meetings settled · 2–7 people" } },
      { value: "14", label: { ko: "일정 입력 사용자 · 가입 19", en: "people entered availability · 19 signed up" } },
    ],
    resumeStat: "가입 19명 · 일정 입력 14명 · 2~7명이 참여한 회의 6건 확정",
    resumeRole: "1인 개발 · 기획, React·Supabase 구현, 배포, 운영까지 전부 직접",
    stack: ["React 18", "Vite", "Supabase", "PWA"],
    repo: "https://github.com/khy1121/overlap",
    demo: "https://overlap-liard.vercel.app",
    accent: "#F2B544",
  },
  {
    slug: "omfres",
    preview: { src: "/previews/omfres.webp", poster: "/previews/omfres-poster.webp", note: "배포 사이트 녹화 · 예약 제출 전까지" },
    thumb: "/shots/thumbs/omfres.webp",
    title: "상담 예약",
    kind: "교수 상담 예약 시스템",
    shot: "/shots/omfres.webp",
    period: "2026.09 –",
    status: "운영 중",
    team: "개인",
    featured: true,
    role: { ko: "개인 · 기획·개발·운영 · 교수 3인·학생 22명 사용", en: "Solo · built and operated · used by 3 professors and 22 students" },
    summary: {
      ko: "교수별 상담 규칙에 따라 예약 가능한 시간을 만들고 관리자 화면에서 일정을 관리하는 서비스",
      en: "A reservation service that generates slots from each professor's rules and manages schedules in an admin UI",
    },
    problem: {
      ko: "교수 3인이 학생 22명의 상담 시간을 한 명씩 물어 표로 만들었고, 같은 시간에 요청이 겹치면 구분해 처리해야 했다.",
      en: "Three professors built the schedule for 22 students by asking one at a time, and concurrent requests for a slot needed explicit conflict handling.",
    },
    result: {
      ko: "교수·날짜·시간 키를 Redis SET NX로 선점하고 중복 요청에 HTTP 409를 반환. 관리자 화면에 예약 조회·추가·이동·삭제, 캘린더와 CSV 내보내기를 구현. 결석했던 학생 3명도 주소만 받고 중복 없이 예약.",
      en: "Claimed professor/date/time keys with Redis SET NX and returned HTTP 409 for conflicts. Built reservation management, a calendar and CSV export. Three absent students booked without conflicts from the link alone.",
    },
    cases: [
      { title: "같은 시간대 중복 예약", problem: "학생 여러 명이 같은 시간을 동시에 누르면, 빈자리 확인과 저장 사이에 다른 요청이 끼어 한 자리에 두 명이 예약될 수 있었다.", solution: "DB UNIQUE 제약·트랜잭션과 Redis SET NX를 비교했다. 예약이 '교수·날짜·시간' 한 칸 단위라 칸 하나를 키 하나로 두고 SET NX로 선점하게 했다. 서버리스에서 DB 연결을 오래 붙잡지 않는 점도 고려했다.", result: "먼저 도착한 요청만 성공하고 늦은 요청은 HTTP 409로 거절한다. 아래 재현에서 NX를 끄면 중복 예약이 실제로 뚫린다." },
      { title: "계정 없이 관리자 화면 지키기", problem: "관리자 계정 체계를 붙이기엔 과했지만, PIN 하나만 두면 유출됐을 때 대응할 방법이 없었다.", solution: "PIN은 해시로 저장하고, 세션 서명 키를 PIN 해시에서 만들었다.", result: "PIN을 바꾸면 기존 관리자 세션이 모두 무효화된다." },
      { title: "운영 중 들어온 요청", problem: "처음 넣은 학번 입력이 예약을 번거롭게 했고, 운영 중 연구실 변경과 예약 이동 요청이 들어왔다.", solution: "가입·학번을 없애고 교수 → 날짜·시간 → 이름 3단계로 줄였다. 요일별 시간대·상담 단위·제외 날짜로 슬롯을 만드는 로직을 분리했다.", result: "연구실 변경은 당일 반영했고, 관리자 캘린더·예약 이동·CSV 내보내기를 운영 중에 추가했다. 상담자를 추가하면 바로 예약을 받는다." },
    ],
    resumeLines: ["교수 3명이 학생 22명에게 일일이 물어 만들던 상담 시간표를 대체, 같은 시간대 동시 예약은 Redis SET NX로 선점하고 늦은 요청은 409로 거절"],
    resumeStat: "교수 3명·학생 22명 사용",
    resumeRole: "1인 개발 · 요구 정리, Next.js·Redis 구현, 배포, 운영 요청 반영까지 전부 직접",
    resumeCase: 2,
    goal: {
      target: { ko: "교수님이 실제로 이 사이트로 예약을 받고, 대상 학생 절반 이상이 사용", en: "Professors actually take bookings through it, and at least half of the target students use it" },
      outcome: { ko: "교수 3명 실사용, 대상 학생 22명 전원 사용 (참여율 100%)", en: "Used by 3 professors and all 22 target students (100% participation)" },
    },
    stats: [
      { value: "25", label: { ko: "사용자 · 교수 3 · 학생 22", en: "users · 3 professors, 22 students" } },
      { value: "409", label: { ko: "중복 요청 응답", en: "conflict response" } },
    ],
    stack: ["Next.js 16", "TypeScript", "Upstash Redis"],
    repo: "https://github.com/khy1121/omfres",
    demo: "https://onlyonereservation.vercel.app",
    accent: "#7FD1B9",
  },
  {
    slug: "bbung",
    preview: { src: "/previews/bbung.webp", poster: "/previews/bbung-poster.webp", note: "배포 사이트 녹화 · 경로 지도는 가림" },
    title: "붕붕어스",
    kind: "커플 드라이브 기록 웹앱",
    period: "2026.10 – 11",
    status: "종료",
    team: "해커톤 · 프론트엔드 2인",
    featured: true,
    role: { ko: "4호선톤 해커톤 · 프론트엔드 2인 · 인증·홈·기록 지도·드라이브 카드·커플 연결 담당", en: "Line 4 hackathon · 2 frontend devs · owned auth, home, record map, drive cards and couple linking" },
    summary: {
      ko: "연인과 함께한 드라이브를 기록하고, 테마별 장소 추천과 기록 지도로 다시 떠날 곳을 찾는 모바일 웹앱",
      en: "A mobile web app for couples to record drives, discover places by theme and revisit them on a map",
    },
    problem: {
      ko: "앱을 다시 열면 첫 요청들이 토큰 없이 나가 401을 받았고, 경로 설정 중에 나가 '준비 중'으로 남은 드라이브 때문에 커플 연결을 끊을 수 없었다.",
      en: "On reopen, the first requests went out without a token and got 401, and a drive left 'preparing' mid route setup kept a couple from disconnecting.",
    },
    result: {
      ko: "초기화 단계에서 저장된 토큰을 미리 싣고, '준비 중' 드라이브는 연결 해제 시트에서 바로 취소하게 했다. Storybook·Chromatic으로 PR마다 화면 변경을 비교.",
      en: "Primed the stored token at startup and let users clear a blocking drive from the sheet. Compared UI changes per PR with Storybook and Chromatic.",
    },
    cases: [
      { title: "앱을 열자마자 401이 나던 첫 요청", problem: "로그인한 사용자가 앱을 다시 열면 홈·진행 중 드라이브 조회가 토큰 없이 나가 401을 받았다. React는 자식 화면의 effect를 App의 세션 복구보다 먼저 실행하기 때문이었다.", solution: "인증 상태를 정하는 초기화 단계에서 저장된 토큰을 읽어 API 클라이언트에 바로 실어 두도록 바꿨다(loadStoredSession).", result: "첫 요청부터 토큰이 실려 나가고, 같은 상황을 재현하는 토큰 갱신 테스트를 추가했다." },
      { title: "'준비 중'으로 남은 드라이브가 연결 해제를 막음", problem: "경로 설정 중에 나가면 '준비 중' 드라이브가 남아 커플 연결 해제가 ACTIVE_DRIVE_EXISTS로 막혔는데, 드라이브 화면에는 준비 중인 드라이브를 끝낼 버튼이 없었다.", solution: "연결 해제 실패 원인을 구분해, 준비 중이면 시트에서 바로 취소하고 이미 출발한 드라이브는 드라이브 화면으로 보내 마치게 했다. 홈 배너도 '준비 중인 드라이브'를 따로 알린다.", result: "사용자가 스스로 빠져나올 수 있는 경로를 만들었고, 세 가지 결과(취소·이동·없음)를 테스트와 Storybook 스토리로 남겼다." },
      { title: "시트가 열릴 때 화면 전체가 들썩임", problem: "바텀시트·팝업이 올라올 때 화면 전체가 위아래로 튀었다.", solution: "원인은 접근성을 위해 시트로 포커스를 옮길 때 브라우저가 해당 요소로 스크롤한 것이었다. 포커스 이동은 유지하고 focus({ preventScroll: true })로 스크롤만 막았다.", result: "키보드·스크린리더 사용자의 포커스 흐름은 그대로 두고 흔들림을 없앴으며, 회귀 테스트를 추가했다." },
    ],
    resumeLines: ["경로 설정 중에 나가 '준비 중'으로 남은 드라이브 때문에 커플 연결을 끊을 수 없던 문제를, 연결 해제 시트에서 바로 취소하도록 해결. Storybook·Chromatic으로 PR마다 화면 변경 비교"],
    goal: {
      target: { ko: "로그인 화면 LCP를 Core Web Vitals '나쁨'(4초 초과) 구간에서 벗어나게", en: "Move the login screen's LCP out of the Core Web Vitals 'poor' band (over 4s)" },
      outcome: { ko: "LCP 5.07 → 3.86초, Lighthouse 77 → 84점 (모바일 10회 중앙값)", en: "LCP 5.07s → 3.86s, Lighthouse 77 → 84 (median of 10 mobile runs)" },
    },
    stats: [
      { value: "9", label: { ko: "담당 영역 · 인증·홈·기록 지도·커플 등", en: "areas owned · auth, home, record map, couple and more" } },
      { value: "3", label: { ko: "연결 해제 결과 분기 · 취소·이동·없음", en: "disconnect outcomes · cancel, redirect, none" } },
    ],
    resumeStat: null,
    resumeRole: "FE 2인 중 인증, 홈, 기록 지도, 드라이브 카드, 커플 연결, 온보딩 구현 (주행·경로는 팀원)",
    stack: ["React 19", "TypeScript", "Vite", "Storybook", "Chromatic"],
    repo: "https://github.com/2026-line4thon-team6/2026-line4thon-team6-FE",
    demo: "https://2026-line4thon-team6-fe.vercel.app/",
    accent: "#F2867A",
  },
  {
    slug: "nadok",
    preview: { src: "/previews/nadok.webp", poster: "/previews/nadok-poster.webp", note: "백엔드 종료 후 목 데이터 모드로 녹화" },
    thumb: "/shots/thumbs/nadok.webp",
    title: "NADOK",
    kind: "독서 기록 · 감정 분석",
    shot: "/shots/nadok.webp",
    period: "2026.05 – 08",
    status: "종료",
    team: "팀 · 프론트엔드",
    featured: true,
    role: { ko: "팀 프론트엔드 · 교내 해커톤 대상 · Mixed Content 프록시, 배포 흰 화면 복구, 첫 방문 경량화 담당", en: "Team frontend · campus hackathon grand prize · owned the mixed-content proxy, post-deploy blank-screen recovery and first-visit slimming" },
    summary: {
      ko: "독서 기록과 감정 분석 서비스의 프론트엔드",
      en: "Frontend for a reading-journal and mood-analysis service",
    },
    problem: {
      ko: "HTTPS 배포에서 HTTP 백엔드 호출이 Mixed Content로 전부 막혔다.",
      en: "On HTTPS every call to the HTTP backend was blocked as mixed content.",
    },
    result: {
      ko: "Vercel Functions의 동일 출처 프록시와 이미지 URL 정규화를 적용. 회원정보·세션 검사를 공통화하고 모바일 키보드 대응과 PWA 업데이트 안내를 추가. 8.79MB SVG 배너는 16KB WebP로 교체.",
      en: "Added a same-origin Vercel Functions proxy and image URL normalization, shared profile/session checks, mobile keyboard handling and PWA update prompts. Replaced an 8.79MB SVG banner with a 16KB WebP.",
    },
    cases: [
      { title: "배포하자마자 막힌 백엔드 호출", problem: "HTTPS 페이지에서 HTTP 백엔드를 부르니 Mixed Content로 전부 막혔고, 서버 주소도 클라이언트 코드에 드러나 있었다.", solution: "Vercel Function 프록시와 rewrite로 /api, /uploads 요청을 거쳐 가게 하고, 실제 주소는 환경변수에만 두었다.", result: "HTTPS 페이지에서 HTTP 주소를 쓰면 axios 단계에서 막히게 해 같은 실수를 반복하지 않게 했다." },
      { title: "배포할 때마다 흰 화면 위험", problem: "코드 분할 후 배포하면, 열어 둔 화면이 사라진 옛 파일을 요청해 하얗게 깨질 수 있었다.", solution: "없는 파일은 404로 응답하게 하고, 화면 파일을 못 받으면 한 번만 새로고침한다. PWA는 30분마다와 복귀 시 업데이트를 확인해 배너로 알린다.", result: "성능 기법이 새 실패를 만든다는 것을 배웠다. 도입할 때 실패 상황까지 함께 설계한다." },
      { title: "성공처럼 보이던 분석 실패", problem: "감정 분석 API가 실패해도 기본 캐릭터가 떠서 사용자가 실패를 알 수 없었다.", solution: "실패하면 오류 화면과 재시도로 보내고, 백엔드가 대체 결과를 주면 '임의 추천' 배너를 붙였다.", result: "함께 8.79MB SVG 배너를 16KB WebP로 바꾸는 등 경량화로 첫 방문 사전 캐시를 23MB에서 2.3MB로 줄였다." },
    ],
    resumeRole: "프론트엔드 · Vercel Function 프록시, 배포 흰 화면 복구, 분석 실패 처리, 경량화 구현",
    resumeLines: ["코드 분할 후 배포 직후 흰 화면 위험을 404 응답과 1회 새로고침으로 막고, 실패한 감정 분석이 성공처럼 보이던 화면을 오류·재시도 흐름으로 수정"],
    goal: {
      target: { ko: "Lighthouse 성능 'Good'(90점 이상) 구간 진입", en: "Reach Lighthouse performance 'Good' (90+)" },
      outcome: { ko: "서재 85 → 94점(LCP 3.9 → 2.7초), 마이페이지 88 → 97점", en: "Library 85 → 94 (LCP 3.9s → 2.7s), My page 88 → 97" },
    },
    stats: [
      { value: "23MB → 2.3MB", label: { ko: "첫 방문 사전 캐시 · 8.79MB SVG 배너를 16KB WebP로 교체 등", en: "first-visit service worker precache · incl. 8.79MB SVG banner → 16KB WebP" } },
      { value: "대상", label: { ko: "멋쟁이사자처럼 교내 해커톤", en: "Likelion campus hackathon grand prize" } },
    ],
    stack: ["React 18", "Vite", "Tiptap", "PWA"],
    repo: "https://github.com/khy1121/bugitone",
    demo: "https://bugitone.vercel.app",
    accent: "#B49CF0",
  },
  {
    slug: "cropy",
    preview: { src: "/previews/cropy.webp", poster: "/previews/cropy-poster.webp", note: "배포 사이트 녹화 · 인터넷 없이 기기에서 진단" },
    title: "Cropy",
    kind: "농작물 병해충 AI 진단",
    period: "2026.09 – 11",
    status: "종료",
    team: "산학협력 팀 5인",
    role: { ko: "산학협력 팀 5인 · 팀장 · 오프라인 진단 프론트엔드·기획", en: "Industry-academic team of 5 · lead · offline-diagnosis frontend and planning" },
    summary: {
      ko: "통신이 끊긴 농지에서도 사진 한 장으로 농작물 병해충을 진단하는 웹앱",
      en: "A web app that diagnoses crop disease from a photo, even where the field has no signal",
    },
    problem: {
      ko: "농지는 통신이 자주 끊겨, 서버 진단에만 의존하면 현장에서 쓸 수 없었다.",
      en: "Fields often lose signal, so a server-only diagnosis could not be used on site.",
    },
    result: {
      ko: "ONNX Runtime Web·Service Worker·IndexedDB로 브라우저 안에서 진단하고 기록을 기기에 저장, 다시 연결되면 서버와 동기화. 두 병해의 신뢰도가 비슷하면 단정하지 않고 재촬영을 안내.",
      en: "Diagnoses in the browser with ONNX Runtime Web, a Service Worker and IndexedDB, stores records on the device and syncs when back online. When two diseases score close, it asks for a retake instead of committing to one.",
    },
    cases: [
      { title: "통신이 끊긴 농지에서의 진단", problem: "농지는 통신이 자주 끊겨, 서버 진단에만 의존하면 현장에서 쓸 수 없었다.", solution: "ONNX Runtime Web·Service Worker·IndexedDB로 브라우저 안에서 진단하고 기록을 저장한다. 저장이 실패하면 같은 사진으로 다시 시도할 수 있게 했다.", result: "다시 연결되면 기기 기록을 서버와 동기화한다. 이력 화면에는 필터·빈 상태·재조회를 추가했다." },
      { title: "헷갈리는 결과는 다시 찍게 안내", problem: "오분류 44건 중 26건(59%)이 무 검은무늬병 ↔ 무 노균병 한 쌍에 몰려, 접전인 결과를 하나만 보여 주면 잘못된 농약을 고를 수 있었다.", solution: "두 후보의 신뢰도가 비슷하면 하나로 단정하지 않고, 구분에 필요한 부위를 다시 찍게 안내해 두 결과를 합쳐 확정하는 화면 흐름을 설계했다.", result: "사용자는 틀릴 수 있는 답 대신 '다시 찍기'라는 다음 행동을 받는다. 이 쌍만 구분하는 분류기 실험은 나은 점이 없어 채택하지 않았다." },
      { title: "동급생 팀원에게 일 나누기", problem: "동급생에게 지시가 부담스러워 각자 할 일을 정해 오라 했더니 '뭘 할지 모르겠다'는 답이 돌아왔다.", solution: "자율은 배려가 아니라 팀장 일을 미룬 것이라고 판단하고, 주차별 스프린트와 GitHub 이슈로 작업을 나눴다. 모델이 없을 때는 Mock 모드로 돌게 했다.", result: "첫날 문서 21종과 기본 코드를 올려 바로 개발을 시작했고, 팀 저장소에 PR 73건을 병합했다(팀 전체 132건). PR마다 GitHub Actions로 테스트·빌드를 검사한다." },
    ],
    resumeLines: ["통신이 끊긴 농지에서도 브라우저에서 진단·저장(ONNX Runtime Web·Service Worker·IndexedDB)하고 연결되면 동기화, 헷갈리는 병해 한 쌍은 재촬영을 안내해 합산 판정"],
    goal: {
      target: { ko: "병해 분류 모델 test 정확도 85% 이상", en: "Disease classifier test accuracy of 85% or higher" },
      outcome: { ko: "학습·평가 데이터 중복을 걷어 낸 작업자 분리 test 11,434장에서 정확도 98.7%, Macro F1 0.917", en: "98.7% accuracy and macro F1 0.917 on a worker-split test set of 11,434 images, after removing train/test duplicates" },
    },
    stats: [
      { value: "오프라인", label: { ko: "서버 없이 기기에서 진단·저장", en: "diagnosis and storage on the device, no server" } },
      { value: "10", label: { ko: "분류 클래스", en: "classification classes" } },
    ],
    stack: ["Next.js 15", "ONNX Runtime Web", "PWA", "FastAPI"],
    repo: "https://github.com/hs-cropy/Cropy",
    demo: "https://43.202.14.204.sslip.io/",
    accent: "#9CD36A",
  },
  {
    slug: "boardingpass",
    preview: { src: "/previews/boardingpass.webp", poster: "/previews/boardingpass-poster.webp", note: "백엔드 종료 후 목 데이터 모드로 녹화" },
    thumb: "/shots/thumbs/boardingpass.webp",
    title: "MCM Boarding Pass",
    kind: "패션 브랜드 매장 체험 웹",
    shot: "/shots/boardingpass.webp",
    period: "2026.07 – 08",
    status: "종료",
    team: "해커톤 팀 6인",
    role: { ko: "해커톤 팀 6인 · FE 2인 중 인증·가입, 쇼핑(상품·위시·쇼핑백), AI 피팅, three.js 3D 여권 담당 · 탑승권 흐름은 팀원 담당", en: "Hackathon team of 6 · one of 2 FE · owned auth and sign-up, shopping (products, wishlist, bag), AI try-on and the three.js 3D passport · boarding-pass flow by a teammate" },
    summary: {
      ko: "매장 방문을 비행에 비유한 모바일 웹. 회원가입(여권) → 설문 → AI 추천 동선 → 3D 여권 스탬프",
      en: "Mobile web that frames a store visit as a flight: passport sign-up, survey, AI route, 3D passport stamp",
    },
    problem: {
      ko: "카카오 가입 중 이탈한 사용자가 돌아오면 보호 화면이 빈 데이터로 깨졌다.",
      en: "Users who dropped mid-signup came back to broken, empty protected screens.",
    },
    result: {
      ko: "ProtectedRoute로 미인증·프로필 미완성·가입 완료를 구분하고 세션 복원 테스트를 작성. 실서버 API 31개 중 30개를 연동.",
      en: "Separated signed-out, incomplete-profile and completed states in ProtectedRoute, with session recovery tests. Integrated 30 of 31 live APIs.",
    },
    cases: [
      { title: "가입 중 이탈한 사용자의 재진입", problem: "카카오 인증 후 추가 정보를 넣지 않고 나간 사용자가 돌아오면 보호 화면이 빈 데이터로 깨졌다. 가드가 토큰 유무만 봤기 때문이다.", solution: "사용자 상태를 비로그인 · 토큰만 있음 · 프로필 완성 셋으로 나누고, StrictMode에서 인가 코드가 두 번 소비되던 문제는 1회 소비 가드로 막았다.", result: "프로필이 미완성이면 가입 2단계로 돌려보내고, 세션 복원 테스트를 작성했다. 아래 재현에서 가드를 끄면 화면이 깨진다." },
      { title: "카카오톡에서 하단 버튼이 가려짐", problem: "링크가 주로 카톡으로 공유되는데, 인앱 브라우저에서 하단 버튼을 누를 수 없었다.", solution: "iOS에서 lvh·dvh 계산이 틀린다는 WebKit 버그 리포트를 확인하고, CSS 단위 대신 실제로 보이는 높이를 재서 쓰게 했다.", result: "짧은 화면은 여백과 그림을 비율대로 줄여 393×655 재현 환경에서 넘침 0을 확인했다." },
      { title: "실서버 API 31개 연동과 검증", problem: "목 데이터로 만든 18개 화면을 마감 전에 실제 API에 붙여야 했다.", solution: "응답·에러·401 처리를 공통 apiFetch로 모으고, AbortController로 이전 요청을 취소했다. 막힌 4건은 원인을 좁혀 백엔드에 문서로 넘겼다.", result: "31개 중 30개를 연동했고, 제출 전 팀 CI에서 테스트와 빌드 통과를 확인했다." },
    ],
    resumeRole: "FE 2인 중 로그인·가입, 상품·위시·쇼핑백, AI 피팅, 3D 여권, API 클라이언트 구현 (탑승권 흐름은 팀원)",
    resumeLines: ["라이브 Swagger 31개 오퍼레이션을 전수 대조해 30개 연동, 비로그인·토큰만 있음·프로필 완성 3상태 가드로 가입 중 이탈 사용자의 화면 깨짐 해결, three.js 3D 여권에 WebGL 미지원 폴백과 지연 로딩 적용"],
    goal: {
      target: { ko: "해커톤 제출 1주 전 개발 마감까지 실서버 연동", en: "Integrate the live server by the internal deadline one week before submission" },
      outcome: { ko: "약 5일 앞당겨 API 31개 중 30개 연동(1개는 화면 없음), 남은 기간 실서버 테스트로 가입 이탈·409 가입 루프·여권 오표시 수정", en: "About 5 days early: 30 of 31 APIs (1 had no screen); the extra time went to live-server testing that fixed sign-up drop-off, a 409 sign-up loop and a wrong passport view" },
    },
    stats: [
      { value: "30/31", label: { ko: "실서버 API 연동", en: "live APIs integrated" } },
      { value: "3", label: { ko: "인증 상태 구분", en: "authentication states" } },
    ],
    stack: ["React 19", "React Router 7", "three.js", "Vitest"],
    repo: "https://github.com/Hsu-Likelion-14th-Hackathon/FE",
    demo: "https://boardingpass-seven.vercel.app",
    accent: "#F28C6B",
  },
  {
    slug: "timebank",
    preview: { src: "/previews/timebank.png", poster: "/previews/timebank.png", note: "Figma 시안 · 홈 화면 (개발 중)" },
    title: "할 일 이자",
    kind: "미루면 이자가 붙는 할 일 앱",
    period: "2026.11 –",
    status: "진행 중",
    team: "개인",
    role: { ko: "개인 · 기획·디자인·개발", en: "Solo · planning, design and development" },
    summary: {
      ko: "기한을 넘기면 하루 10% 복리 이자가 붙어, 미룬 비용을 '빚'이라는 숫자로 보여 주는 할 일 앱",
      en: "A to-do app where overdue tasks accrue 10% daily compound interest, showing the cost of procrastination as debt",
    },
    problem: {
      ko: "투두 앱의 '기한 지남' 표시는 익숙해지면 무시하게 되고, 미룬 기간이 비용으로 쌓이는 것은 보이지 않는다.",
      en: "Overdue badges in to-do apps get ignored, and the growing cost of putting things off stays invisible.",
    },
    result: {
      ko: "할 일마다 원금(중요도 × 1,000냥)을 걸고 기한을 넘기면 하루 10% 복리로 불린다(상한 10배). 기기 우선 저장과 수정 시각 기준 동기화로 오프라인 입력을 보존하고, 친구 그룹 인증·주간 순위·상점을 붙였다.",
      en: "Each task stakes a principal that compounds 10% a day once overdue (capped at 10×). Local-first saves with last-write-wins sync keep offline input, plus friend groups, weekly standings and a shop.",
    },
    cases: [
      { title: "저장이 실패해도 입력을 잃지 않기", problem: "등록하는 순간 네트워크가 끊기면 입력이 사라지고, 두 기기에서 같은 할 일을 고치면 어느 쪽이 맞는지 알 수 없었다.", solution: "기기에 먼저 저장한 뒤 서버와 동기화하고, 같은 행은 수정 시각이 늦은 쪽을 따르게 했다. 삭제도 시각을 남기는 방식으로 바꿔 다른 기기가 삭제 사실을 받아 가게 했다.", result: "서버 요청을 막은 채 할 일을 등록해도 기기에 남고, 연결되자 8초 뒤 서버에 올라가는 것을 확인했다. 휴대폰 비행기 모드 확인은 남아 있다." },
      { title: "친구와 엮여도 남의 기록은 보이지 않게", problem: "친구 그룹·순위·인증 사진처럼 다른 사람과 엮이는 기능이 늘면서, 정책 하나만 빠져도 남의 기록이 보일 수 있었다.", solution: "테이블마다 RLS 정책을 두고, 임시 사용자 2명으로 B가 A의 할 일·상환·구매·그룹 등 9개 테이블을 조회·수정·삭제하고 A 이름으로 추가해 보는 점검을 했다.", result: "조회·수정·삭제는 모두 0건, 대신 추가는 거부되는 것을 확인하고 되돌렸다. 웹 번들에 비밀 키가 없고 공개 키만 있는 것도 확인했다." },
      { title: "시간대가 달라도 같은 빚", problem: "하루 단위 복리라 날짜 경계가 어긋나면 기기마다 빚이 다르게 보일 수 있었다.", solution: "이자 계산을 화면과 분리된 순수 함수로 두고, 0일·1일·상한에 닿는 25일째와 그 뒤를 단위 테스트로 고정했다.", result: "한국 시간(로컬)과 UTC(CI) 양쪽에서 같은 결과로 통과한다." },
    ],
    resumeLines: ["미루면 하루 10% 복리가 붙는 할 일 앱을 요구사항 68개·추적표부터 설계하고, 기기 우선 저장과 수정 시각 기준 동기화로 오프라인 입력을 보존 (진행 중)"],
    stats: [
      { value: "68", label: { ko: "요구사항 · 추적표로 관리", en: "requirements · tracked in a matrix" } },
      { value: "9", label: { ko: "RLS 교차 점검 테이블 · 남의 기록 조회 0건", en: "tables cross-checked for RLS · 0 foreign rows readable" } },
    ],
    stack: ["Expo", "React Native", "TypeScript", "Supabase"],
    repo: "https://github.com/khy1121/Timebank",
    accent: "#F2A33A",
  },
];

export const copy = {
  ko: {
    nav: { work: "프로젝트", about: "소개", contact: "연락" },
    hero: {
      role: "Frontend Engineer",
      line1: "내가 먼저 쓰는 제품을 만들고,",
      line2: "왜 그렇게 만들었는지 설명할 수 있는 코드를 짭니다.",
      cta1: "프로젝트 보기",
      cta2: "이력서 PDF",
      hint: "스크롤",
    },
    work: {
      title: "만든 것",
      lead: "숫자로 남은 결과부터. 문제와 과정은 카드에서 펼쳐 볼 수 있습니다.",
      gallery: "미리보기를 누르면 해당 프로젝트로 이동합니다.",
      problem: "문제",
      result: "결과",
      repo: "코드",
      demo: "배포",
      more: "문제와 해결 과정",
      tryIt: "직접 눌러 볼 수 있는 재현",
    },
    about: {
      title: "일하는 방식",
      p1: "시험공부가 막혀서 퀴즈 앱을 만들었고, 매일 쓰면서 80문항에서 390문항까지 키웠습니다. 그 학기 평점이 3.5에서 4.5로 올랐습니다. 내가 먼저 쓰는 제품이 가장 빠른 피드백이라는 걸 그때 배웠습니다.",
      p2: "기능을 더하는 것보다 안 만드는 결정을 더 오래 고민합니다. 해커톤에서 계획했던 라이브러리 4종을 끝까지 넣지 않았고, 팀 프로젝트에서는 무거운 백엔드 1,590줄을 지웠습니다. 이유는 항상 문서로 남깁니다.",
      p3: "코딩 에이전트를 매일 씁니다. 초안은 도구가, 판단은 제가, 게이트는 CI가 맡습니다. 왜 이렇게 짰는지 설명할 수 없는 코드는 커밋하지 않습니다.",
      stackTitle: "다루는 것",
      edu: "한성대학교 컴퓨터공학부 웹공학트랙 · 2027.02 졸업예정 · 학점 3.95 / 4.5",
    },
    contact: {
      title: "같이 만들 것이 있다면",
      email: "rlagjsdud3@gmail.com",
      copy: "이메일 복사",
      copied: "복사됨",
      github: "GitHub",
      resume: "이력서",
      built: "이 사이트는 Next.js와 Tailwind CSS로 만들었습니다.",
    },
  },
  en: {
    nav: { work: "Work", about: "About", contact: "Contact" },
    hero: {
      role: "Frontend Engineer",
      line1: "I build products I use first,",
      line2: "and write code I can explain.",
      cta1: "See the work",
      cta2: "Résumé PDF",
      hint: "Scroll",
    },
    work: {
      title: "Work",
      lead: "How I found the problem, what I chose, and what the numbers say.",
      gallery: "Tap a preview to jump to that project.",
      problem: "Problem",
      result: "Result",
      repo: "Code",
      demo: "Live",
      more: "Problem and approach",
      tryIt: "An interactive reproduction",
    },
    about: {
      title: "How I work",
      p1: "Stuck studying for exams, I built a quiz app and grew it from 80 to 390 questions by using it every day. My GPA went from 3.5 to 4.5 that semester. That is where I learned a product you use yourself is the fastest feedback loop.",
      p2: "I spend longer deciding what not to build. I kept four planned libraries out of a hackathon app and deleted 1,590 lines of backend from a team project. The reasons always end up in a doc.",
      p3: "I use coding agents daily. The tool drafts, I decide, CI gates. Code I cannot explain does not get committed.",
      stackTitle: "Tools",
      edu: "Hansung University, Computer Engineering (Web track) · graduating Feb 2027 · GPA 3.95/4.5",
    },
    contact: {
      title: "If there is something to build together",
      email: "rlagjsdud3@gmail.com",
      copy: "Copy email",
      copied: "Copied",
      github: "GitHub",
      resume: "Résumé",
      built: "Built with Next.js and Tailwind CSS.",
    },
  },
} as const;

/* 기본 페이지(/)의 이력서형 구성에 쓰는 데이터. 이력서(이력서_catsbi형식.md)와 같은 내용을 유지한다. */
export const resume = {
  name: "김헌영",
  title: "Frontend Developer",
  tagline: "요청이 실패하거나 연결이 끊겨도 사용 흐름이 이어지도록, 화면 상태와 복구 경로부터 설계합니다.",
  email: "rlagjsdud3@gmail.com",
  github: "https://github.com/khy1121",
  about: [
    "실제로 쓰이는 서비스를 끝까지 운영하는 신입 프론트엔드 개발자입니다. 직접 만든 상담 예약 사이트는 교수 3명·학생 22명이 사용했고, 연구실 변경 같은 운영 요청은 당일 반영했습니다. 일정 조율 웹앱 Overlap은 '2주 안에 가입 10명' 목표로 출시해 2주 만에 16명이 가입했고, \"스크롤과 칠하기가 겹쳐 불편하다\"는 의견을 받은 당일 '길게 눌러 칠하기'로 바꿨습니다.",
    "기능을 만들 때 \"이게 실패하면 사용자는 다음에 무엇을 할 수 있나\"를 먼저 정합니다. 동시 예약 경합, 채팅 전송 실패, 오프라인 진단, 배포 직후 흰 화면처럼 사용자가 막히는 지점을 찾아 복구 경로를 설계해 왔습니다.",
    "팀에서는 PR 단위로 협업합니다. PR마다 변경 범위, 테스트·빌드 결과, 검증하지 못한 항목을 남깁니다. 코딩 에이전트로 초안을 만들되, 테스트와 린트를 통과한 코드만 직접 읽고 반영합니다.",
  ],
  experience: [
    {
      org: "Cropy 산학협력 프로젝트",
      title: "팀장 (팀 5인) · 오프라인 진단 프론트엔드·기획",
      period: "2026.09 – 2026.11",
      bullets: [
        "팀 운영: 주차별 스프린트·GitHub 이슈로 5인 작업 분담, 첫날 문서 21종과 기본 코드를 올려 바로 개발 착수",
        "개발: 통신이 끊겨도 브라우저에서 진단·저장하는 오프라인 진단 프론트엔드 구현",
        "팀 5인. 첫날 문서 21종과 기본 코드를 올리고, 주차별 스프린트와 GitHub 이슈로 작업을 나눠 팀이 바로 개발을 시작하게 함",
      ],
    },
    {
      org: "멋쟁이사자처럼 14기",
      title: "프론트엔드 트랙",
      period: "2026.03 – 2026.12",
      bullets: [
        "React 교육 과정 수료 · 교내 해커톤 대상(NADOK), 연합 해커톤 MCM Boarding Pass FE 2인 중 총괄, 4호선톤 붕붕어스 FE 2인 중 1명",
      ],
    },
    {
      org: "창업동아리 · 바더",
      title: "기획 담당 · AI 전화 일기 서비스",
      period: "2026.08 – 진행 중",
      bullets: [
        "AI가 먼저 전화를 걸어 5분간 대화하고 1인칭 일기를 써 주는 서비스 '바더' 기획 (기획서 v1.6)",
        "기능 명세서(화면별 기능 ID·P0~P2 우선순위)·화면 설계서(IA·플로우·엣지 케이스)·디자인 스펙을 작성하고, Figma 와이어프레임 25화면을 정리",
        "통화 응답률 60%+, D7 리텐션 50% 등 핵심 지표와 동아리원 15~20명 대상 2주 알파 테스트 계획 수립",
      ],
    },
  ],
  education: [
    {
      school: "한성대학교",
      degree: "컴퓨터공학부 웹공학트랙 · 졸업예정",
      period: "2021.03 – 2027.02",
      achievements: ["학점 3.95 / 4.5", "단과대 최우수 장학금 (3학년 2학기)"],
    },
  ],
  certificates: [
    { when: "2026.09", name: "정보처리기사 필기 합격 (실기 결과 2026.12 발표 예정)" },
    { when: "2026.09", name: "SQLD" },
    { when: "2026.05", name: "멋쟁이사자처럼 교내 해커톤 대상" },
  ],
};

export const sections = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const stack = [
  "TypeScript",
  "React 19",
  "Next.js 16",
  "Tailwind CSS 4",
  "Framer Motion",
  "three.js / R3F",
  "Vitest",
  "Supabase",
  "Upstash Redis",
  "Vercel",
  "GitHub Actions",
  "Claude Code",
];
