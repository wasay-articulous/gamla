import type { Metadata } from "next";
import { Lalezar, Mukta } from "next/font/google";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

// Lalezar has both English and Urdu letters, so both match on the signboard.
const lalezar = Lalezar({
  weight: "400",
  subsets: ["latin", "arabic"],
  variable: "--font-lalezar",
});

const mukta = Mukta({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: {
    default: "Gamla | Houseplants for Karachi flats",
    template: "%s | Gamla",
  },
  description:
    "Houseplants, pots and soil for people living in flats in Karachi. Rs 250 delivery, free from Rs 1,500.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lalezar.variable} ${mukta.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
