// app/layout.tsx
import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import PreviewBranding from "@/components/PreviewBranding";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "SolsticePower | Solar & Inverter Solutions",
  description: "Reliable solar and inverter systems for home and business.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body><PreviewBranding />{children}</body>
    </html>
  );
}
