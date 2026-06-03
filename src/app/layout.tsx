import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "값보기 (Pricepeek) — 사기 전에 값부터 본다",
  description:
    "폰·노트북 시세를 매장 방문 전에 미리 확인하세요. 매장 평균가 대비 얼마나 저렴한지 비교 수치로 보여드립니다.",
  keywords: ["폰 시세", "노트북 시세", "휴대폰 가격", "값보기", "Pricepeek", "매장 평균가"],
  openGraph: {
    title: "값보기 (Pricepeek)",
    description: "사기 전에 값부터 본다 — 폰·노트북 시세 비교",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
