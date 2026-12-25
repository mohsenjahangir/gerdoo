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
  title: {
    default: "گردو | GERDOO — گردوی اصیل سهرورد",
    template: "%s | گردو GERDOO",
  },
  description:
    "خرید گردو با پوست و انواع مغز گردو از باغ‌های سهرورد زنجان؛ انتخاب کیفیت، بسته‌بندی مناسب و ارسال به سراسر ایران.",
  applicationName: "GERDOO",
  keywords: [
    "گردو",
    "خرید گردو",
    "مغز گردو",
    "گردو سهرورد",
    "گردوی زنجان",
    "مغز گردو سفید",
    "گردو برای فسنجان",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "گردو | GERDOO",
    title: "گردو | GERDOO — گردوی اصیل سهرورد",
    description:
      "گردو و مغز گردوی باکیفیت از باغ‌های سهرورد؛ انتخاب کیفیت و ارسال به سراسر ایران.",
  },
  twitter: {
    card: "summary_large_image",
    title: "گردو | GERDOO — گردوی اصیل سهرورد",
    description:
      "گردو و مغز گردوی باکیفیت از باغ‌های سهرورد؛ ارسال به سراسر ایران.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
