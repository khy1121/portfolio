import type { Metadata } from "next";
import { IBM_Plex_Mono, Syne } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SITE_URL } from "@/lib/site";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: "variable",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: "김헌영 — Frontend Engineer",
  description:
    "내가 먼저 쓰는 제품을 만들고, 왜 그렇게 만들었는지 설명할 수 있는 코드를 짭니다. React·Next.js 프로젝트의 인증·API 연동·실시간 채팅·예약 구현 경험을 소개합니다.",
  openGraph: {
    title: "김헌영 — Frontend Engineer",
    description: "내가 먼저 쓰는 제품을 만드는 프론트엔드 개발자",
    type: "website",
    url: "/",
    siteName: "김헌영 포트폴리오",
    locale: "ko_KR",
  },
};

/* 검색 엔진과 AI가 이 사이트의 주인을 알 수 있게 Person 구조화 데이터를 둔다 */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "김헌영",
  jobTitle: "Frontend Developer",
  url: SITE_URL,
  sameAs: ["https://github.com/khy1121"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "한성대학교" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Web Performance", "PWA"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${syne.variable} ${plexMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
