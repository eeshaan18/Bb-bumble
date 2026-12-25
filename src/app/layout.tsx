import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Source_Sans_3 } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BB · BUMBLE — The Sovereign Pour",
  description:
    "Drawn from Himalayan royal heritage. Zero-sugar prebiotic fibre soda crafted for modern rituals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} ${sourceSans.variable}`}
    >
      <body className="bg-burgundy-deep text-cream font-body antialiased selection:bg-gold selection:text-burgundy">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
