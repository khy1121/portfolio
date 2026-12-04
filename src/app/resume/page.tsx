import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { resume } from "@/lib/content";
import { PrintButton } from "./PrintButton";

/* 이력서 페이지. 제출용 2쪽 이력서(v6)와 같은 내용·레이아웃이며, A4로 인쇄해 /이력서_김헌영.pdf를 만든다.
   프로젝트마다 목표·성과 줄을 둔다(기준: 이력서/목표성과_기준문안_2026-12-04.md).
   공개 페이지라 전화번호는 "요청 시 제공"으로 두고, PDF를 만들 때만 #phone에 채운다. */

export const metadata: Metadata = {
  title: "김헌영 이력서 — Frontend Developer",
  description: resume.tagline,
};

const SITE = "https://portfoliokhy.vercel.app";
const C = { ink: "#1f2328", sub: "#5b636c", line: "#e5e7ea", soft: "#f6f7f8", accent: "#c26a12", tint: "#fbf3e6" };

const SKILLS: { group: string; items: string }[] = [
  { group: "Language", items: "JavaScript · TypeScript" },
  { group: "Frontend", items: "React · Next.js (App Router) · React Router · HTML5 · CSS3 · Tailwind CSS" },
  { group: "Data & API", items: "Supabase (Auth·RLS·Realtime) · Upstash Redis · REST API" },
  { group: "Testing", items: "Vitest · React Testing Library · Storybook · Chromatic" },
  { group: "Web Platform", items: "PWA · Service Worker · IndexedDB · ONNX Runtime Web" },
  { group: "DevOps & Collab", items: "Git · GitHub Actions · Vercel · Figma · Claude Code" },
];

type V5Project = {
  slug: string;
  title: string;
  team: string;
  period: string;
  stack: string;
  demo?: string;
  repo?: string;
  summary: string;
  role: string;
  goal: string;
  outcome: string;
  lines: ReactNode[];
  caseTitle: string;
  problem: string;
  solution: string;
  result: string;
};

