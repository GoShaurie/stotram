import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { RegisterServiceWorker } from "@/components/RegisterServiceWorker";
import { Mukta, Noto_Serif_Devanagari, Tiro_Devanagari_Sanskrit, Yatra_One } from "next/font/google";
import { SITE } from "@/lib/site";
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
  appleWebApp: { capable: true, title: SITE.name, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

// Browser chrome matches the red-earth wall. The page draws under the phone's notch and home bar (viewportFit), and
// pads itself by the safe areas where it needs to.
export const viewport: Viewport = {
  themeColor: "#8a3a22",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${tiroSanskrit.variable} ${notoDeva.variable} ${mukta.variable} ${yatra.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-clip">
        <header className="relative z-30 h-[var(--header-h)] pt-[env(safe-area-inset-top)] print:hidden">
          <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" lang="sa" className="flex min-h-11 items-center font-display text-[1.85rem] leading-none text-gold-text">
              स्तोत्रम्
            </Link>
            {/* On a phone the bar is one clear button; the energies are a tap away inside the library. */}
            <nav aria-label="Main" className="flex items-center gap-6 text-base font-medium">
              {[
                ["Shiva", "/library#shiva"],
                ["Vishnu", "/library#vishnu"],
                ["Nature", "/library#nature"],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="hidden hover:text-gold-text sm:inline">
                  {label}
                </Link>
              ))}
              <Link
                href="/library"
                className="inline-flex min-h-11 items-center rounded-full bg-gold-fill px-5 font-bold text-on-gold"
              >
                Library
              </Link>
            </nav>
          </div>
        </header>
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        <footer className="relative z-10 mt-16 bg-bg-deep pb-[env(safe-area-inset-bottom)] print:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-4 px-4 py-10 text-ink-muted sm:px-6">
            <span lang="sa" className="font-display text-2xl text-gold-text">
              स्तोत्रम्
            </span>
            <span>Every word, note and translation cites its sources.</span>
          </div>
        </footer>
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
