import type { CSSProperties } from "react";
import type { DeityId } from "@/lib/deities";
import { FIRE_DASH, TRAILS, spokes } from "@/lib/art";

// Abstract, spiritual deity art: light, glow, texture and gesture, never drawn figures (EDITORIAL_GUIDE "Visual
// direction"). Colours are CSS variables so the same art reads as paint on paper (light) and light at night (dark).

const s = (stroke: string): CSSProperties => ({ stroke });
const fl = (fill: string): CSSProperties => ({ fill });
const ASH = "var(--art-ash)";
const CORE = "var(--art-core)";
const CORE_SOFT = "var(--art-core-soft)";
const FIRE = "var(--art-fire)";
const MOON = "var(--art-moon)";
const LINE = "var(--art-line)";

/** Wash of pigment that blends as paint (light) or light (dark). */
function Wash({ filter = "wc", children }: { filter?: "wc" | "bleed"; children: React.ReactNode }) {
  return (
    <g filter={`url(#${filter})`} className="art-blend">
      {children}
    </g>
  );
}

/** The image inside a deity's arch panel (viewBox 200×380). */
export function PanelMotif({ deity, pigment }: { deity: DeityId; pigment: string }) {
  switch (deity) {
    case "shiva":
      return (
        <>
          <path d="M104,100 A26,26 0 1 1 76,130" fill="none" strokeWidth={5} opacity={0.5} filter="url(#glow)" style={s(LINE)} />
          <path d="M104,100 A26,26 0 1 1 76,130" fill="none" strokeWidth={1.6} opacity={0.9} strokeLinecap="round" style={s(LINE)} />
          <g filter="url(#ash)" strokeWidth={10} strokeLinecap="round" opacity={0.75} style={s(ASH)}>
            <path d="M30,178 C70,172 130,172 170,178" />
            <path d="M26,198 C70,192 130,192 174,198" />
            <path d="M30,218 C70,212 130,212 170,218" />
          </g>
          <ellipse cx="100" cy="198" rx="10" ry="26" fill="#F28C38" opacity={0.8} filter="url(#glow)" />
          <ellipse cx="100" cy="198" rx="2.5" ry="9" filter="url(#soft)" style={fl(CORE)} />
        </>
      );
    case "vishnu":
      return (
        <>
          <Wash>
            <circle cx="100" cy="128" r="50" fill="#E9B44C" opacity={0.32} />
          </Wash>
          <circle cx="100" cy="128" r="34" fill="none" strokeWidth={10} opacity={0.2} filter="url(#glow)" style={s(FIRE)} />
          <circle cx="100" cy="128" r="34" fill="none" strokeWidth={1.6} strokeDasharray="7 5" strokeLinecap="round" opacity={0.85} filter="url(#soft)" style={s(CORE)} />
          <path d={spokes(100, 128, 8, 27, 8)} strokeWidth={0.9} strokeLinecap="round" opacity={0.4} filter="url(#soft)" style={s(CORE)} />
          <circle cx="100" cy="128" r="4" filter="url(#soft)" style={fl(CORE_SOFT)} />
          <g filter="url(#ash)" fill="none" stroke="#7FC6BE" strokeLinecap="round" opacity={0.7}>
            <path d="M28,232 C52,218 76,246 100,232 C124,218 148,246 172,232" strokeWidth={9} />
            <path d="M24,252 C50,238 74,266 100,252 C126,238 150,266 176,252" strokeWidth={8} />
            <path d="M30,272 C54,258 78,286 100,272 C122,258 146,286 170,272" strokeWidth={7} />
          </g>
        </>
      );
    case "devi":
      return (
        <>
          <Wash>
            <path d="M100,96 L152,200 L48,200 Z" fill="#C9303A" opacity={0.55} />
            <path d="M100,240 L152,136 L48,136 Z" fill="#E0A33A" opacity={0.3} />
          </Wash>
          <circle cx="100" cy="168" r="40" fill="none" strokeWidth={1.2} strokeDasharray="2 6" strokeLinecap="round" opacity={0.6} filter="url(#soft)" style={s(FIRE)} />
          <ellipse cx="100" cy="168" rx="14" ry="14" fill="#F28C38" opacity={0.8} filter="url(#glow)" />
          <circle cx="100" cy="168" r="3.5" filter="url(#soft)" style={fl(CORE)} />
        </>
      );
    case "ganesha":
      return (
        <>
          <Wash>
            <ellipse cx="100" cy="160" rx="70" ry="80" fill="#E0A33A" opacity={0.45} />
          </Wash>
          <path
            d="M132,108 C100,90 64,118 74,154 C82,184 126,182 126,152 C126,130 102,128 98,146"
            fill="none"
            strokeWidth={9}
            strokeLinecap="round"
            opacity={0.75}
            filter="url(#ash)"
            style={s(ASH)}
          />
          <ellipse cx="100" cy="214" rx="9" ry="20" fill="#DE6228" opacity={0.8} filter="url(#glow)" />
          <ellipse cx="100" cy="214" rx="2.5" ry="8" filter="url(#soft)" style={fl(CORE)} />
        </>
      );
    case "hanuman":
      return (
        <>
          <Wash>
            <ellipse cx="96" cy="176" rx="80" ry="96" fill="#DE6228" opacity={0.45} />
          </Wash>
          <circle cx="136" cy="104" r="22" fill="#F28C38" opacity={0.75} filter="url(#glow)" />
          <circle cx="136" cy="104" r="7" filter="url(#soft)" style={fl(CORE)} />
          <g filter="url(#ash)" fill="none" strokeLinecap="round" style={s(ASH)}>
            <path d="M38,262 C58,182 96,138 124,116" strokeWidth={10} opacity={0.75} />
            <path d="M54,268 C76,196 108,152 128,128" strokeWidth={4} opacity={0.5} />
          </g>
        </>
      );
    case "krishna":
      return (
        <>
          <Wash>
            <ellipse cx="100" cy="150" rx="72" ry="96" fill="#2F77AA" opacity={0.55} />
            <ellipse cx="100" cy="138" rx="30" ry="42" fill="#1A9090" opacity={0.6} />
            <ellipse cx="100" cy="142" rx="18" ry="25" fill="#E0A33A" opacity={0.5} />
          </Wash>
          <ellipse cx="100" cy="145" rx="9" ry="12" fill={pigment} opacity={0.95} filter="url(#glow)" />
          <path d="M40,236 L160,200" strokeWidth={6} opacity={0.22} filter="url(#glow)" style={s("var(--gold)")} />
          <path d="M40,236 L160,200" strokeWidth={1.8} strokeLinecap="round" opacity={0.9} filter="url(#soft)" style={s(CORE)} />
          <g opacity={0.8} style={fl(CORE_SOFT)}>
            <circle cx="118" cy="212.6" r="1.3" />
            <circle cx="128" cy="209.6" r="1.3" />
            <circle cx="138" cy="206.6" r="1.3" />
          </g>
        </>
      );
    case "nature":
      // The dark before the first dawn: a few stars, a low sun on a thin horizon of light, layers of earth.
      return (
        <>
          <Wash>
            <ellipse cx="100" cy="230" rx="86" ry="70" fill="#3E7A3A" opacity={0.5} />
            <ellipse cx="100" cy="120" rx="70" ry="60" fill="#26306A" opacity={0.45} />
          </Wash>
          <g opacity={0.8} style={fl(CORE_SOFT)}>
            <circle cx="58" cy="96" r="1.4" />
            <circle cx="122" cy="78" r="1.1" />
            <circle cx="146" cy="118" r="1.5" />
            <circle cx="84" cy="132" r="1" />
            <circle cx="104" cy="104" r="1.2" />
          </g>
          <path d="M70,206 a30,30 0 0 1 60,0" fill="#E0A33A" opacity={0.7} filter="url(#glow)" />
          <path d="M76,206 a24,24 0 0 1 48,0" fill="none" strokeWidth={1.6} strokeLinecap="round" opacity={0.9} filter="url(#soft)" style={s(CORE)} />
          <path d="M24,206 L176,206" strokeWidth={1.2} strokeLinecap="round" opacity={0.8} filter="url(#soft)" style={s(CORE)} />
          <g filter="url(#ash)" fill="none" stroke="#9CC46B" strokeLinecap="round" opacity={0.7}>
            <path d="M26,232 C60,220 96,240 130,228 C150,222 164,226 176,230" strokeWidth={9} />
            <path d="M30,254 C62,244 100,262 136,250 C154,244 166,248 172,252" strokeWidth={7} />
          </g>
        </>
      );
  }
}

