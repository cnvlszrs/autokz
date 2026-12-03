import type { Metadata } from "next";
import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "IRONLINE — Перегон авто из Казахстана",
  description:
    "Премиальный перегон автомобилей из Казахстана в РФ. Подбор, выкуп, логистика, растаможка — под ключ.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable}`}>
      <body className="font-body grain">{children}</body>
    </html>
  );
}