const PROJECTS: V5Project[] = [
  {
    slug: "omfres",
    title: "상담 예약",
    team: "개인 · 운영 중",
    period: "2026.09 –",
    stack: "Next.js 16 · TypeScript · Upstash Redis",
    demo: "https://onlyonereservation.vercel.app",
    repo: "https://github.com/khy1121/omfres",
    summary: "교수별 상담 규칙으로 예약 가능한 시간을 만들고, 관리자 화면에서 일정을 관리하는 예약 서비스",
    role: "1인 개발 · 요구 정리, Next.js·Redis 구현, 배포, 운영 요청 반영까지 전부 직접",
    goal: "교수님이 실제로 이 사이트로 예약을 받고, 대상 학생 절반 이상이 사용",
    outcome: "교수 3명 실사용, 대상 학생 22명 전원 사용 (참여율 100%, 목표의 2배)",
    lines: [
      "상담 요일·단위·제외 날짜로 슬롯을 만드는 로직을 분리해, 상담자를 추가하면 바로 예약 가능",
    ],
    caseTitle: "같은 시간대 중복 예약",
    problem: "여러 학생이 같은 시간을 동시에 누르면, 빈자리 확인과 저장 사이에 다른 요청이 끼어 한 자리에 두 명이 예약될 수 있었다.",
    solution:
      "DB UNIQUE 제약·트랜잭션과 Redis SET NX를 비교했다. 예약이 '교수·날짜·시간' 한 칸 단위라 칸 하나를 키 하나로 두고 SET NX로 원자적으로 선점했다.",
    result: "먼저 온 요청만 성공하고 늦은 요청은 409로 거절한다. NX를 끄면 중복이 뚫리는 것을 재현해 확인했다.",
  },
  {
    slug: "nadok",
    title: "NADOK",
    team: "팀 · 프론트엔드",
    period: "2026.05 – 08",
    stack: "React 18 · Vite · PWA · Vercel Functions",
    demo: "https://bugitone.vercel.app",
    repo: "https://github.com/khy1121/bugitone",
    summary: "독서 기록과 감정 분석 서비스의 프론트엔드 · 멋쟁이사자처럼 교내 해커톤 대상",
    role: "프론트엔드 · 첫 방문 경량화, 청크 로딩 실패 복구, HTTPS 프록시, 분석 실패 처리 구현",
    goal: "Lighthouse 성능 'Good'(90점 이상) 구간 진입",
    outcome: "서재 85 → 94점(LCP 3.9 → 2.7초), 마이페이지 88 → 97점",
    lines: [
    ],
    caseTitle: "첫 방문 사전 캐시 23MB",
    problem: "첫 방문에 서비스워커가 미리 받는 파일이 23MB, 첫 로딩 JS가 796KB여서 이미지가 늦게 떴다.",
    solution:
      "피그마에서 내보낸 SVG가 2~3천 px PNG를 품고 있어, 표시 크기 3배 WebP로 바꾸고 픽셀 비교로 검증했다. 안 쓰는 이미지 13MB 삭제, 폰트 서브셋, 화면별 React.lazy를 함께 적용했다.",
    result: "사전 캐시 23MB → 2.3MB(90% 감소), 메인 JS 796KB → 245KB. 최적화 PR 직전·직후 커밋을 다시 빌드해 재확인했다.",
  },
  {
    slug: "overlap",
    title: "Overlap",
    team: "개인 · 운영 중",
    period: "2026.11 –",
    stack: "React 18 · Vite · Supabase · PWA",
    demo: "https://overlap-liard.vercel.app",
    repo: "https://github.com/khy1121/overlap",
    summary: "각자 되는 시간을 칠하면 모두가 겹치는 시간을 찾아 제안하는 일정 조율 웹앱",
    role: "1인 개발 · 기획, React·Supabase 구현, 배포, 운영까지 전부 직접",
    goal: "출시 2주 안에 가입 10명, 실제 약속 확정 2회",
    outcome: "2주째 가입 16명(목표의 1.6배), 5명 이상 회의 3건 확정",
    lines: [
      "“스크롤과 칠하기가 겹쳐 불편하다”는 의견을 받은 당일 ‘길게 눌러 칠하기’로 입력 방식 변경",
    ],
    caseTitle: "여러 명이 동시에 칠하는 시간표",
    problem: "각자 시간표를 칠하는 동안 다른 사람 입력이 보이지 않으면 결국 메신저로 다시 확인해야 했다.",
    solution: "Supabase Realtime으로 입력을 바로 동기화하고, RLS 정책으로 자기 일정만 고칠 수 있게 했다.",
    result: "전원 가능 시간과 추천 시간을 연속 구간으로 보여 주고, 입력자가 절반 미만이면 확정 대신 초대부터 권한다.",
  },
  {
    slug: "bbung",
    title: "붕붕어스",
    team: "해커톤 · 프론트엔드 2인",
    period: "2026.10 – 11",
    stack: "React 19 · TypeScript · Vite · Storybook · Chromatic",
    demo: "https://2026-line4thon-team6-fe.vercel.app/",
    repo: "https://github.com/2026-line4thon-team6/2026-line4thon-team6-FE",
    summary: "연인과 함께한 드라이브를 기록하고, 기록 지도로 다시 떠날 곳을 찾는 모바일 웹앱",
    role: "FE 2인 중 인증, 홈, 기록 지도, 드라이브 카드, 커플 연결, 온보딩 구현 (주행·경로는 팀원)",
    goal: "로그인 화면 LCP를 Core Web Vitals '나쁨'(4초 초과) 구간에서 벗어나게",
    outcome: "LCP 5.07 → 3.86초, Lighthouse 77 → 84점 (모바일 10회 중앙값)",
    lines: [
    ],
    caseTitle: "앱을 열자마자 401이 나던 첫 요청",
    problem: "로그인한 사용자가 앱을 다시 열면 홈·진행 중 드라이브 조회가 토큰 없이 나가 401을 받았다.",
    solution:
      "상위 App의 세션 복구 effect가 끝나기 전에 하위 화면이 먼저 API를 요청한 것이 원인이었다. 초기화 단계에서 저장된 토큰을 API 클라이언트에 바로 싣도록 바꿨다.",
    result: "첫 요청부터 토큰이 실려 나가고, 같은 상황을 재현하는 토큰 갱신 테스트를 추가했다.",
  },
];

