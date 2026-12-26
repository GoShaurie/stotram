// The cover's banyan: one trunk of fused roots, spreading limbs, leaf dabs, hanging roots, and five prop roots
// that have reached the ground (one per name on the cover). Fixed seed, so the drawing never changes between builds.
// Run through scripts/build-art.mjs; the output is public/art/banyan-light.svg and banyan-dark.svg.
export function banyan() {
  let seed = 41;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const R = (a, b) => a + rnd() * (b - a);
  const f = (n) => n.toFixed(1);
  const TX = 650, GY = 590;
  const PROPS = [110, 290, 465, 855, 1070];
  const W = [26, 17, 11, 7, 4.2, 2.4, 1.3];
  const limb = W.map(() => '');
  const bucket = (w) => { let k = 0; while (k < W.length - 1 && w < (W[k] + W[k + 1]) / 2) k++; return k; };
  const tips = [], hang = [];
  const grow = (x, y, ang, len, w, depth) => {
    const bend = R(-0.3, 0.3);
    const mx = x + Math.cos(ang + bend) * len * 0.5, my = y + Math.sin(ang + bend) * len * 0.5;
    const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    limb[bucket(w)] += 'M' + f(x) + ',' + f(y) + ' Q' + f(mx) + ',' + f(my) + ' ' + f(ex) + ',' + f(ey) + ' ';
    if (depth >= 1 && depth <= 4 && rnd() < 0.8) { const t = R(0.2, 1); hang.push([x + (ex - x) * t, y + (ey - y) * t]); }
    if (depth >= 4) tips.push([ex, ey, depth]);
    if (depth >= 6 || w < 1.2) return;
    const kids = depth === 0 ? 3 : 2;
    for (let i = 0; i < kids; i++) {
      // a banyan's limbs run out sideways: pull each child back toward the horizontal
      const flat = Math.cos(ang) >= 0 ? -0.2 : -Math.PI + 0.2;
      let a = ang + R(-0.7, 0.7);
      const pull = Math.abs(Math.cos(ang)) < 0.55 ? 0.08 : 0.3;
      a = a * (1 - pull) + flat * pull;
      if (Math.sin(a) > 0.12) a = flat;
      if (ex < 70 || ex > 1130) a = -1.57 + R(-0.5, 0.5);
      grow(ex, ey, a, len * R(0.64, 0.82), w * R(0.56, 0.7), depth + 1);
    }
  };
  // crown: big limbs leaving the head of the trunk
  [[-3.0, 205, 21], [-2.72, 185, 19], [-2.3, 150, 16], [-1.9, 120, 15], [-1.57, 110, 14], [-1.24, 120, 15], [-0.84, 150, 16], [-0.42, 185, 19], [-0.14, 205, 21]]
    .forEach(([a, len, w]) => grow(TX + R(-24, 24), 312 + R(-14, 10), a, len * R(0.92, 1.08), w, 0));
  // trunk: a rope of fused roots that splays at the ground
  let trunk = '', trunkLight = '';
  for (let i = 0; i < 13; i++) {
    const t = i / 12 - 0.5;
    const bx = TX + t * 190 + R(-8, 8), tx = TX + t * 62 + R(-6, 6);
    const c1 = bx - t * 120 + R(-10, 10), c2 = tx + R(-22, 22);
    const d = 'M' + f(bx) + ',' + GY + ' C' + f(c1) + ',' + f(GY - 120) + ' ' + f(c2) + ',' + f(GY - 190) + ' ' + f(tx) + ',' + f(300 + R(-20, 10)) + ' ';
    if (i % 3 === 1) trunkLight += d; else trunk += d;
  }
  // leaves: dabs clustered round the outer twigs, in four greens
  const leaf = ['', '', '', ''];
  const dab = (x, y, r, k) => { const rx = r * R(0.8, 1.5), ry = r * R(0.55, 0.9); leaf[k] += 'M' + f(x - rx) + ',' + f(y) + ' a' + f(rx) + ',' + f(ry) + ' 0 1 0 ' + f(2 * rx) + ',0 a' + f(rx) + ',' + f(ry) + ' 0 1 0 ' + f(-2 * rx) + ',0 '; };
  tips.forEach(([x, y, dp]) => {
    const n = dp >= 6 ? 3 : 2, spread = 30;
    for (let i = 0; i < n; i++) {
      const a = R(0, 6.283), d = Math.sqrt(rnd()) * spread;
      const lx = x + Math.cos(a) * d * 1.5, ly = y + Math.sin(a) * d * 0.8 - 6;
      if (ly > 360 || lx < 8 || lx > 1192) continue;
      // light falls from above: pale greens high in a cluster, deep greens beneath
      const up = Math.sin(a) < -0.25, k = up ? (rnd() < 0.55 ? 3 : 2) : (rnd() < 0.6 ? 0 : 1);
      dab(lx, ly, R(8, 15), k);
    }
  });
  // aerial roots: fine threads let down from the limbs, most of them short
  let roots = '', rootsFine = '';
  hang.forEach(([x, y]) => {
    if (y > 390 || Math.abs(x - TX) < 70) return;
    const len = rnd() < 0.2 ? R(150, 230) : R(40, 130), ey = Math.min(y + len, GY - 14);
    const d = 'M' + f(x) + ',' + f(y) + ' C' + f(x + R(-5, 5)) + ',' + f(y + (ey - y) * 0.4) + ' ' + f(x + R(-6, 6)) + ',' + f(y + (ey - y) * 0.75) + ' ' + f(x + R(-4, 4)) + ',' + f(ey) + ' ';
    if (rnd() < 0.35) roots += d; else rootsFine += d;
  });
  // prop roots: a few strands twisted together that have reached the earth and become a trunk
  const props = PROPS.map((px) => {
    const top = 250 + R(-20, 20);
    let d = '';
    for (let j = 0; j < 6; j++) {
      const o = (j - 2.5) * 4.5, sw = R(-14, 14);
      d += 'M' + f(px + o * 0.4 + R(-8, 8)) + ',' + f(top - R(0, 60)) + ' C' + f(px - o + sw) + ',' + f(top + 90) + ' ' + f(px + o * 1.2 - sw) + ',' + f(GY - 130) + ' ' + f(px + o * 2.6 + R(-3, 3)) + ',' + GY + ' ';
    }
    const glow = 'M' + f(px - 7) + ',' + f(top + 30) + ' L' + f(px + 7) + ',' + (GY - 4);
    return { x: px, d, glow };
  });
  return { limb, W, trunk, trunkLight, leaf, roots, rootsFine, props, PROPS, TX, GY };
}
