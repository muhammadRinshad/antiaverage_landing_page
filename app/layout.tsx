import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Confident Candidate — Anti-Average by HACA Life School",
  description:
    "Stop being average. Learn the real skills that get you hired — communication, confidence, and career strategy — with Anti-Average by HACA Life School.",
  keywords: ["HACA", "Anti-Average", "career", "interview", "confident candidate", "Kerala"],
  openGraph: {
    title: "The Confident Candidate — Anti-Average by HACA Life School",
    description: "Stop being average. Learn the real skills that get you hired.",
    url: "https://anitaverage.harisandcoacademy.com",
    siteName: "Anti-Average by HACA Life School",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>{children}</body>
    </html>
  );
}
