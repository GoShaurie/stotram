import Link from "next/link";
import { listStotrams } from "@/lib/stotrams";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { DEITIES, stotramsOf, type Deity } from "@/lib/deities";
import { alpana, arcade } from "@/lib/art";
import { DeityBanner, PanelMotif } from "@/components/art/DeityArt";
import type { Stotram } from "@/lib/schema";

// Front page: the watercolour temple mural (EDITORIAL_GUIDE "Visual direction"). A lotus whose petals are the
// deities, an arcade of arched deity panels on temple pillars, then one section per deity with its stotrams.

const count = (n: number) => `${n} ${n === 1 ? "stotram" : "stotrams"}`;

export default function Home() {
  const all = listStotrams();
  const deities = DEITIES.map((d) => ({
    ...d,
    stotrams: stotramsOf(d.id, all),
  }));
  const first = deities.find((d) => d.stotrams.length)?.stotrams[0];

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          url: SITE.url,
        }}
      />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-2 pb-20 sm:px-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <p lang="sa" className="font-sanskrit text-[1.4rem] text-gold-text">
            निराकारमोङ्कारमूलं तुरीयम्
          </p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.5rem)] font-normal leading-[1.02]">
            Understand what you chant.
          </h1>
          <p className="max-w-[30em] text-[1.3rem] leading-relaxed text-ink-muted">
            Sanskrit stotrams opened line by line and word by word, in English
            and हिन्दी. Choose a petal to begin.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#deities"
              className="inline-flex min-h-12 items-center rounded-full bg-gold-fill px-6 text-[1.05rem] font-bold text-on-gold"
            >
              Choose a deity
            </a>
            {first && (
              <Link
                href={`/stotram/${first.id}`}
                className="inline-flex min-h-12 items-center rounded-full border border-gold px-6 text-[1.05rem] font-medium"
              >
                Begin with the {first.title.en.replace(/ Stotram$/, "")}
              </Link>
            )}
          </div>
        </div>
        <Lotus deities={deities} />
      </section>

      <Arcade deities={deities} />

      {deities
        .filter((d) => d.stotrams.length > 0)
        .map((d) => (
          <DeitySection key={d.id} deity={d} stotrams={d.stotrams} />
        ))}
    </main>
  );
}

