import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import SeriesBar from "@/components/SeriesBar";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import CompareTray from "@/components/CompareTray";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "모든 지원금 — 나에게 맞는 청년 지원금 찾기",
    template: "%s | 모든 지원금",
  },
  description:
    "청년 지원금은 중앙정부와 지자체가 따로 운영해서, 자격이 되는데도 모르고 지나치는 경우가 많아요. 생년·사는 곳·취업 상태만 넣으면 1분 만에 내 조건에 맞는 2026년 지원금만 추려 드려요.",
  keywords:
    "모든 지원금, 청년정책, 청년지원금, 지원금 매칭, 청년지원, 청년주거, 월세지원, 청년도약계좌, 청년미래적금, 정부지원금",
  metadataBase: new URL("https://youth.moduncalc.com"),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "모든 지원금",
    title: "모든 지원금 — 나에게 맞는 청년 지원금 찾기",
    description:
      "청년 지원금은 중앙정부와 지자체가 따로 운영해서, 자격이 되는데도 모르고 지나치는 경우가 많아요. 생년·사는 곳·취업 상태만 넣으면 1분 만에 내 조건에 맞는 2026년 지원금만 추려 드려요.",
    url: "https://youth.moduncalc.com",
  },
  // 페이지별 설명은 각 페이지 metadata 의 openGraph 를 따르도록 제목·설명은 두지 않는다.
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-NX4JK10SS6"
          strategy="afterInteractive"
        />
        <Script id="ga" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('js',new Date());
          gtag('config','G-NX4JK10SS6');
        `}</Script>
        {/* 애드센스는 초기 HTML 의 <head> 에 정적 <script> 로 들어가야 심사 크롤러가 찾습니다.
            next/script(afterInteractive)로는 초기 HTML 에 태그가 없어 반려될 수 있습니다. */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3741035032582828"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <SeriesBar />
        <main className="flex-1">
          <div className="max-w-[680px] lg:max-w-[820px] mx-auto px-5 py-5">
            {children}
          </div>
        </main>
        <Footer />
        <CompareTray />
        <CookieConsent />
      </body>
    </html>
  );
}
