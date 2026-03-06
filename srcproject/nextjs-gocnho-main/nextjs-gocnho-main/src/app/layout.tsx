import type { Metadata } from "next";
import { Be_Vietnam_Pro, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Gốc Nhỏ",
  description: "Gốc Nhỏ - Danh bạ doanh nghiệp địa phương tại Trà Vinh.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://travinh.local",
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Gốc Nhỏ",
    description: "Gốc Nhỏ - Danh bạ doanh nghiệp địa phương tại Trà Vinh.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://travinh.local",
    siteName: "Gốc Nhỏ",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gốc Nhỏ",
    description: "Gốc Nhỏ - Danh bạ doanh nghiệp địa phương tại Trà Vinh.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${manrope.variable} ${spaceGrotesk.variable} ${beVietnamPro.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
