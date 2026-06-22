import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DevzzBadge } from "@/components/devzz-badge";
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
  title: "Special Decor | Pintura e Serigrafia Industrial em Frascos de Vidro",
  description:
    "Líder em decoração industrial de vidros. Pintura, serigrafia e hot stamping com tecnologia CNC de precisão. Capacidade de 5,3M de frascos/mês. Atendemos Natura, Avon, Johnson & Johnson e mais.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Special Decor",
    title: "Special Decor | Decoração Industrial de Vidros Premium",
    description:
      "Tecnologia CNC, UV LED e automação para pintura e serigrafia em frascos de vidro. Qualidade internacional.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Special Decor | Decoração Industrial de Vidros",
    description:
      "Excelência em pintura, serigrafia e hot stamping para frascos de vidro. Indústria 4.0.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <script src="/__devtools-bridge.js" async />
        <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <DevzzBadge />
      </body>
    </html>
  );
}