/** The wide banner opening a deity's section (viewBox 1400×560). */
export function DeityBanner({ deity, label }: { deity: DeityId; label: string }) {
  return (
    <svg viewBox="0 0 1400 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="absolute inset-0 h-full w-full">
      {deity === "shiva" ? <ShivaBannerArt /> : deity === "vishnu" ? <VishnuBannerArt /> : deity === "nature" ? <NatureBannerArt /> : null}
    </svg>
  );
}

function ShivaBannerArt() {
  return (
    <>
      <g fill="none" style={s("var(--gold)")}>
        {TRAILS.map((t) => (
          <circle key={t.r} cx="1180" cy="60" r={t.r} strokeWidth={t.w} strokeDasharray={t.dash} opacity={t.o} />
        ))}
      </g>
      <Wash filter="bleed">
        <ellipse cx="700" cy="300" rx="560" ry="260" fill="#3A5BA0" opacity={0.5} />
        <ellipse cx="700" cy="250" rx="180" ry="150" fill="#D2531B" opacity={0.3} />
      </Wash>
      <g transform="translate(700 260)">
        <circle r="210" fill="none" stroke="#F28C38" strokeWidth={16} opacity={0.18} filter="url(#glow)" />
        <circle r="210" fill="none" strokeWidth={2.5} strokeDasharray={FIRE_DASH} strokeLinecap="round" opacity={0.55} filter="url(#soft)" style={s(FIRE)} />
        <circle r="222" fill="none" strokeWidth={1} strokeDasharray="2 14" opacity={0.4} style={s(FIRE)} />
      </g>
      <path d="M610,-20 C560,120 690,200 640,330 C600,430 700,500 660,600" fill="none" strokeWidth={70} opacity={0.22} filter="url(#haze)" style={s("var(--art-ganga)")} />
      <g fill="none" strokeLinecap="round" opacity={0.32} style={s(MOON)}>
        <path d="M600,-20 C550,120 680,200 630,330 C590,430 690,500 650,600" strokeWidth={0.8} />
        <path d="M616,-20 C566,120 696,200 646,330 C606,430 706,500 666,600" strokeWidth={0.6} />
        <path d="M628,-20 C578,120 708,200 658,330 C618,430 718,500 678,600" strokeWidth={1} />
        <path d="M592,-20 C542,120 672,200 622,330 C582,430 682,500 642,600" strokeWidth={0.5} />
      </g>
      <g filter="url(#ash)" strokeLinecap="round" opacity={0.8} style={s(ASH)}>
        <path d="M470,226 C580,214 820,214 930,226" strokeWidth={22} />
        <path d="M455,268 C580,256 820,256 945,268" strokeWidth={22} />
        <path d="M470,310 C580,298 820,298 930,310" strokeWidth={22} />
      </g>
      <ellipse cx="700" cy="268" rx="26" ry="60" fill="#F28C38" opacity={0.75} filter="url(#glow)" />
      <ellipse cx="700" cy="268" rx="5" ry="20" opacity={0.95} filter="url(#soft)" style={fl(CORE)} />
      <path d="M1010,140 A64,64 0 1 1 948,214" fill="none" strokeWidth={10} opacity={0.35} filter="url(#glow)" style={s(LINE)} />
      <path d="M1010,140 A64,64 0 1 1 948,214" fill="none" strokeWidth={2.4} strokeLinecap="round" opacity={0.9} style={s(LINE)} />
    </>
  );
}

