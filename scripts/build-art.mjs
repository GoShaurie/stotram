// Draws the two large generated pictures on the cover page and writes them to public/art as static SVG files.
// They are images, not inline markup, so their path data (several hundred KB) stays out of the page HTML and is
// cached by the browser. Run `npm run art` after changing a generator; commit the output.
import { mkdirSync, writeFileSync } from "node:fs";
import { galaxy } from "./art/galaxy.mjs";
import { banyan } from "./art/banyan.mjs";

const out = new URL("../public/art/", import.meta.url);
mkdirSync(out, { recursive: true });
const paths = (list) => list.map((b) => `<path d="${b.d}" fill="${b.fill}" opacity="${b.o}"/>`).join("");
const blur = (id, sd) =>
  `<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;

// Galaxy: a soft disc, blurred patches of starlight along the arms (with a faint tint of the five deity pigments),
// dust on the inner edge of each arm, star-forming knots, then the stars themselves.
{
  const g = galaxy();
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 760"><defs>${blur("gb", 9)}${blur("gs", 3.2)}${blur("gk", 1.6)}` +
    `<radialGradient id="disc"><stop offset="0" stop-color="#FFE7B4" stop-opacity="0.95"/><stop offset="0.12" stop-color="#FFD9A0" stop-opacity="0.55"/><stop offset="0.4" stop-color="#8FA6F0" stop-opacity="0.16"/><stop offset="1" stop-color="#8FA6F0" stop-opacity="0"/></radialGradient></defs>` +
    `<circle cx="380" cy="380" r="350" fill="url(#disc)"/>` +
    `<g filter="url(#gb)">${paths(g.haze)}${g.tint.map((t) => `<circle cx="${t.x}" cy="${t.y}" r="26" fill="${t.fill}" opacity="0.45"/>`).join("")}</g>` +
    `<g filter="url(#gs)">${paths(g.dust)}</g><g filter="url(#gk)">${paths(g.knots)}</g>${paths(g.stars)}` +
    `<ellipse cx="380" cy="380" rx="26" ry="15" fill="#FFF6DC" opacity="0.95" filter="url(#gs)"/></svg>`;
  writeFileSync(new URL("galaxy.svg", out), svg);
  console.log("galaxy.svg", Math.round(svg.length / 1024), "KB");
}

// Banyan, once for paper and once for the night theme (lighter bark so it reads on indigo).
{
  const b = banyan();
  const THEMES = {
    light: { bark: "#3E2C1D", strand: "#6A4E34", twig: "#4E3926", prop: "#4A3524", root: "#5A4028", rootFine: "#6B4F36", leaf: ["#2C5230", "#3F6B35", "#5E8A3C", "#93AD55"], wash: 0.26, shade: "#3A2A1C" },
    dark: { bark: "#8C7355", strand: "#B39A78", twig: "#9A8163", prop: "#A08868", root: "#A89274", rootFine: "#B8A488", leaf: ["#3E7344", "#56904A", "#7AAE54", "#B2CC72"], wash: 0.16, shade: "#05070F" },
  };
  for (const [name, c] of Object.entries(THEMES)) {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -240 1200 850"><defs>` +
      `<filter id="bark" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="0.5"/></filter>` +
      `<filter id="wash" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="70" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="9"/></filter>${blur("glow", 10)}</defs>` +
      `<g filter="url(#wash)"><ellipse cx="600" cy="170" rx="480" ry="110" fill="#5F8A3E" opacity="${c.wash}"/><ellipse cx="300" cy="230" rx="260" ry="70" fill="#3E7350" opacity="${c.wash * 0.8}"/><ellipse cx="930" cy="225" rx="250" ry="70" fill="#3E7350" opacity="${c.wash * 0.8}"/><ellipse cx="650" cy="596" rx="520" ry="12" fill="${c.shade}" opacity="0.4"/></g>` +
      `<g fill="none" stroke-linecap="round"><path d="${b.rootsFine}" stroke="${c.rootFine}" stroke-width="1" opacity="0.7"/><path d="${b.roots}" stroke="${c.root}" stroke-width="2" opacity="0.8"/></g>` +
      `<g filter="url(#bark)" fill="none" stroke-linecap="round"><path d="${b.trunk}" stroke="${c.bark}" stroke-width="24"/><path d="${b.trunkLight}" stroke="${c.strand}" stroke-width="15"/>` +
      b.limb.map((d, k) => (d ? `<path d="${d}" stroke="${k < 3 ? c.bark : c.twig}" stroke-width="${b.W[k]}"/>` : "")).join("") +
      b.props.map((p) => `<path d="${p.d}" stroke="${c.prop}" stroke-width="6.5"/>`).join("") +
      `</g>` +
      b.leaf.map((d, k) => `<path d="${d}" fill="${c.leaf[k]}" opacity="${[0.9, 0.85, 0.85, 0.8][k]}"/>`).join("") +
      `<circle cx="650" cy="300" r="24" fill="#F6D98A" opacity="0.8" filter="url(#glow)"/></svg>`;
    writeFileSync(new URL(`banyan-${name}.svg`, out), svg);
    console.log(`banyan-${name}.svg`, Math.round(svg.length / 1024), "KB", "prop roots at x =", b.PROPS.join(", "));
  }
}