function Lotus({ deities }: { deities: (Deity & { stotrams: Stotram[] })[] }) {
  const a = alpana();
  return (
    <svg
      viewBox="0 0 760 760"
      role="group"
      aria-label="Lotus of deities"
      className="h-auto w-full max-w-[640px] justify-self-center overflow-visible"
    >
      <g
        fill="none"
        strokeLinecap="round"
        aria-hidden="true"
        style={{ stroke: "var(--art-line)" }}
      >
        <circle cx="380" cy="380" r="318" strokeWidth={1.2} opacity={0.4} />
        <path d={a.scallop} strokeWidth={1.1} opacity={0.5} />
        <circle cx="380" cy="380" r="344" strokeWidth={0.9} opacity={0.4} />
        <path d={a.petals} strokeWidth={1} opacity={0.45} />
        <path
          d={a.dots}
          stroke="none"
          opacity={0.5}
          style={{ fill: "var(--art-line)" }}
        />
        <circle
          cx="380"
          cy="380"
          r="386"
          strokeWidth={0.8}
          strokeDasharray="2 6"
          opacity={0.3}
        />
        <path d={a.inner} strokeWidth={0.9} opacity={0.35} />
      </g>
      <g filter="url(#bleed)" className="art-blend" aria-hidden="true">
        <circle cx="380" cy="380" r="300" fill="#3A5BA0" opacity={0.35} />
        <circle cx="380" cy="380" r="120" fill="#E9B44C" opacity={0.22} />
      </g>
      <g filter="url(#wc)" className="art-blend" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M380,380 C342,318 344,170 380,30 C416,170 418,318 380,380 Z"
            fill={deities[i % 6].pigment}
            opacity={0.28}
            transform={`rotate(${i * 30 + 15} 380 380)`}
          />
        ))}
      </g>
      {deities.map((d, i) => {
        const r = i * 60;
        const ang = ((r - 90) * Math.PI) / 180;
        const lx = Math.round(380 + Math.cos(ang) * 212),
          ly = Math.round(380 + Math.sin(ang) * 212);
        const n = d.stotrams.length;
        const sub = n ? count(n) : "soon";
        const petal = (
          <>
            <g filter="url(#wc)" className="art-blend">
              <path
                d="M380,380 C300,292 312,140 380,66 C448,140 460,292 380,380 Z"
                fill={d.pigment}
                opacity={n ? 0.7 : 0.38}
                transform={`rotate(${r} 380 380)`}
              />
            </g>
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              fontSize="34"
              lang="sa"
              style={{ fill: "var(--ink)", fontFamily: "var(--font-display)" }}
            >
              {d.sa}
            </text>
            <text
              x={lx}
              y={ly + 24}
              textAnchor="middle"
              fontSize="17"
              fontWeight={500}
              style={{
                fill: "var(--ink-muted)",
                fontFamily: "var(--font-sans)",
              }}
            >
              {sub}
            </text>
          </>
        );
        return n ? (
          <a key={d.id} href={`#${d.id}`} aria-label={`${d.en}, ${sub}`}>
            {petal}
          </a>
        ) : (
          <g key={d.id} aria-label={`${d.en}, coming soon`} role="img">
            {petal}
          </g>
        );
      })}
      <g aria-hidden="true">
        <circle
          cx="380"
          cy="380"
          r="56"
          fill="#E9B44C"
          opacity={0.5}
          filter="url(#glow)"
        />
        <circle
          cx="380"
          cy="380"
          r="10"
          opacity={0.9}
          filter="url(#soft)"
          style={{ fill: "var(--art-core-soft)" }}
        />
      </g>
    </svg>
  );
}

