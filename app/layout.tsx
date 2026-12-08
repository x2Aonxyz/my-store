import type { Metadata } from "next";
import { Anuphan, Geist_Mono, Kanit } from "next/font/google";
import "./globals.css";

// Anuphan มี glyph ภาษาไทย ฟอนต์ latin ล้วนจะ fallback เงียบ ๆ เมื่อเจอข้อความไทย
const anuphan = Anuphan({
  variable: "--font-sans",
  subsets: ["thai", "latin"],
});

// Kanit ใช้กับหัวข้อ ชื่อร้าน และราคา — เสียงเดียวกับป้ายโปรโมชันในร้านค้าไทย
const kanit = Kanit({
  variable: "--font-heading",
  subsets: ["thai", "latin"],
  weight: ["500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MY STORE",
  description: "ร้านตัวอย่างของคอร์ส Zero to Checkout",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${anuphan.variable} ${kanit.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
