import Link from "next/link";
import { CoverDemo } from "@/components/cover/CoverDemo";
import { JsonLd } from "@/components/JsonLd";
import { Art, Band, Frames } from "@/components/Warli";
import { SUN_NAMES, coverDemo, rigVeda } from "@/lib/cover";
import { DEITIES } from "@/lib/deities";
import { SITE } from "@/lib/site";
import { getStotram } from "@/lib/stotrams";

// Front page: the story cover, painted as Warli art (EDITORIAL_GUIDE "Front page", 2026-12-27). One continuous
// column on a mud wall: the Big Bang and what we cannot know, the wall whitewashed, a spiral of dancers; the wars
// and the sages; hills and a sunrise where the night wall turns to red earth; then the Nāsadīya Sūkta, a live verse
// as the tutorial, and one sun whose five rays are the many names of the One. Every word is in the server HTML; the
// motion is CSS (app/globals.css, "Cover"), and the drawings are static images (scripts/art/warli.py).

const BODY = "text-[clamp(1.25rem,2.2vw,1.9rem)] leading-normal";

export default function Home() {
  const demo = coverDemo();
  const rig = rigVeda();
  const nasadiya = getStotram("nasadiya-sukta");
  const names = SUN_NAMES.flatMap((n) => {
    const d = DEITIES.find((x) => x.id === n.deity);
    const hymn = getStotram(n.hymn);
    return d && hymn ? [{ ...n, d, hymn }] : [];
  });

  return (
    <main className="cv-root">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }} />

      {/* ---- The night wall ---- */}
      <div className="cv-night relative">
        <div className="cv-dots" aria-hidden="true" />
        <div className="cv-bang">
          <div className="cv-scene">
            <div className="cv-galbox" aria-hidden="true">
              <div className="cv-gal absolute inset-0">
                <div className="cv-wind absolute inset-0">
                  <Frames name="spiral" w={760} h={760} eager className="cv-spin absolute inset-0" />
                </div>
              </div>
              <Art name="point" w={820} h={820} eager className="cv-point" />
            </div>
            <span className="cv-flash" aria-hidden="true" />

            <div className="relative z-[5] flex min-h-0 flex-1 flex-col items-center justify-between px-5 pt-24 pb-7 text-center">
              <div className="flex flex-col items-center gap-3">
                <p className="cv-rise cv-strip -rotate-1 max-w-[28em] text-[clamp(1.05rem,1.7vw,1.45rem)] font-medium leading-[1.45]">
                  In the early 20th century, scientists proposed the Big Bang: the beginning of time and space.
                </p>
                <p className="cv-l2 cv-strip cv-strip-2 rotate-[0.8deg] max-w-[28em] text-[clamp(1.05rem,1.7vw,1.45rem)] font-medium leading-[1.45]">
                  But if time and space began at the Big Bang, they didn&rsquo;t exist before it.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2.5">
                <h1 className="cv-h1 bg-[#23120c] px-5 pb-1.5 font-display text-[clamp(2.2rem,5.2vw,4.75rem)] font-normal leading-[1.08]">
                  So what was there before?
                </h1>
                <span
                  className="cv-hint mt-2.5 text-[0.8rem] font-bold uppercase tracking-[0.24em] text-[#d9c9b0]"
                  aria-hidden="true"
                >
                  Scroll
                </span>
              </div>
            </div>
          </div>
        </div>

        <section aria-labelledby="question-title" className="relative mx-auto max-w-[1100px] px-6 pt-[120px] pb-[120px] text-center">
          <div className="cv-reveal flex flex-col items-center">
            <p className={`max-w-[24em] ${BODY}`}>
              While people were waging wars, destroying cities and slaughtering civilians over the creator&rsquo;s name,
            </p>
            <div className="cv-pan cv-war mt-9 w-full">
              <Frames name="war" w={1200} h={220} />
            </div>
            <p className={`mt-[84px] ${BODY}`}>Rig Vedic sages were wondering:</p>
            <div className="cv-pan mt-7 w-full">
              <Frames name="sages" w={1200} h={250} />
            </div>
            <h2
              id="question-title"
              className="cv-dare mt-7 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-normal leading-[1.12] text-[#efc062]"
            >
              &ldquo;How was the universe created?&rdquo;
            </h2>
            <p className={`mt-[72px] ${BODY}`}>Sanatana responded:</p>
            <figure className="cv-strip mt-5 flex -rotate-1 flex-col items-center gap-1 !px-8 !py-5 sm:!px-11">
              <blockquote lang="sa" className="font-sanskrit text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.4] text-[#8e3b22]">
                को अद्धा वेद
              </blockquote>
              <p lang="sa-Latn" className="text-xl italic text-[#6b5548]">
                Ko addhā veda?
              </p>
              <p className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Who really knows?</p>
              <figcaption className="mt-2.5 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#6b5548]">
                Ṛg Veda 10.129.6
              </figcaption>
            </figure>
          </div>
        </section>
      </div>

      {/* ---- Hills and the sunrise: the night wall turns to red earth ---- */}
      <div aria-hidden="true" className="cv-hills">
        <div className="cv-hillbox">
          <Art name="sun" w={220} h={220} className="cv-sun" />
          <Art name="hills" w={1440} h={380} className="absolute inset-0 h-full w-full" />
        </div>
      </div>

      {/* ---- The red-earth wall ---- */}
      <div className="relative">
        <Band />
        <section
          id="nasadiya"
          aria-labelledby="nasadiya-title"
          className="relative mx-auto max-w-[900px] scroll-mt-4 px-6 pt-16 pb-[72px] text-center"
        >
          <div className="cv-reveal flex flex-col items-center gap-5">
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
              {(nasadiya?.tagline ?? nasadiya?.summary)?.en} · Ṛg Veda 10.129
            </p>
            <h2 id="nasadiya-title" className="font-display text-[clamp(1.9rem,3.8vw,3.25rem)] font-normal leading-[1.18]">
              The Nāsadīya Sūkta from the Ṛg Veda is the oldest description of the Big Bang.
            </h2>
          </div>
        </section>

        <section id="read" aria-labelledby="read-title" className="relative mx-auto w-full max-w-6xl scroll-mt-4 pb-[72px] sm:px-6">
          <div className="panel cv-reveal flex flex-col gap-6 px-4 py-6 sm:rounded-md sm:p-10">
            <CoverDemo data={demo} />
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href={demo.href}
                className="cv-btn inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-7 text-center text-lg font-bold text-bg"
              >
                Read the full Nāsadīya Sūkta <span aria-hidden="true">→</span>
              </Link>
              <a
                href="#rigveda"
                className="cv-btn inline-flex min-h-[52px] items-center gap-2 rounded-full border border-gold px-7 text-lg font-bold text-gold-text"
              >
                Read Ṛg Veda shlokas
              </a>
            </div>
          </div>
        </section>

        <section
          id="rigveda"
          aria-labelledby="rigveda-title"
          className="relative mx-auto w-full max-w-6xl scroll-mt-4 px-4 pb-[104px] sm:px-6"
        >
          <div className="cv-reveal flex flex-col gap-5">
            <h2 id="rigveda-title" className="font-display text-[1.9rem] font-normal leading-tight">
              From the Ṛg Veda
            </h2>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rig.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/stotram/${s.id}`}
                    className="cv-tile flex h-full flex-col gap-0.5 rounded-[22px_6px_22px_6px] border border-line bg-bg-raised px-5 py-3.5 hover:border-gold"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span lang={s.lang} className="truncate font-sanskrit text-[1.2rem] leading-snug text-gold-text">
                        {s.sa}
                      </span>
                      <span className="shrink-0 text-[0.8rem] text-ink-faint">{s.ref}</span>
                    </span>
                    <span className="truncate text-base font-bold">{s.en}</span>
                    <span className="truncate text-[0.95rem] text-ink-muted">{s.line}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="names" aria-labelledby="names-title" className="relative mx-auto w-full max-w-6xl scroll-mt-4 px-4 pb-20 sm:px-6">
          <div className="flex flex-col items-center">
            <p className="cv-reveal max-w-[30em] text-center text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.55]">
              Through deep study, childlike curiosity and centuries of meditative penance, Vedic-era sages described
              the universal unity within us all, a truth known by many names.
            </p>
            <figure className="cv-reveal mt-10 flex flex-col items-center gap-2 text-center">
              <blockquote
                id="names-title"
                lang="sa"
                className="font-sanskrit text-[clamp(1.8rem,4vw,3.4rem)] leading-[1.45] text-gold-text"
              >
                एकं सद्विप्रा बहुधा वदन्ति
              </blockquote>
              <p className="text-[clamp(1.15rem,2vw,1.4rem)] leading-normal">What is, is one. The wise call it by many names.</p>
              <figcaption className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-ink-muted">
                Ṛg Veda 1.164.46
              </figcaption>
            </figure>

            {/* One sun for the One; each ray lands on a shrine that carries a name. On phones the rays are too thin
                to follow, so the sun stands alone above the names in a grid. */}
            <div aria-hidden="true" className="cv-grow relative mt-3 hidden w-full sm:block">
              <Art name="rays" w={1200} h={860} className="block h-auto w-full" />
              <Frames name="worship" w={1200} h={860} className="absolute inset-0" />
            </div>
            <Art name="sun" w={220} h={220} className="cv-boil mt-8 h-28 w-28 sm:hidden" />
            <ul aria-label="The names in the library" className="cv-names w-full">
              {names.map((n) => (
                <li key={n.deity} style={{ left: `${(n.x / 12).toFixed(2)}%` }}>
                  <Link href={`/library#${n.deity}`} className="cv-leaf flex min-h-12 flex-col items-center gap-0.5 px-2 pb-3 text-center">
                    <span className="cv-dot" style={{ background: n.d.accent }} aria-hidden="true" />
                    <span lang="sa" className="mt-1 font-sanskrit text-[clamp(1.75rem,2.8vw,2.4rem)] leading-[1.3]">
                      {n.d.sa}
                    </span>
                    <span className="text-[1.05rem] font-bold">{n.d.en}</span>
                    <span className="text-[0.95rem] leading-snug text-ink-muted">{n.hymn.title.en}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/library"
              className="cv-btn cv-reveal relative z-[2] mt-14 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-ink px-9 text-[1.2rem] font-bold text-bg"
            >
              View full library <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* The village the page lands in */}
        <div className="cv-pan">
          <Frames name="village" w={1440} h={190} />
        </div>
        <Band />
      </div>
    </main>
  );
}
