// The cover's spiral galaxy, drawn face-on from a fixed seed (the page tilts and turns it with CSS).
// Run through scripts/build-art.mjs; the output is public/art/galaxy.svg.
export function galaxy() {
  let seed = 97;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const g = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.2;
  const f = (n) => n.toFixed(1);
  const mk = (list) => list.map(([fill, o]) => ({ fill, o, d: '' }));
  const dotTo = (B) => (x, y, r, k) => { B[k].d += 'M' + f(x - r) + ',' + f(y) + 'a' + f(r) + ',' + f(r) + ' 0 1 0 ' + f(2 * r) + ',0a' + f(r) + ',' + f(r) + ' 0 1 0 ' + f(-2 * r) + ',0'; };
  const stars = mk([['#FFE9B8', 0.95], ['#F4ECDB', 0.9], ['#CFDcFF', 0.9], ['#9DB8FF', 0.9]]);
  const haze = mk([['#FFDDA0', 0.5], ['#AFC2FF', 0.34], ['#7F9CF0', 0.3]]);
  const knots = mk([['#FF8FA6', 0.75], ['#8FD0FF', 0.7]]);
  const dust = mk([['#020207', 0.5]]);
  const S = dotTo(stars), Hz = dotTo(haze), K = dotTo(knots), D = dotTo(dust);
  const at = (r, a) => [380 + Math.cos(a) * r, 380 + Math.sin(a) * r];
  const OFF = [0, Math.PI, Math.PI * 0.52, Math.PI * 1.52];
  // a log spiral whose arms wobble and fray a little, as real arms do
  const armR = (th, arm) => 34 * Math.exp(0.33 * th) * (1 + 0.07 * Math.sin(th * 2.3 + arm * 1.7));
  // bulge and short bar: old warm stars packed at the heart
  for (let i = 0; i < 900; i++) { const r = Math.abs(g()) * 34, a = rnd() * 6.283; S(380 + Math.cos(a) * r * 1.5, 380 + Math.sin(a) * r * 0.85, 0.35 + rnd() * 0.6, rnd() < 0.85 ? 0 : 1); }
  for (let i = 0; i < 160; i++) { const r = Math.abs(g()) * 46, a = rnd() * 6.283; Hz(380 + Math.cos(a) * r * 1.5, 380 + Math.sin(a) * r * 0.9, 5 + rnd() * 9, 0); }
  for (let arm = 0; arm < 4; arm++) {
    const main = arm < 2, n = main ? 1900 : 800;
    for (let i = 0; i < n; i++) {
      const t = Math.pow(rnd(), 0.85), th = 0.3 + t * 6.3;
      // most stars hug the arm; a long tail spills into the gaps
      const spread = (rnd() < 0.72 ? 1 : 3.2) * (5 + t * 17);
      const p = at(armR(th, arm) + g() * spread, th + OFF[arm] + g() * 0.07);
      const c = rnd();
      S(p[0], p[1], 0.3 + Math.pow(rnd(), 4) * 1.3, t < 0.2 ? (c < 0.75 ? 0 : 1) : c < 0.45 ? 1 : c < 0.8 ? 2 : 3);
    }
    // unresolved starlight: soft blobs that become the glow of the arm
    for (let i = 0; i < (main ? 420 : 150); i++) {
      const t = Math.pow(rnd(), 0.9), th = 0.3 + t * 6.1;
      const p = at(armR(th, arm) + g() * (6 + t * 12), th + OFF[arm] + g() * 0.05);
      Hz(p[0], p[1], (main ? 5 : 3.5) + rnd() * 8 * (1 - t * 0.5), t < 0.25 ? 0 : rnd() < 0.6 ? 1 : 2);
    }
    // star-forming knots: pink gas and blue young clusters strung along the arm
    for (let i = 0; i < (main ? 34 : 12); i++) {
      const th = 1.2 + rnd() * 5, p = at(armR(th, arm) + g() * 6, th + OFF[arm] + g() * 0.03);
      K(p[0], p[1], 1.6 + rnd() * 2.6, rnd() < 0.55 ? 0 : 1);
    }
    // dust: dark patches riding the inner edge of each arm
    for (let i = 0; i < (main ? 170 : 60); i++) {
      const th = 0.7 + rnd() * 5.4, p = at(armR(th, arm) * (0.86 + g() * 0.025), th + OFF[arm] + g() * 0.04);
      D(p[0], p[1], 2 + rnd() * 5, 0);
    }
  }
  // the thin disc: faint stars everywhere, fading with distance
  for (let i = 0; i < 1500; i++) { const p = at(-Math.log(1 - rnd() * 0.93) * 105, rnd() * 6.283); S(p[0], p[1], 0.28 + rnd() * 0.4, rnd() < 0.6 ? 1 : 2); }
  const tint = [[2.2, 0, '#4F74C4'], [3.7, 0, '#C9303A'], [2.9, 1, '#1A9090'], [4.6, 1, '#DE6228'], [5.4, 0, '#2F77AA']].map(([th, arm, fill]) => { const p = at(armR(th, arm), th + OFF[arm]); return { x: f(p[0]), y: f(p[1]), fill }; });
  return { stars, haze, knots, dust, tint };
}
