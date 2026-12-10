import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { RegisterServiceWorker } from "@/components/RegisterServiceWorker";
import { Mukta, Noto_Serif_Devanagari, Tiro_Devanagari_Sanskrit, Yatra_One } from "next/font/google";
import { SITE } from "@/lib/site";
import { ArtDefs, Grain, KolamEdges } from "@/components/art/ArtDefs";
import "./globals.css";

// Every page on this site is content that can be prerendered (SEO plan §2).
export const ensureStatic = "navigation";

// Verse text: a plain, readable Devanagari book face (EDITORIAL_GUIDE, 2026-12-04).
const tiroSanskrit = Tiro_Devanagari_Sanskrit({
  variable: "--font-tiro-sanskrit",
  weight: "400",
  subsets: ["devanagari", "latin"],
});
const notoDeva = Noto_Serif_Devanagari({ variable: "--font-noto-deva", subsets: ["devanagari"] });
// Body text in English and Hindi.
const mukta = Mukta({ variable: "--font-mukta", weight: ["400", "500", "700"], subsets: ["devanagari", "latin", "latin-ext"] });
// Display face for the wordmark and section titles only; never for verse text.
const yatra = Yatra_One({ variable: "--font-yatra", weight: "400", subsets: ["devanagari", "latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: Understand what you chant`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

// Browser chrome matches the page: paper by day, night indigo in dark mode.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f1e5" },
    { media: "(prefers-color-scheme: dark)", color: "#121829" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tiroSanskrit.variable} ${notoDeva.variable} ${mukta.variable} ${yatra.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-hidden min-[760px]:px-14 print:px-0">
        <ArtDefs />
        <KolamEdges />
        <Grain />
        <header className="relative z-10 print:hidden">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-6 sm:px-6">
            <Link href="/" lang="sa" className="font-display text-[1.85rem] leading-none text-gold-text">
              स्तोत्रम्
            </Link>
            <nav aria-label="Main" className="flex flex-wrap gap-6 text-base font-medium">
              <Link href="/#energies" className="hover:text-gold-text">
                Energies
              </Link>
              <Link href="/#shiva" className="hover:text-gold-text">
                Shiva
              </Link>
              <Link href="/#vishnu" className="hover:text-gold-text">
                Vishnu
              </Link>
              <Link href="/#nature" className="hover:text-gold-text">
                Nature
              </Link>
            </nav>
          </div>
        </header>
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        <footer className="relative z-10 mt-16 border-t border-line bg-bg-deep print:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-4 px-4 py-10 text-ink-muted sm:px-6">
            <span lang="sa" className="font-display text-2xl text-gold-text">
              स्तोत्रम्
            </span>
            <span>Every word, note and translation is marked with its review status and cites its sources.</span>
          </div>
        </footer>
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