const OTHERS: { slug: string; title: string; period: string; role: string; line: string }[] = [
  {
    slug: "boardingpass",
    title: "MCM Boarding Pass",
    period: "2026.07 – 08",
    role: "FE 2인 중 로그인·가입, 상품·쇼핑백, AI 피팅, 3D 여권, API 클라이언트 (탑승권은 팀원)",
    line: "[목표] 제출 1주 전까지 실서버 연동 → [성과] 약 5일 앞당겨 Swagger 31개 중 30개 연동(1개는 화면 없음), 남은 기간 실서버 테스트로 가입 이탈 사용자 복귀·409 가입 루프·여권 오표시 수정",
  },
];

const EXPERIENCE: { org: string; period: string; title: string; bullets: string[] }[] = [
  {
    org: "Cropy 산학협력 프로젝트",
    period: "2026.09 – 2026.11",
    title: "팀장 (팀 5인) · 기획·팀 운영, 오프라인 진단 PWA",
    bullets: [
      "팀 운영: 주차별 스프린트·GitHub 이슈로 작업 분담, 첫날 문서·기본 코드 공유",
      "개발: 서비스워커와 브라우저 내 추론(ONNX Runtime Web)으로 통신 없이 되는 오프라인 진단 화면 구현",
      "분류 모델: 목표 test 정확도 85% → 데이터 중복을 걷어 낸 작업자 분리 test 11,434장에서 98.7%(Macro F1 0.917)",
    ],
  },
  {
    org: "멋쟁이사자처럼 14기",
    period: "2026.03 – 2026.12",
    title: "프론트엔드 트랙",
    bullets: ["React 교육 과정 수료 · 교내 해커톤 대상(NADOK), 연합 해커톤 프론트엔드(MCM Boarding Pass)"],
  },
  {
    org: "창업동아리 · 바더",
    period: "2026.08 – 진행 중",
    title: "기획 담당 · AI 전화 일기 서비스",
    bullets: ["기능 명세서, 화면 설계서, 와이어프레임 25화면 작성"],
  },
];

const EDU: { k: string; items: ReactNode[] }[] = [
  { k: "한성대학교", items: ["컴퓨터공학부 웹공학트랙", "2021.03 – 2027.02 졸업예정", <span key="g">학점 <b>3.95</b> / 4.5</span>] },
  { k: "자격증", items: ["SQLD (2026.09)", "정보처리기사 필기 합격 (2026.09)"] },
  { k: "수상 · 장학", items: ["멋쟁이사자처럼 교내 해커톤 대상 (2026.05)", "단과대 최우수 장학금 (3학년 2학기)"] },
];

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-1 mt-2.5 text-[19px] font-bold italic tracking-tight first:mt-0">{children}</h2>;
}

