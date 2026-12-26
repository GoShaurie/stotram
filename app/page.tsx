import Link from "next/link";
import { CoverDemo } from "@/components/cover/CoverDemo";
import { JsonLd } from "@/components/JsonLd";
import { BANYAN_NAMES, coverDemo, rigVeda } from "@/lib/cover";
import { DEITIES } from "@/lib/deities";
import { SITE } from "@/lib/site";
import { getStotram } from "@/lib/stotrams";

// Front page: the story cover (EDITORIAL_GUIDE "Front page", 2026-12-27). One continuous column that descends from
// space to earth: the Big Bang and what we cannot know, the white flash, a galaxy; the earth coming into view under
// the sages' question; the sky; then on paper the Nāsadīya Sūkta, a live verse as the tutorial, and a banyan whose
// roots are the many names of the One. Every word is in the server HTML; the motion is CSS that runs on scroll
// (app/globals.css, "Cover"), and the two big drawings are static images (scripts/build-art.mjs).

// Three star layers, far to near: fixed pseudo-random so the sky is the same on every build.
function starPatterns() {
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const layer = (id: string, w: number, h: number, n: number, r0: number, r1: number, cols: string[], glint = false) => ({
    id,
    w,
    h,
    glint,
    stars: Array.from({ length: n }, () => ({
      x: +(8 + rnd() * (w - 16)).toFixed(1),
      y: +(8 + rnd() * (h - 16)).toFixed(1),
      r: +(r0 + rnd() * (r1 - r0)).toFixed(2),
      c: cols[Math.floor(rnd() * cols.length)],
    })),
  });
  return [
    layer("cv-s1", 330, 290, 26, 0.45, 0.85, ["#F4ECDB", "#D8D0BC", "#C9D6FF"]),
    layer("cv-s2", 560, 470, 15, 0.9, 1.5, ["#F4ECDB", "#BFD4FF", "#FFD9A0", "#F4ECDB"]),
    layer("cv-s3", 980, 760, 6, 1.5, 2.2, ["#FFFBEF", "#DCE6FF", "#FFE3B0"], true),
  ];
}

function Stars({ className = "" }: { className?: string }) {
  return (
    <>
      {["cv-s1", "cv-s2", "cv-s3"].map((id, i) => (
        <svg
          key={id}
          className={`absolute ${className} ${className ? `cv-par${i + 1}` : "inset-0 h-full w-full"}`}
          style={{ opacity: [0.55, 0.8, 1][i] }}
        >
          <rect width="100%" height="100%" fill={`url(#${id})`} className={i === 2 ? "cv-twinkle" : undefined} />
        </svg>
      ))}
    </>
  );
}

const BLEED = "min-[760px]:-mx-14"; // out over the kolam edges, to the sides of the window

