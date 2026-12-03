import type { Stotram } from "./schema";

// The deities of the front-page lotus and arcade, in petal order, with their pigment (one per deity, EDITORIAL_GUIDE
// "Visual direction"). A deity with no stotram yet still has its petal and panel, marked "being painted".
export type DeityId = "shiva" | "vishnu" | "devi" | "ganesha" | "hanuman" | "krishna";

export type Deity = {
  id: DeityId;
  sa: string;
  en: string;
  pigment: string;
  /** Large Sanskrit name colour on its section. */
  accent: string;
  /** One line under the section title. */
  line: string;
};

export const DEITIES: Deity[] = [
  { id: "shiva", sa: "शिव", en: "Shiva", pigment: "#4F74C4", accent: "#9DB4E6", line: "Ash on the brow, the moon in his hair, the river falling through it." },
  { id: "vishnu", sa: "विष्णु", en: "Vishnu", pigment: "#1A9090", accent: "#7FC6BE", line: "Sky-blue, dressed in yellow, the wheel turning at his side." },
  { id: "devi", sa: "देवी", en: "Devi", pigment: "#C9303A", accent: "#E8838A", line: "The Mother as power: the bindu at the heart of all things." },
  { id: "ganesha", sa: "गणेश", en: "Gaṇeśa", pigment: "#E0A33A", accent: "#E9C46A", line: "Remover of obstacles, first in every prayer." },
  { id: "hanuman", sa: "हनुमान्", en: "Hanumān", pigment: "#DE6228", accent: "#F2A06B", line: "The leap for the sun, the strength of devotion." },
  { id: "krishna", sa: "कृष्ण", en: "Kṛṣṇa", pigment: "#2F77AA", accent: "#8FB8DA", line: "The flute, the peacock feather, the dance." },
];

/** The stotrams of a deity, in registry order. A hymn to a form of Śiva (Kālabhairava) counts under Śiva. */
export function stotramsOf(deity: DeityId, all: Stotram[]): Stotram[] {
  return all.filter((s) => s.deities.includes(deity));
}

/** How a stotram's card is painted on the front page. */
export type CardArt = "ring" | "ash" | "smoke" | "five" | "ripple" | "discus";

const CARD_ART: Record<string, { art: CardArt; wash: string }> = {
  "shiva-tandava-stotram": { art: "ring", wash: "#3A5BA0" },
  rudrashtakam: { art: "ash", wash: "#2C4A8C" },
  "kalabhairava-ashtakam": { art: "smoke", wash: "#4A2238" },
  "shiva-panchakshara-stotram": { art: "five", wash: "#3A5BA0" },
  "vedasara-shiva-stava": { art: "ripple", wash: "#24407A" },
  "shri-hari-stotram": { art: "discus", wash: "#0E6E6E" },
};

export function cardArt(s: Stotram, deity: Deity): { art: CardArt; wash: string } {
  return CARD_ART[s.id] ?? { art: deity.id === "vishnu" ? "discus" : "ring", wash: deity.pigment };
}

/** The deity whose art and colours a stotram page uses: the first of its deities that has a petal. */
export function primaryDeity(s: Stotram): Deity {
  return DEITIES.find((d) => s.deities.includes(d.id)) ?? DEITIES[0];
}
