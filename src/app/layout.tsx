import type { Metadata, Viewport } from "next";
import { Caveat_Brush, Figtree } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/ui/motion";
import { site } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", style: ["normal", "italic"] });
const caveatBrush = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-caveat-brush" });

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "BasaPhambili: the skill is real, the proof should be too", template: "%s | BasaPhambili" },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "The skill is real. The proof should be too.",
    description: site.description,
    locale: "en_ZW",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#071426" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${caveatBrush.variable}`} data-scroll-behavior="smooth">
      <head>
        {/* Scroll reveals start hidden; without JavaScript, show everything. */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] bg-gold px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