function VishnuBannerArt() {
  return (
    <>
      <Wash filter="bleed">
        <ellipse cx="700" cy="300" rx="560" ry="260" fill="#0E6E6E" opacity={0.5} />
        <ellipse cx="760" cy="250" rx="240" ry="190" fill="#D9962B" opacity={0.35} />
      </Wash>
      <circle cx="700" cy="250" r="190" fill="none" strokeWidth={16} opacity={0.16} filter="url(#glow)" style={s(FIRE)} />
      <circle cx="700" cy="250" r="190" fill="none" strokeWidth={2.2} strokeDasharray="18 10 4 10" strokeLinecap="round" opacity={0.6} filter="url(#soft)" style={s(CORE)} />
      <circle cx="700" cy="250" r="170" fill="none" strokeWidth={1} strokeDasharray="2 9" opacity={0.45} style={s(CORE)} />
      <path d={spokes(700, 250, 46, 160, 16)} strokeWidth={1.1} strokeLinecap="round" opacity={0.25} filter="url(#soft)" style={s(CORE)} />
      <circle cx="700" cy="250" r="30" fill="#E9B44C" opacity={0.6} filter="url(#glow)" />
      <circle cx="700" cy="250" r="7" filter="url(#soft)" style={fl(CORE_SOFT)} />
      <g filter="url(#ash)" fill="none" stroke="#7FC6BE" strokeLinecap="round" opacity={0.6}>
        <path d="M300,470 C380,440 460,500 540,470 C620,440 700,500 780,470 C860,440 940,500 1020,470 C1060,455 1090,460 1110,470" strokeWidth={16} />
        <path d="M270,510 C350,480 430,540 510,510 C590,480 670,540 750,510 C830,480 910,540 990,510 C1040,492 1090,500 1130,510" strokeWidth={13} />
        <path d="M320,548 C400,518 480,578 560,548 C640,518 720,578 800,548 C880,518 960,578 1040,548" strokeWidth={10} />
      </g>
    </>
  );
}

