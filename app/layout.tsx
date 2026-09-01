import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yousef Assem — Front-End Software Engineer",
  description:
    "Front-End Software Engineer with 2+ years of experience specializing in React.js, Next.js, and TypeScript. Building scalable interfaces and production-ready features for enterprise applications.",
  keywords: [
    "Front-End Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Software Engineer",
    "Portfolio",
    "Yousef Assem",
  ],
  authors: [{ name: "Yousef Assem" }],
  openGraph: {
    title: "Yousef Assem — Front-End Software Engineer",
    description:
      "Front-End Software Engineer specializing in React.js, Next.js, and TypeScript.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
