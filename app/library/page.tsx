import Link from "next/link";
import { listStotrams } from "@/lib/stotrams";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { Art, Band, Frames } from "@/components/Warli";
import { DEITIES, stotramsOf, type Deity } from "@/lib/deities";
import type { Stotram } from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Library",
  description: "Every stotram on the site, grouped by energy: Shiva, Vishnu, Devi, Gaṇeśa, Hanumān, Kṛṣṇa and Nature.",
  alternates: { canonical: "/library" },
};

// Library: every stotram, grouped by energy, in the Warli look of the cover (EDITORIAL_GUIDE "Visual direction",
// 2026-12-27). Two rings of dancers round a dotted sun; a grid of painted squares (the chauk), one per energy, each
// with a line-and-dot sign and no figure of the god; a bar of the energies that stays at the top while scrolling;
// then one section per energy.

const count = (n: number) => `${n} ${n === 1 ? "stotram" : "stotrams"}`;

type Group = Deity & { stotrams: Stotram[] };

export default function Library() {
  const all = listStotrams();
  const deities: Group[] = DEITIES.map((d) => ({ ...d, stotrams: stotramsOf(d.id, all) }));
  const live = deities.filter((d) => d.stotrams.length > 0);

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${SITE.name} library`,
          url: `${SITE.url}/library`,
        }}
      />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 pt-2 pb-14 sm:px-6 md:grid-cols-2 md:pb-20">
        <div className="flex flex-col gap-5">
          <h1 className="font-display text-[clamp(2.6rem,6.4vw,6rem)] font-normal leading-[1.04]">
            Understand what you chant.
          </h1>
          <p className="max-w-[30em] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-relaxed text-ink-muted">
            Sanskrit stotrams opened line by line and word by word, in English and हिन्दी. Choose an energy to begin.
          </p>
          <a
            href="#energies"
            className="cv-btn inline-flex min-h-[52px] items-center gap-2.5 self-start rounded-full bg-ink px-7 text-lg font-bold text-bg"
          >
            Choose an energy <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[300px] md:max-w-[560px]">
          <Frames name="ring-out" w={820} h={820} eager className="lb-ring lb-ring-out" />
          <Frames name="ring-in" w={820} h={820} eager className="lb-ring lb-ring-in" />
          <Art name="point" w={820} h={820} eager className="wl-boil absolute inset-0 h-full w-full" />
        </div>
      </section>

      <section
        id="energies"
        aria-labelledby="energies-title"
        className="mx-auto w-full max-w-6xl scroll-mt-4 px-4 pb-16 sm:px-6"
      >
        <h2 id="energies-title" className="mb-6 font-display text-[clamp(2rem,3vw,2.5rem)] font-normal">
          Choose an energy
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
          {deities.map((d) => {
            const n = d.stotrams.length;
            const sub = n ? count(n) : "Being painted";
            const inner = (
              <>
                <Art name="chauk" w={200} h={250} className="absolute inset-0 h-full w-full" />
                <Art name={`motif-${d.id}`} w={120} h={120} className="lb-motif absolute top-[11%] left-[27%] h-auto w-[46%]" />
                <span lang="sa" className="relative font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-tight" style={{ color: d.accent }}>
                  {d.sa}
                </span>
                <span className="relative font-bold">{d.en}</span>
                <span className="relative text-[0.85rem] text-ink-muted">{sub}</span>
              </>
            );
            const cls = "lb-chauk relative flex aspect-[200/250] flex-col items-center justify-end px-[12%] pb-[13%] text-center";
            return (
              <li key={d.id}>
                {n ? (
                  <a href={`#${d.id}`} aria-label={`${d.en}, ${sub}`} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div className={`${cls} opacity-60`}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Stays at the top while the sections scroll under it; on a phone it swipes sideways under the thumb. */}
      <nav aria-label="Jump to an energy" className="sticky top-0 z-20 bg-bg-deep pt-[env(safe-area-inset-top)] shadow-[0_3px_0_rgb(20_8_4/0.25)]">
        <div className="lb-jump mx-auto w-full max-w-6xl">
          {live.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              className="inline-flex min-h-11 flex-none items-center rounded-full border border-line px-4 text-[0.95rem] font-bold whitespace-nowrap hover:border-gold"
            >
              {d.en}
            </a>
          ))}
        </div>
      </nav>

      {live.map((d) => (
        <DeitySection key={d.id} deity={d} stotrams={d.stotrams} />
      ))}
    </main>
  );
}

// A deity's section: a painted border, the sign and the name, then plain text tiles (Sanskrit name, English name,
// one-line tagline). No art per stotram.
function DeitySection({ deity: d, stotrams }: { deity: Deity; stotrams: Stotram[] }) {
  return (
    <section id={d.id} aria-labelledby={`${d.id}-title`} className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] pb-14">
      <Band />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-8 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Art name={`motif-${d.id}`} w={120} h={120} className="wl-boil h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
          <p lang="sa" className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none" style={{ color: d.accent }}>
            {d.sa}
          </p>
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 id={`${d.id}-title`} className="font-display text-[1.9rem] font-normal leading-tight">
              {d.en}
            </h2>
            <p className="text-[1.05rem] text-ink-muted">
              {d.line} <span className="whitespace-nowrap text-ink-faint">· {count(stotrams.length)}</span>
            </p>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stotrams.map((s) => (
            <li key={s.id}>
              <Link
                href={`/stotram/${s.id}`}
                className="cv-tile flex h-full min-h-[76px] flex-col gap-0.5 rounded-[22px_6px_22px_6px] border border-line bg-bg-raised px-5 py-3.5 hover:border-gold"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span lang={s.language} className="truncate font-sanskrit text-[1.2rem] leading-snug text-gold-text">
                    {s.title.sa}
                  </span>
                  <span className="shrink-0 text-[0.8rem] text-ink-faint">
                    {s.verses.length} {s.verses.length === 1 ? "verse" : "verses"}
                  </span>
                </span>
                <span className="truncate text-[1rem] font-bold">{s.title.en}</span>
                <span className="truncate text-[0.95rem] text-ink-muted">{(s.tagline ?? s.summary).en}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
