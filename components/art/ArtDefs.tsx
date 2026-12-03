import { arcade } from "@/lib/art";

// One set of SVG filters, patterns and clips for the whole page, referenced by id from every painted element.
// Colours come from CSS variables so the same art works on the light paper and the dark night theme.
export function ArtDefs() {
  const { clip } = arcade();
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <filter id="wc" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves={4} seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={30} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation={1.4} />
        </filter>
        <filter id="bleed" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={70} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation={9} />
        </filter>
        <filter id="ash" x="-10%" y="-60%" width="120%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.55" numOctaves={2} seed={3} result="t" />
          <feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.4 -0.7" result="a" />
          <feComposite in="SourceGraphic" in2="a" operator="in" result="c" />
          <feDisplacementMap in="c" in2="t" scale={9} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation={0.6} />
        </filter>
        <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation={10} />
        </filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={2.2} />
        </filter>
        <filter id="haze" x="-40%" y="-20%" width="180%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.004" numOctaves={3} seed={12} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={40} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation={7} />
        </filter>
        <filter id="grain-light">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={6} />
          <feColorMatrix values="0 0 0 0 0.35 0 0 0 0 0.28 0 0 0 0 0.18 0 0 0 0.08 0" />
        </filter>
        <filter id="grain-dark">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={6} />
          <feColorMatrix values="0 0 0 0 0.95 0 0 0 0 0.9 0 0 0 0 0.8 0 0 0 0.06 0" />
        </filter>
        <clipPath id="archclip" clipPathUnits="userSpaceOnUse">
          <path d={clip} />
        </clipPath>
        <linearGradient id="kfade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="920">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="1" />
        </linearGradient>
        <mask id="kmask" maskUnits="userSpaceOnUse" x="0" y="0" width="200" height="100000">
          <rect x="0" y="0" width="200" height="100000" fill="url(#kfade)" />
        </mask>
        {/* Kolam chain: thin interlaced zigzag with side loops and a dot per diamond */}
        <pattern id="edgeTile" width="56" height="34" patternUnits="userSpaceOnUse">
          <g fill="none" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--gold)" }}>
            <path d="M28,0 L37,10 A7,7 0 1 1 37,24 L28,34" />
            <path d="M28,0 L19,10 A7,7 0 1 0 19,24 L28,34" />
          </g>
          <circle cx="28" cy="17" r="1.8" style={{ fill: "var(--gold)" }} />
        </pattern>
        <pattern id="lotusMould" width="12" height="8" patternUnits="userSpaceOnUse">
          <path d="M0.5,0.5 Q6,9 11.5,0.5" fill="none" strokeWidth={0.7} opacity={0.8} style={{ stroke: "var(--gold)" }} />
        </pattern>
      </defs>
    </svg>
  );
}

/** The gold kolam chain down the left and right page edges, fading out towards the top. Hidden on phones. */
export function KolamEdges() {
  return (
    <>
      {["left-0", "right-0 -scale-x-100"].map((side) => (
        <svg
          key={side}
          aria-hidden="true"
          width="56"
          height="100%"
          className={`pointer-events-none absolute top-0 bottom-0 z-0 hidden min-[760px]:block print:hidden ${side}`}
        >
          <g mask="url(#kmask)">
            <rect x="0" y="34" width="56" height="100%" fill="url(#edgeTile)" />
            <g strokeWidth={1.5} strokeLinecap="round" style={{ stroke: "var(--gold)" }}>
              <line x1="14" y1="8" x2="42" y2="8" />
              <line x1="14" y1="16" x2="42" y2="16" />
              <line x1="14" y1="24" x2="42" y2="24" />
            </g>
          </g>
        </svg>
      ))}
    </>
  );
}

/** Paper grain over the whole page (dark fibres on paper, light speckle at night). */
export function Grain() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full print:hidden">
      <rect width="100%" height="100%" filter="url(#grain-light)" className="dark:hidden" />
      <rect width="100%" height="100%" filter="url(#grain-dark)" className="hidden dark:block" />
    </svg>
  );
}