export default function Home() {
  const demo = coverDemo();
  const rig = rigVeda();
  const nasadiya = getStotram("nasadiya-sukta");
  const names = BANYAN_NAMES.flatMap((n) => {
    const d = DEITIES.find((x) => x.id === n.deity);
    const hymn = getStotram(n.hymn);
    return d && hymn ? [{ ...n, d, hymn }] : [];
  });

  return (
    <main className="cv-root">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }} />
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          {starPatterns().map((p) => (
            <pattern key={p.id} id={p.id} width={p.w} height={p.h} patternUnits="userSpaceOnUse">
              {p.stars.map((s, i) => (
                <g key={i}>
                  {p.glint && (
                    <path
                      d={`M${s.x - s.r * 5.5},${s.y} L${s.x + s.r * 5.5},${s.y} M${s.x},${s.y - s.r * 5.5} L${s.x},${s.y + s.r * 5.5}`}
                      stroke={s.c}
                      strokeWidth={0.7}
                      opacity={0.6}
                    />
                  )}
                  <circle cx={s.x} cy={s.y} r={s.r} fill={s.c} />
                </g>
              ))}
            </pattern>
          ))}
        </defs>
      </svg>

      {/* ---- Space ---- */}
      <div className={`cv-night relative ${BLEED}`}>
        <div className="cv-bang">
          <div className="cv-scene">
            <div className="cv-stars pointer-events-none absolute inset-0" aria-hidden="true">
              <Stars className="-top-[15%] -left-[15%] h-[130%] w-[130%]" />
            </div>

            <div className="cv-galbox" aria-hidden="true">
              <div className="cv-gal absolute inset-0">
                <div className="cv-tilt absolute inset-0">
                  <div className="cv-wind absolute inset-0">
                    {/* eslint-disable-next-line @next/next/no-img-element -- a generated SVG; nothing for the image optimiser to do */}
                    <img
                      src="/art/galaxy.svg"
                      alt=""
                      width={760}
                      height={760}
                      decoding="async"
                      fetchPriority="low"
                      className="cv-spin absolute inset-0 h-full w-full"
                    />
                  </div>
                </div>
              </div>
              <span className="cv-point" />
            </div>
            <span className="cv-flash" aria-hidden="true" />

            <div className="relative z-[1] flex min-h-0 flex-1 flex-col items-center justify-between px-6 pt-24 pb-7 text-center">
              <div className="flex flex-col items-center gap-3">
                <p className="cv-rise max-w-[28em] text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.45]">
                  In the early 20th century, scientists proposed the Big Bang: the beginning of time and space.
                </p>
                <p className="cv-l2 max-w-[28em] text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.45] text-[#D8D0BC]">
                  But if time and space began at the Big Bang, they didn&rsquo;t exist before it.
                </p>
              </div>
              <div className="flex flex-col items-center gap-2.5">
                <h1 className="cv-h1 font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-normal leading-[1.06]">
                  What was there before?
                </h1>
                <p className="cv-ans font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.35] text-[#E2B95A]">
                  The answer is simple: we do not know.
                </p>
                <span
                  className="cv-hint mt-2.5 text-[0.8rem] font-bold uppercase tracking-[0.24em] text-[#C9C2B0]"
                  aria-hidden="true"
                >
                  Scroll
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="cv-fade-stars pointer-events-none absolute inset-0" aria-hidden="true">
            <Stars />
          </div>
          <section
            aria-labelledby="question-title"
            className="relative mx-auto max-w-[900px] px-6 pt-[120px] pb-[420px] text-center"
          >
            <div className="cv-reveal flex flex-col items-center">
              <p className="cv-war max-w-[24em] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-normal">
                While people were waging wars, destroying cities and slaughtering civilians over the creator&rsquo;s
                name,
              </p>
              <p className="mt-[72px] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-normal">
                Rig Vedic sages were wondering:
              </p>
              <h2
                id="question-title"
                className="cv-dare mt-3.5 font-display text-[clamp(2.5rem,5vw,4.4rem)] font-normal leading-[1.12] text-[#E2B95A]"
              >
                &ldquo;How was the universe created?&rdquo;
              </h2>
              <p className="mt-[72px] text-[clamp(1.35rem,2.2vw,1.9rem)] leading-normal">Sanatana responded:</p>
              <figure className="mt-3.5 flex flex-col items-center gap-1">
                <blockquote lang="sa" className="font-sanskrit text-[clamp(2.5rem,4.6vw,3.9rem)] leading-[1.4] text-[#E2B95A]">
                  को अद्धा वेद
                </blockquote>
                <p lang="sa-Latn" className="text-xl italic text-[#D8D0BC]">
                  Ko addhā veda?
                </p>
                <p className="mt-2.5 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">Who really knows?</p>
                <figcaption className="mt-2.5 text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[#C9C2B0]">
                  Ṛg Veda 10.129.6
                </figcaption>
              </figure>
            </div>
          </section>

          {/* The earth comes into view */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            className="cv-limb pointer-events-none absolute bottom-0 left-0 block h-[320px] w-full"
          >
            <defs>
              <linearGradient id="cv-earth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7FB4EE" />
                <stop offset="0.07" stopColor="#3F7BCB" />
                <stop offset="0.4" stopColor="#1F4C98" />
                <stop offset="1" stopColor="#173C84" />
              </linearGradient>
              <clipPath id="cv-earth-clip">
                <path d="M0,320 L0,238 Q720,-198 1440,238 L1440,320 Z" />
              </clipPath>
            </defs>
            <path d="M0,238 Q720,-198 1440,238" fill="none" stroke="#9CC8FF" strokeWidth={26} opacity={0.5} filter="url(#glow)" />
            <path d="M0,320 L0,238 Q720,-198 1440,238 L1440,320 Z" fill="url(#cv-earth)" />
            <g clipPath="url(#cv-earth-clip)">
              <g filter="url(#bleed)" fill="#FFFFFF">
                <ellipse cx="380" cy="190" rx="260" ry="26" opacity={0.3} />
                <ellipse cx="900" cy="120" rx="300" ry="22" opacity={0.26} />
                <ellipse cx="1180" cy="250" rx="240" ry="24" opacity={0.28} />
                <ellipse cx="640" cy="270" rx="200" ry="18" opacity={0.2} />
              </g>
            </g>
          </svg>
        </div>
      </div>

      {/* ---- Light: down through the sky ---- */}
      <div aria-hidden="true" className={`cv-sky relative h-[360px] overflow-hidden ${BLEED}`}>
        <svg viewBox="0 0 1000 360" preserveAspectRatio="none" className="cv-clouds absolute inset-0 h-full w-full">
          <g filter="url(#bleed)" fill="#FFFFFF">
            <ellipse cx="200" cy="150" rx="250" ry="30" opacity={0.3} />
            <ellipse cx="780" cy="110" rx="280" ry="26" opacity={0.26} />
            <ellipse cx="560" cy="250" rx="340" ry="36" opacity={0.5} />
            <ellipse cx="120" cy="300" rx="220" ry="28" opacity={0.45} />
            <ellipse cx="900" cy="310" rx="220" ry="26" opacity={0.4} />
          </g>
        </svg>
        <span className="cv-sun" />
      </div>

      {/* ---- Earth: paper ---- */}
      <div className={`cv-ground relative ${BLEED} min-[760px]:px-14`}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 400"
          preserveAspectRatio="none"
          className="cv-clouds cv-cloud pointer-events-none absolute top-0 left-0 h-[400px] w-full"
        >
          <g filter="url(#bleed)" fill="#FFFFFF">
            <ellipse cx="160" cy="60" rx="240" ry="26" opacity={0.7} />
            <ellipse cx="820" cy="120" rx="260" ry="24" opacity={0.6} />
            <ellipse cx="480" cy="300" rx="300" ry="22" opacity={0.5} />
          </g>
        </svg>

        <section
          id="nasadiya"
          aria-labelledby="nasadiya-title"
          className="relative mx-auto max-w-[900px] scroll-mt-4 px-6 pt-16 pb-[72px] text-center"
        >
          <div className="cv-reveal flex flex-col items-center gap-5">
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.2em] text-ink-faint">
              {(nasadiya?.tagline ?? nasadiya?.summary)?.en} · Ṛg Veda 10.129
            </p>
            <h2
              id="nasadiya-title"
              className="font-display text-[clamp(2.1rem,3.8vw,3.25rem)] font-normal leading-[1.18]"
            >
              The Nāsadīya Sūkta from the Ṛg Veda is the oldest description of the Big Bang.
            </h2>
          </div>
        </section>

        <section id="read" aria-labelledby="read-title" className="relative mx-auto w-full max-w-6xl scroll-mt-4 px-4 pb-[72px] sm:px-6">
          <div className="cv-reveal flex flex-col gap-6">
            <CoverDemo data={demo} />
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                href={demo.href}
                className="cv-btn inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-7 text-lg font-bold text-bg"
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

        <section
          id="names"
          aria-labelledby="names-title"
          className="relative mx-auto w-full max-w-6xl scroll-mt-4 px-4 pb-[250px] sm:px-6"
        >
          <div className="flex flex-col items-center">
            <p className="cv-reveal max-w-[30em] text-center text-[clamp(1.3rem,2vw,1.6rem)] leading-[1.55] text-ink-muted">
              Through deep study, childlike curiosity and centuries of meditative penance, Vedic-era sages described
              the universal unity within us all, a truth known by many names.
            </p>
            <figure className="cv-reveal mt-10 flex flex-col items-center gap-2 text-center">
              <blockquote
                id="names-title"
                lang="sa"
                className="font-sanskrit text-[clamp(2rem,4vw,3.4rem)] leading-[1.45] text-gold-text"
              >
                एकं सद्विप्रा बहुधा वदन्ति
              </blockquote>
              <p className="text-[1.4rem] leading-normal">What is, is one. The wise call it by many names.</p>
              <figcaption className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-ink-faint">
                Ṛg Veda 1.164.46
              </figcaption>
            </figure>

            {/* One trunk for the One; each root that reached the earth carries a name. Hidden on phones, where the
                names stand alone in a grid. */}
            <div className="relative mt-3 hidden w-full sm:block">
              <picture>
                <source srcSet="/art/banyan-dark.svg" media="(prefers-color-scheme: dark)" />
                <img
                  src="/art/banyan-light.svg"
                  alt=""
                  width={1200}
                  height={850}
                  loading="lazy"
                  decoding="async"
                  className="cv-grow relative z-[1] block h-auto w-full"
                />
              </picture>
            </div>
            <ul aria-label="The names in the library" className="cv-names w-full">
              {names.map((n) => (
                <li key={n.deity} style={{ left: `${(n.x / 12).toFixed(2)}%` }}>
                  <span className="cv-root-glow" style={{ background: n.d.pigment }} aria-hidden="true" />
                  <Link href={`/library#${n.deity}`} className="cv-leaf flex flex-col items-center gap-0.5 px-2 pb-3 text-center">
                    <span className="cv-mound" style={{ background: n.d.pigment }} aria-hidden="true" />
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
              className="cv-btn cv-reveal relative z-[2] mt-16 inline-flex min-h-14 items-center gap-2.5 rounded-full bg-ink px-9 text-[1.2rem] font-bold text-bg"
            >
              View full library <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* The ground the page lands on */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          className="art-blend pointer-events-none absolute bottom-0 left-0 block h-[180px] w-full"
        >
          <g filter="url(#wc)">
            <path d="M-40,180 L-40,96 C200,40 420,70 640,100 C860,130 1100,60 1480,84 L1480,180 Z" fill="#7E9B5A" opacity={0.42} />
            <path d="M-40,180 L-40,130 C260,100 520,150 800,126 C1060,104 1260,140 1480,120 L1480,180 Z" fill="#B08328" opacity={0.3} />
            <path d="M-40,180 L-40,158 C300,146 700,170 1480,150 L1480,180 Z" fill="#6B4A1E" opacity={0.3} />
          </g>
        </svg>
      </div>
    </main>
  );
}