function Arcade({ deities }: { deities: (Deity & { stotrams: Stotram[] })[] }) {
  const { arch, pillar } = arcade();
  return (
    <section
      id="deities"
      aria-labelledby="deities-title"
      className="mx-auto w-full max-w-6xl scroll-mt-4 px-4 pt-6 pb-24 sm:px-6"
    >
      <h2
        id="deities-title"
        className="mb-8 font-display text-[2.5rem] font-normal"
      >
        Choose a deity
      </h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-x-1 gap-y-6">
        {deities.map((d) => {
          const n = d.stotrams.length;
          const sub = n ? count(n) : "Being painted";
          const inner = (
            <>
              <svg
                aria-hidden="true"
                viewBox="0 0 200 380"
                className="absolute inset-0 h-full w-full"
              >
                <g clipPath="url(#archclip)">
                  <rect
                    width="200"
                    height="380"
                    style={{ fill: "var(--bg-raised)" }}
                  />
                  <g filter="url(#bleed)" className="art-blend">
                    <ellipse
                      cx="100"
                      cy="180"
                      rx="100"
                      ry="150"
                      fill={d.pigment}
                      opacity={0.72}
                    />
                  </g>
                  <PanelMotif deity={d.id} pigment={d.pigment} />
                </g>
                <path
                  d="M0,4 L200,4 M0,10 L200,10"
                  strokeWidth={0.8}
                  opacity={0.7}
                  style={{ stroke: "var(--gold)" }}
                />
                <g
                  fill="none"
                  strokeWidth={0.9}
                  opacity={0.75}
                  style={{ stroke: "var(--gold)" }}
                >
                  <circle cx="34" cy="46" r="10" />
                  <circle cx="34" cy="46" r="4" />
                  <circle cx="166" cy="46" r="10" />
                  <circle cx="166" cy="46" r="4" />
                </g>
                <path
                  d={arch}
                  fill="none"
                  strokeWidth={n ? 1.8 : 1.1}
                  strokeLinejoin="round"
                  style={{ stroke: "var(--gold)" }}
                />
                <g
                  strokeWidth={0.7}
                  strokeLinejoin="round"
                  style={{ fill: "var(--bg)", stroke: "var(--gold)" }}
                >
                  <path d={pillar} />
                  <path d={pillar} transform="translate(180 0)" />
                </g>
              </svg>
              <span
                lang="sa"
                className="relative font-display text-[2.4rem] leading-none"
              >
                {d.sa}
              </span>
              <span className="relative text-lg font-bold">{d.en}</span>
              <span className="relative text-[0.95rem] text-ink-muted">
                {sub}
              </span>
            </>
          );
          const cls =
            "relative flex aspect-[200/380] flex-col justify-end px-[30px] pb-7";
          return (
            <li key={d.id}>
              {n ? (
                <a
                  href={`#${d.id}`}
                  aria-label={`${d.en}, ${sub}`}
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <div className={`${cls} opacity-60`}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
      {/* The plinth the pillars stand on: one fine line with a lotus-petal moulding */}
      <svg aria-hidden="true" width="100%" height="16" className="-mt-px block">
        <line
          x1="0"
          y1="0.7"
          x2="100%"
          y2="0.7"
          strokeWidth={1.2}
          style={{ stroke: "var(--gold)" }}
        />
        <rect x="0" y="2" width="100%" height="8" fill="url(#lotusMould)" />
        <line
          x1="0"
          y1="12"
          x2="100%"
          y2="12"
          strokeWidth={0.5}
          opacity={0.6}
          style={{ stroke: "var(--gold)" }}
        />
      </svg>
    </section>
  );
}

const BANNER_LABEL: Partial<Record<Deity["id"], string>> = {
  shiva:
    "Abstract night: a ring of fire-light, the Gaṅgā falling as a stream of pale light, three strokes of ash, an ember for the third eye and a thin crescent",
  vishnu:
    "Abstract: the discus as a turning wheel of light over the waves of the cosmic ocean",
};

// A deity's section is sized so its banner, header and every tile fit one laptop screen: a low banner strip, a
// one-row header, and plain text tiles (Sanskrit name, English name, one-line tagline). No art per stotram.
function DeitySection({
  deity: d,
  stotrams,
}: {
  deity: Deity;
  stotrams: Stotram[];
}) {
  const banner = BANNER_LABEL[d.id];
  return (
    <section
      id={d.id}
      aria-labelledby={`${d.id}-title`}
      className="scroll-mt-4 pb-16"
    >
      {banner && (
        <div className="relative h-[clamp(110px,12vw,160px)] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
          <DeityBanner deity={d.id} label={banner} />
        </div>
      )}
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pt-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p
            lang="sa"
            className="font-display text-[clamp(3rem,5vw,4.25rem)] leading-none"
            style={{ color: d.accent }}
          >
            {d.sa}
          </p>
          <div className="flex flex-col gap-0.5">
            <h2
              id={`${d.id}-title`}
              className="font-display text-[1.9rem] font-normal leading-tight"
            >
              {d.en}
            </h2>
            <p className="text-[1.05rem] text-ink-muted">
              {d.line}{" "}
              <span className="whitespace-nowrap text-ink-faint">
                · {count(stotrams.length)}
              </span>
            </p>
          </div>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stotrams.map((s) => (
            <li key={s.id}>
              <Link
                href={`/stotram/${s.id}`}
                className="flex h-full flex-col gap-0.5 rounded-[22px_6px_22px_6px] border border-line bg-bg-raised px-5 py-3.5 transition-colors hover:border-gold"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span
                    lang="sa"
                    className="truncate font-sanskrit text-[1.2rem] leading-snug text-gold-text"
                  >
                    {s.title.sa}
                  </span>
                  <span className="shrink-0 text-[0.8rem] text-ink-faint">
                    {s.verses.length}{" "}
                    {s.verses.length === 1 ? "verse" : "verses"}
                  </span>
                </span>
                <span className="truncate text-[1rem] font-bold">
                  {s.title.en}
                </span>
                <span className="truncate text-[0.95rem] text-ink-muted">
                  {(s.tagline ?? s.summary).en}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
