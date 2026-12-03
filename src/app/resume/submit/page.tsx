import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projects, resume, type Project } from "@/lib/content";
import { PrintButton } from "../PrintButton";

/* 제출용 2쪽 이력서. 구성은 About Me → Tool & Skill → Experience → Project 순서이고(2쪽은 프로젝트만),
   프로젝트마다 한 줄 소개 → 주요 경험 → 문제 상황 및 해결 과정 1가지 → 사용 기술을 적는다.
   전화번호는 공개 사이트에 올리지 않는다. PDF를 만들 때만 #phone 자리에 채워 넣는다. */

export const metadata: Metadata = {
  title: "김헌영 이력서 (제출용)",
  robots: { index: false, follow: false },
};

const SITE = "https://portfoliokhy.vercel.app";
const C = { ink: "#1f2328", sub: "#636c76", line: "#e5e7ea", soft: "#f6f7f8", accent: "#c26a12", tint: "#fbf3e6" };

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["TypeScript", "React", "Next.js (App Router)", "React Router", "Tailwind CSS", "Vitest · Testing Library", "Storybook"] },
  { group: "Data · Offline", items: ["Supabase (Auth·RLS·Realtime)", "Upstash Redis", "PWA · Service Worker", "IndexedDB · ONNX Runtime Web"] },
  { group: "Tools", items: ["Git / GitHub", "GitHub Actions", "Vercel", "Figma", "Claude Code"] },
];

// 학력·자격·수상은 학력 줄에 섞지 않고 따로 둔다. 찾는 사람이 바로 보이게
const EDU: { k: string; items: ReactNode[] }[] = [
  { k: "한성대학교", items: ["컴퓨터공학부 웹공학트랙", "2021.03 – 2027.02 졸업예정", <span key="g">전공 평점 <b>3.94</b> / 4.5</span>] },
  { k: "자격증", items: ["SQLD (2026.09)", "정보처리기사 (2026.12 취득 예정)"] },
  { k: "수상 · 장학", items: ["멋쟁이사자처럼 교내 해커톤 대상 (2026.05)", "단과대 최우수 장학금 (3학년 2학기)"] },
];

