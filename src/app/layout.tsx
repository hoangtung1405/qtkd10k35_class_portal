import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://qtkd10k35-class-portal.vercel.app"
  ),

  title: "QTKD10K35 | Cổng thông tin học tập",

  description:
    "Tra cứu thông tin môn học, giảng viên, lịch học và tài liệu của lớp QTKD10K35.",

  openGraph: {
    title: "QTKD10K35 | Cổng thông tin học tập",
    description:
      "Thông tin môn học, lịch học, tài liệu học tập và tài liệu ôn thi.",
    siteName: "QTKD10K35",
    url: "/",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
