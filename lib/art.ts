// Geometry for the temple-architecture art (front page and stotram pages): the alpana around the lotus, the cusped
// arch and temple pillar of each deity panel, and the rings used by the abstract deity art. Pure functions, computed
// at build time; the SVG is server-rendered. Visual rules: docs/EDITORIAL_GUIDE.md, "Visual direction".

const f = (n: number) => n.toFixed(1);

/** The alpana mandala drawn in fine lines around the lotus (viewBox 760×760, centre 380). */
export function alpana() {
  const C = 380;
  const pt = (r: number, a: number) => [C + Math.cos(a) * r, C + Math.sin(a) * r];
  let scallop = "",
    petals = "",
    dots = "",
    inner = "";
  for (let i = 0; i < 24; i++) {
    const a1 = (i / 24) * 2 * Math.PI,
      a2 = ((i + 1) / 24) * 2 * Math.PI;
    const p1 = pt(318, a1),
      p2 = pt(318, a2),
      c = pt(346, (a1 + a2) / 2);
    scallop += `M${f(p1[0])},${f(p1[1])} Q${f(c[0])},${f(c[1])} ${f(p2[0])},${f(p2[1])} `;
  }
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * 2 * Math.PI,
      w = 0.055;
    const b1 = pt(344, a - w),
      b2 = pt(344, a + w),
      tip = pt(370, a),
      c1 = pt(360, a - w * 0.9),
      c2 = pt(360, a + w * 0.9);
    petals += `M${f(b1[0])},${f(b1[1])} Q${f(c1[0])},${f(c1[1])} ${f(tip[0])},${f(tip[1])} Q${f(c2[0])},${f(c2[1])} ${f(b2[0])},${f(b2[1])} `;
  }
  for (let i = 0; i < 60; i++) {
    const p = pt(378, (i / 60) * 2 * Math.PI);
    dots += `M${f(p[0] - 1.8)},${f(p[1])} a1.8,1.8 0 1 0 3.6,0 a1.8,1.8 0 1 0 -3.6,0 `;
  }
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 2 * Math.PI,
      w = 0.14;
    const b1 = pt(74, a - w),
      b2 = pt(74, a + w),
      tip = pt(98, a),
      c1 = pt(90, a - w),
      c2 = pt(90, a + w);
    inner += `M${f(b1[0])},${f(b1[1])} Q${f(c1[0])},${f(c1[1])} ${f(tip[0])},${f(tip[1])} Q${f(c2[0])},${f(c2[1])} ${f(b2[0])},${f(b2[1])} `;
  }
  return { scallop: scallop.trim(), petals: petals.trim(), dots: dots.trim(), inner: inner.trim() };
}

/** A deity panel (viewBox 200×380): cusped arch springing from the pillar capitals, its clip, and the pillar. */
export function arcade() {
  const q = (t: number, p0: number, p1: number, p2: number) => (1 - t) * (1 - t) * p0 + 2 * (1 - t) * t * p1 + t * t * p2;
  const left = [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [q(t, 20, 22, 100), q(t, 122, 44, 22)]);
  const right = left
    .slice()
    .reverse()
    .map(([x, y]) => [200 - x, y])
    .slice(1);
  const pts = left.concat(right);
  let lobes = "";
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1],
      [x1, y1] = pts[i];
    const r = Math.hypot(x1 - x0, y1 - y0) * 0.62;
    lobes += ` A${f(r)},${f(r)} 0 0 1 ${f(x1)},${f(y1)}`;
  }
  const arch = `M20,108 L20,122${lobes} L180,108`;
  const clip = `M13.5,380 L13.5,108 L20,108 L20,122${lobes} L180,108 L186.5,108 L186.5,380 Z`;
  // Temple pillar, bottom to top: stepped base, pot foot, faceted shaft with bands and a bud, pot, lotus capital, bracket.
  const pillar = [
    "M0,104 L20,104 L20,108 L0,108 Z",
    "M2,108 L18,108 L18,110 Q17,115 13,115 L7,115 Q3,115 2,110 Z",
    "M4,115 L16,115 Q14.5,122 10,122 Q5.5,122 4,115 Z",
    "M6.5,122 L13.5,122 Q16.5,127 13.5,132 L6.5,132 Q3.5,127 6.5,122 Z",
    "M7.5,132 L12.5,132 L12.5,135 L7.5,135 Z",
    "M6.5,135 L13.5,135 L13.5,346 L6.5,346 Z",
    "M6.5,166 L13.5,166 M6.5,170 L13.5,170 M6.5,312 L13.5,312 M6.5,316 L13.5,316",
    "M8.7,170 L8.7,312 M11.3,170 L11.3,312",
    "M10,174 L12,180 L10,188 L8,180 Z",
    "M7.5,346 L12.5,346 L12.5,349 L7.5,349 Z",
    "M6.5,349 L13.5,349 Q16.5,354 14,358 L6,358 Q3.5,354 6.5,349 Z",
    "M3,358 L17,358 L17,364 L3,364 Z",
    "M1,364 L19,364 L19,370 L1,370 Z",
    "M0,370 L20,370 L20,380 L0,380 Z",
  ].join(" ");
  return { arch, clip, pillar };
}

/** Spokes of a wheel of light (Viṣṇu's discus). */
export function spokes(cx: number, cy: number, r0: number, r1: number, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    return `M${f(cx + r0 * Math.cos(a))},${f(cy + r0 * Math.sin(a))} L${f(cx + r1 * Math.cos(a))},${f(cy + r1 * Math.sin(a))}`;
  }).join(" ");
}

/** Dash pattern for a ring of fire-light. */
export const FIRE_DASH = Array.from({ length: 40 }, (_, i) => (i % 3 === 0 ? "14 10" : "5 12")).join(" ");

/** Star trails around the pole, behind the Śiva banner. */
export const TRAILS = Array.from({ length: 16 }, (_, i) => ({
  r: 60 + i * 34,
  w: i % 4 === 0 ? 1.2 : 0.7,
  dash: ["1 9", "50 16 4 16", "90 20", "3 7"][i % 4],
  o: 0.3 - i * 0.016,
}));