function Dots({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`list-disc space-y-[3px] pl-4 marker:text-[#9aa1a9] ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="pl-0.5 leading-[1.6]">
          {it}
        </li>
      ))}
    </ul>
  );
}

function Links({ demo, repo, slug }: { demo?: string; repo?: string; slug: string }) {
  return (
    <span className="space-x-2">
      {demo && (
        <a href={demo} style={{ color: C.accent }}>
          서비스
        </a>
      )}
      {repo && (
        <a href={repo} style={{ color: C.accent }}>
          GitHub
        </a>
      )}
      <a href={`${SITE}/projects/${slug}`} style={{ color: C.accent }}>
        상세
      </a>
    </span>
  );
}

function ProjectBlock({ p }: { p: V5Project }) {
  return (
    <article className="grid grid-cols-[7.4rem_1fr] gap-5 border-t py-2 first:border-t-0 first:pt-0" style={{ borderColor: C.line }}>
      <div className="text-[11.5px]">
        <p className="text-[15px] font-bold">{p.title}</p>
        <p className="mt-1 leading-[1.5]" style={{ color: C.sub }}>
          {p.team}
        </p>
        <p className="font-mono mt-1 text-[11px]" style={{ color: C.sub }}>
          {p.period}
        </p>
        <p className="mt-1.5 text-[11px]">
          <Links demo={p.demo} repo={p.repo} slug={p.slug} />
        </p>
        <p className="mt-1.5 text-[10.5px] leading-[1.5]" style={{ color: C.sub }}>
          {p.stack}
        </p>
      </div>
      <div className="min-w-0">
        <p className="border-l-[3px] pl-2.5 text-[12.5px] font-semibold leading-[1.5]" style={{ borderColor: C.ink }}>
          {p.summary}
        </p>
        {/* 직함 대신 실제로 맡은 일을 한눈에 보이게 따로 둔다 */}
        <p className="mt-1.5 grid grid-cols-[3.9rem_1fr] rounded-md px-3 py-1 leading-[1.55]" style={{ background: C.tint }}>
          <b style={{ color: C.accent }}>내 역할</b>
          <span>{p.role}</span>
        </p>
        {/* 목표 → 성과: 사전에 정한 목표(또는 외부 기준)와 실제 결과 */}
        <p className="mt-1 grid grid-cols-[3.9rem_1fr] rounded-md border px-3 py-1 leading-[1.55]" style={{ borderColor: C.tint }}>
          <b style={{ color: C.accent }}>목표·성과</b>
          <span>
            {p.goal} <b style={{ color: C.accent }}>→</b> <b>{p.outcome}</b>
          </span>
        </p>
        {p.lines.length > 0 && <Dots className="mt-1.5" items={p.lines} />}
        {/* 프로젝트는 쪽 경계에서 나뉠 수 있지만, 문제 해결 상자는 제목과 함께 한 쪽에 둔다 */}
        <div className="break-inside-avoid">
        <p className="mt-1.5 text-[12px] font-bold">문제 해결 — {p.caseTitle}</p>
        <div className="mt-1 space-y-0.5 rounded-md px-3 py-1.5 text-[11.5px]" style={{ background: C.soft }}>
          {(
            [
              ["문제", p.problem],
              ["해결", p.solution],
              ["결과", p.result],
            ] as const
          ).map(([k, v]) => (
            <p key={k} className="grid grid-cols-[2.6rem_1fr] leading-[1.6]">
              <b style={{ color: k === "결과" ? C.accent : C.ink }}>[{k}]</b>
              <span>{v}</span>
            </p>
          ))}
        </div>
        </div>
      </div>
    </article>
  );
}

export default function ResumePage() {
  return (
    <div className="resume-root min-h-screen w-full bg-[#e9ecee] py-10 print:bg-white print:py-0" style={{ color: C.ink }}>
      <div className="mx-auto mb-4 flex max-w-[210mm] items-center justify-between px-4 print:hidden">
        <Link href="/" className="font-mono text-xs" style={{ color: C.sub }}>
          ← 포트폴리오로
        </Link>
        <PrintButton />
      </div>

      <main
        className="mx-auto max-w-[210mm] bg-white px-[14mm] py-[13mm] text-[12px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] print:max-w-none print:px-0 print:py-0 print:shadow-none"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <header className="flex items-start gap-4 border-b pb-2" style={{ borderColor: C.line }}>
          {/* 사진은 본문 줄바꿈에 영향을 주지 않도록 헤더 오른쪽에 둔다 (PDF를 만들 때만 채움) */}
          <div className="min-w-0 flex-1">
          <h1 className="text-[28px] font-extrabold tracking-tight">{resume.name} 이력서</h1>
          <p className="mt-1 text-[15px] font-semibold">Frontend Developer</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-0.5 text-[11.5px]">
            <li>
              <b>[ Email ]</b> {resume.email}
            </li>
            <li>
              <b>[ Phone ]</b> <span id="phone">요청 시 제공</span>
            </li>
            <li>
              <b>[ Github ]</b>{" "}
              <a href={resume.github} style={{ color: C.accent }}>
                github.com/khy1121
              </a>
            </li>
            <li>
              <b>[ Portfolio ]</b>{" "}
              <a href={SITE} style={{ color: C.accent }}>
                portfoliokhy.vercel.app
              </a>
            </li>
          </ul>
          </div>
          <div id="photo-slot" className="h-[30mm] w-[23mm] shrink-0 overflow-hidden rounded-[3px] border" style={{ borderColor: C.line }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- 인쇄·PDF에서 그대로 나오도록 일반 img를 쓴다 */}
            <img src="/resume-photo.jpg" alt="김헌영 증명사진" width={236} height={303} className="h-full w-full object-cover" />
          </div>
        </header>

        <div className="mt-3">
          <H2>About Me.</H2>
          <div className="flex items-start gap-4">
            <div className="min-w-0 flex-1 space-y-1 leading-[1.65]">
              <p>
                <b>서비스의 실패 상황까지 설계하는 프론트엔드 개발자</b> 김헌영입니다. 교수 3명·학생 22명이 쓴 상담 예약 서비스와, 출시 2주 만에 16명이 가입한 일정 조율 앱
                Overlap을 직접 만들고 운영하며 사용자가 막히는 지점을 고쳐 왔습니다.
              </p>
              <p>동시 예약 충돌, 배포 후 청크 로딩 실패, 앱 재실행 시 인증 초기화처럼 정상 흐름 밖의 상황을 먼저 정하고 복구 경로를 설계합니다.</p>
              <p>기술을 고른 이유와 테스트 결과를 PR과 문서로 남겨, 다른 사람이 이어받기 쉬운 코드를 만드는 데 관심이 있습니다.</p>
            </div>
          </div>

          <H2>Tool &amp; Skill.</H2>
          {/* 6개 분류를 2열로 두어 세로 공간을 줄인다 */}
          <dl className="grid grid-cols-2 gap-x-5 gap-y-[3px] text-[11.5px]">
            {SKILLS.map((g, i) => (
              <div key={g.group} className="grid grid-cols-[6.6rem_1fr] gap-x-2">
                <dt className="self-start rounded px-2 py-[1px] font-bold" style={{ background: i < 2 ? C.tint : C.soft }}>
                  {g.group}
                </dt>
                <dd className="leading-[1.6]">{g.items}</dd>
              </div>
            ))}
          </dl>

          <H2>Project.</H2>
          {PROJECTS.map((p) => (
            <ProjectBlock key={p.slug} p={p} />
          ))}
          <div className="mt-1 border-t pt-2.5 text-[11.5px] break-inside-avoid" style={{ borderColor: C.line }}>
            <p className="mb-1.5 font-bold">그 밖의 프로젝트</p>
            {OTHERS.map((o) => (
              <div key={o.slug} className="grid grid-cols-[7.4rem_1fr] gap-5">
                <span>
                  <b className="block">{o.title}</b>
                  <span className="font-mono block text-[10.5px]" style={{ color: C.sub }}>
                    {o.period}
                  </span>
                </span>
                <span className="leading-[1.6]">
                  <span className="block">
                    <b style={{ color: C.accent }}>내 역할</b> {o.role}
                  </span>
                  {o.line}{" "}
                  <a href={`${SITE}/projects/${o.slug}`} style={{ color: C.accent }}>
                    상세
                  </a>
                </span>
              </div>
            ))}
          </div>

          <div className="break-inside-avoid">
            <H2>Experience.</H2>
            <div className="space-y-2 text-[11.5px]">
              {EXPERIENCE.map((e) => (
                <div key={e.org} className="grid grid-cols-[7.4rem_1fr] gap-5">
                  <div>
                    <p className="text-[12.5px] font-bold">{e.org}</p>
                    <p className="font-mono mt-0.5 text-[10.5px]" style={{ color: C.sub }}>
                      {e.period}
                    </p>
                  </div>
                  <div>
                    <p className="font-semibold">{e.title}</p>
                    <Dots className="mt-0.5" items={e.bullets} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="break-inside-avoid">
            <H2>Education &amp; Certificate.</H2>
            <dl className="space-y-1 text-[11.5px]">
              {EDU.map((r) => (
                <div key={r.k} className="grid grid-cols-[7.4rem_1fr] gap-5">
                  <dt className="text-[12.5px] font-bold">{r.k}</dt>
                  <dd className="leading-[1.6]">
                    {r.items.map((it, i) => (
                      <span key={i}>
                        {i > 0 && <span style={{ color: C.sub }}> · </span>}
                        {it}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}