function H2({ children }: { children: ReactNode }) {
  return <h2 className="mb-2 mt-3 text-[18px] font-bold italic tracking-tight first:mt-0">{children}</h2>;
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

function Label({ children }: { children: ReactNode }) {
  return <p className="mt-2.5 text-[11.5px] font-bold">{children}</p>;
}

function ProjectBlock({ p }: { p: Project }) {
  const c = p.cases[p.resumeCase ?? 0];
  return (
    <article className="grid grid-cols-[9.5rem_1fr] gap-5 border-t py-2 first:border-t-0 first:pt-0 break-inside-avoid" style={{ borderColor: C.line }}>
      <div className="text-[11px]">
        <p className="text-[14px] font-bold">{p.title}</p>
        <p className="mt-1 leading-[1.5]" style={{ color: C.sub }}>
          {p.team}
        </p>
        <p className="font-mono mt-1 text-[10.5px]" style={{ color: C.sub }}>
          {p.period}
        </p>
        <p className="mt-2 space-x-2 text-[10.5px]">
          {p.demo && (
            <a href={p.demo} style={{ color: C.accent }}>
              서비스
            </a>
          )}
          {p.repo && (
            <a href={p.repo} style={{ color: C.accent }}>
              GitHub
            </a>
          )}
          <a href={`${SITE}/projects/${p.slug}`} style={{ color: C.accent }}>
            상세
          </a>
        </p>
        <p className="mt-1.5 text-[10px] leading-[1.5]" style={{ color: C.sub }}>
          {p.stack.join(" · ")}
        </p>
        {p.preview && (
          // 실제 화면 한 장. 정지 프레임(poster)이라 인쇄에서도 그대로 나온다
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.preview.poster} alt={`${p.title} 화면`} className="mt-2 w-[14mm] rounded-[6px] border" style={{ borderColor: C.line }} />
        )}
      </div>
      <div className="min-w-0 text-[11px]">
        <p className="border-l-[3px] pl-2.5 text-[12px] font-semibold leading-[1.5]" style={{ borderColor: C.ink }}>
          {p.summary.ko}
        </p>
        {p.resumeRole && (
          // 직함 대신 실제로 맡은 일을 한눈에 보이게 따로 둔다
          <p className="mt-1.5 grid grid-cols-[3.7rem_1fr] rounded-md px-3 py-1 leading-[1.55]" style={{ background: C.tint }}>
            <b style={{ color: C.accent }}>내 역할</b>
            <span>{p.resumeRole}</span>
          </p>
        )}
        <Label>주요 경험</Label>
        <Dots
          className="mt-1"
          items={[
            ...p.resumeLines,
            ...(p.resumeStat === null
              ? []
              : [<b key="s">{p.resumeStat ?? p.stats.map((s) => `${s.label.ko.split(" · ")[0]} ${s.value}`).join(" · ")}</b>]),
          ]}
        />
        <Label>문제 상황 및 해결 과정 — {c.title}</Label>
        <div className="mt-1 space-y-1 rounded-md px-3 py-2" style={{ background: C.soft }}>
          {(
            [
              ["문제 상황", c.problem],
              ["해결 과정", c.solution],
              ["결과", c.result],
            ] as const
          ).map(([k, v]) => (
            // 라벨 칸을 고정해 둘째 줄부터도 본문끼리 줄이 맞게 한다
            <p key={k} className="grid grid-cols-[3.7rem_1fr] leading-[1.6]">
              <b style={{ color: k === "결과" ? C.accent : C.ink }}>[{k}]</b>
              <span>{v}</span>
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function SubmitResumePage() {
  const featured = projects.filter((p) => p.featured);
  // 시작한 지 얼마 안 된 '할 일 이자'는 운영 결과가 쌓일 때까지 제출용에서 뺀다.
  // Cropy는 Experience 맨 위에 팀장 경력으로 올렸으므로 그 밖의 프로젝트에서는 뺀다
  const others = projects.filter((p) => !p.featured && p.slug !== "timebank" && p.slug !== "cropy");
  const exp = resume.experience;

  return (
    <div className="resume-root min-h-screen w-full bg-[#e9ecee] py-10 print:bg-white print:py-0" style={{ color: C.ink }}>
      <div className="mx-auto mb-4 flex max-w-[210mm] justify-end px-4 print:hidden">
        <PrintButton />
      </div>
      <main
        className="mx-auto max-w-[210mm] bg-white px-[15mm] py-[14mm] text-[11.5px] shadow-[0_8px_30px_rgba(0,0,0,0.08)] print:max-w-none print:px-0 print:py-0 print:shadow-none"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <header className="border-b pb-3" style={{ borderColor: C.line }}>
          <h1 className="text-[28px] font-extrabold tracking-tight">{resume.name} 이력서</h1>
          <p className="mt-1.5 text-[15px] font-semibold">Frontend Developer</p>
          <ul className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-0.5 text-[11px]">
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
        </header>

        <div className="mt-4">
          <H2>About Me.</H2>
          {/* 증명사진은 공개 페이지에 두지 않는다. 제출용 PDF를 만들 때만 이 자리에 넣고 hidden을 푼다 */}
          <div className="flex items-start gap-4">
            <div id="photo-slot" className="hidden h-[31mm] w-[24mm] shrink-0 overflow-hidden rounded-[3px] border" style={{ borderColor: C.line }} />
            <div className="min-w-0 flex-1 space-y-1.5 text-[11.5px] leading-[1.65]">
            <p>
              <b>실제로 쓰이는 서비스를 끝까지 운영하는 프론트엔드 개발자</b> 김헌영입니다. 직접 만든 상담 예약 사이트는 교수 3명·학생 22명이 사용했고, 연구실 변경 같은 운영 요청은
              당일 반영했습니다. 일정 조율 웹앱 Overlap은 출시 2주 만에 16명이 가입했고 지금까지 회의 6건을 확정했고, &ldquo;스크롤과 칠하기가 겹쳐 불편하다&rdquo;는 의견을 받은 당일 &lsquo;길게 눌러
              칠하기&rsquo;로 바꿨습니다.
            </p>
            <p>기능을 만들 때 &ldquo;이게 실패하면 사용자는 다음에 무엇을 할 수 있나&rdquo;를 먼저 정하고 복구 경로를 설계합니다.</p>
            <p>PR마다 변경 범위·테스트 결과·미검증 항목을 남기고, 코딩 에이전트 초안은 테스트·린트 통과 후 직접 읽고 반영합니다.</p>
          </div>
          </div>

          <H2>Tool &amp; Skill.</H2>
          <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1 text-[11px]">
            {SKILLS.map((g, i) => (
              <div key={g.group} className="contents">
                <dt className="self-start rounded px-2 py-[1px] font-bold" style={{ background: i === 0 ? C.tint : C.soft }}>
                  {g.group}
                </dt>
                <dd className="leading-[1.7]">{g.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>

          <H2>Experience.</H2>
          <div className="space-y-2 text-[11px]">
            {exp.map((e) => (
              <div key={e.org} className="grid grid-cols-[9.5rem_1fr] gap-5">
                <div>
                  <p className="text-[12.5px] font-bold">{e.org}</p>
                  <p className="font-mono mt-0.5 text-[10.5px]" style={{ color: C.sub }}>
                    {e.period}
                  </p>
                </div>
                <div>
                  <p className="font-semibold">{e.title}</p>
                  {/* Cropy는 팀장으로 한 일과 직접 개발한 일을 나눠 두 줄로 보인다 */}
                  <Dots className="mt-1" items={e.bullets.slice(0, e.org.startsWith("Cropy") ? 2 : 1)} />
                </div>
              </div>
            ))}
          </div>

          <H2>Education &amp; Certificate.</H2>
          <dl className="space-y-1.5 text-[11px]">
            {EDU.map((r) => (
              <div key={r.k} className="grid grid-cols-[9.5rem_1fr] gap-5">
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

          <H2>Project.</H2>
          {featured.map((p) => (
            <ProjectBlock key={p.slug} p={p} />
          ))}
          <div className="mt-1 border-t pt-3 text-[11px]" style={{ borderColor: C.line }}>
            <p className="mb-1.5 font-bold">그 밖의 프로젝트</p>
            <ul className="space-y-2">
              {others.map((p) => (
                <li key={p.slug} className="grid grid-cols-[9.5rem_1fr] gap-5">
                  <span>
                    <b className="block">{p.title}</b>
                    <span className="font-mono block text-[10px]" style={{ color: C.sub }}>
                      {p.period}
                    </span>
                  </span>
                  <span className="leading-[1.6]">
                    {p.resumeRole && (
                      <span className="block">
                        <b style={{ color: C.accent }}>내 역할</b> {p.resumeRole}
                      </span>
                    )}
                    {p.resumeLines[0]}{" "}
                    <a href={`${SITE}/projects/${p.slug}`} style={{ color: C.accent }}>
                      상세
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
