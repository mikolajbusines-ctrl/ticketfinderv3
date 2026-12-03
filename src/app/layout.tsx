import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TicketFinder — znajdź bilet bez zbędnego szukania",
  description: "Wyszukuj bilety na wydarzenia, podróże i atrakcje. Porównuj miejsca zakupu i przechodź do sprzedawców.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title: "TicketFinder", description: "Znajdź bilet. Bez zbędnego szukania.", type: "website", locale: "pl_PL" },
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="pl"><body>{children}</body></html>;
}