const STARS: [number, number, number][] = [
  [330, 150, 1.8], [470, 110, 1.3], [560, 200, 1.1], [690, 120, 2], [800, 190, 1.2], [910, 100, 1.6], [1040, 170, 1.3], [400, 260, 1], [980, 260, 1.2], [1120, 130, 1.4],
];

function NatureBannerArt() {
  return (
    <>
      <Wash filter="bleed">
        <ellipse cx="700" cy="260" rx="580" ry="240" fill="#26306A" opacity={0.55} />
        <ellipse cx="720" cy="470" rx="520" ry="140" fill="#3E7A3A" opacity={0.5} />
        <ellipse cx="720" cy="400" rx="260" ry="90" fill="#E0A33A" opacity={0.35} />
      </Wash>
      <g opacity={0.75} style={fl(CORE_SOFT)}>
        {STARS.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
      <path d="M220,400 L1180,400" strokeWidth={12} opacity={0.18} filter="url(#glow)" style={s(CORE)} />
      <path d="M220,400 L1180,400" strokeWidth={1.8} strokeLinecap="round" opacity={0.75} filter="url(#soft)" style={s(CORE)} />
      <g filter="url(#ash)" fill="none" stroke="#9CC46B" strokeLinecap="round" opacity={0.6}>
        <path d="M260,448 C400,424 540,470 700,444 C840,422 980,460 1160,438" strokeWidth={16} />
        <path d="M230,494 C380,472 520,512 700,488 C860,468 1000,504 1170,484" strokeWidth={13} />
      </g>
    </>
  );
}

/** Faint art behind a stotram page header: the image is centred in the right part of the header and fades to
 * nothing before every edge (closest-side mask), so it never ends in a hard line. */
export function HeaderArt({ deity }: { deity: DeityId }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="740 -60 600 400"
      preserveAspectRatio="xMidYMid meet"
      className="pointer-events-none absolute inset-y-0 right-0 h-full w-[56%] opacity-55 [mask-image:radial-gradient(closest-side,black_40%,transparent)]"
    >
      <Wash filter="bleed">
        <ellipse cx="1000" cy="160" rx="520" ry="200" fill={deity === "vishnu" ? "#0E6E6E" : deity === "nature" ? "#26306A" : "#3A5BA0"} opacity={0.5} />
        <ellipse cx="1040" cy="130" rx="160" ry="120" fill={deity === "vishnu" ? "#D9962B" : deity === "nature" ? "#3E7A3A" : "#D2531B"} opacity={0.3} />
      </Wash>
      {deity === "nature" ? (
        <>
          <g opacity={0.75} style={fl(CORE_SOFT)}>
            <circle cx="900" cy="40" r="1.6" />
            <circle cx="980" cy="10" r="1.2" />
            <circle cx="1090" cy="50" r="1.8" />
            <circle cx="1160" cy="20" r="1.2" />
            <circle cx="1020" cy="80" r="1" />
          </g>
          <ellipse cx="1040" cy="170" rx="90" ry="40" fill="#E0A33A" opacity={0.45} filter="url(#glow)" />
          <path d="M860,170 L1220,170" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} filter="url(#soft)" style={s(CORE)} />
          <g filter="url(#ash)" fill="none" stroke="#9CC46B" strokeLinecap="round" opacity={0.6}>
            <path d="M880,200 C960,188 1040,212 1120,196 C1160,190 1190,194 1210,198" strokeWidth={14} />
            <path d="M890,234 C970,222 1050,246 1130,230 C1170,224 1196,228 1214,232" strokeWidth={11} />
          </g>
        </>
      ) : deity === "vishnu" ? (
        <>
          <circle cx="1040" cy="140" r="150" fill="none" strokeWidth={14} opacity={0.18} filter="url(#glow)" style={s(FIRE)} />
          <circle cx="1040" cy="140" r="150" fill="none" strokeWidth={2} strokeDasharray="14 10 5 12" strokeLinecap="round" opacity={0.5} filter="url(#soft)" style={s(CORE)} />
          <path d={spokes(1040, 140, 30, 128, 16)} strokeWidth={1} opacity={0.25} filter="url(#soft)" style={s(CORE)} />
          <circle cx="1040" cy="140" r="22" fill="#E9B44C" opacity={0.6} filter="url(#glow)" />
        </>
      ) : (
        <>
          <circle cx="1040" cy="140" r="150" fill="none" stroke="#F28C38" strokeWidth={14} opacity={0.18} filter="url(#glow)" />
          <circle cx="1040" cy="140" r="150" fill="none" strokeWidth={2} strokeDasharray="14 10 5 12 5 12" strokeLinecap="round" opacity={0.5} filter="url(#soft)" style={s(FIRE)} />
          <path d="M960,-20 C920,80 1020,140 990,220 C970,280 1010,300 1000,340" fill="none" strokeWidth={56} opacity={0.2} filter="url(#haze)" style={s("var(--art-ganga)")} />
          <g filter="url(#ash)" strokeLinecap="round" opacity={0.75} style={s(ASH)}>
            <path d="M900,110 C980,102 1100,102 1180,110" strokeWidth={16} />
            <path d="M890,140 C980,132 1100,132 1190,140" strokeWidth={16} />
            <path d="M900,170 C980,162 1100,162 1180,170" strokeWidth={16} />
          </g>
          <ellipse cx="1040" cy="140" rx="18" ry="44" fill="#F28C38" opacity={0.75} filter="url(#glow)" />
        </>
      )}
    </svg>
  );
}
