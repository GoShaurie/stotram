import type { Stotram } from "./schema";

// The energies of the front-page lotus and arcade: the six deities and Nature (hymns to nature and the cosmos
// rather than a deity, EDITORIAL_GUIDE 2026-12-10), in petal order, with their pigment (one per deity, EDITORIAL_GUIDE
// "Visual direction"). A deity with no stotram yet still has its petal and panel, marked "being painted".
export type DeityId = "shiva" | "vishnu" | "devi" | "ganesha" | "hanuman" | "krishna" | "nature";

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
  { id: "nature", sa: "प्रकृति", en: "Nature", pigment: "#5E9E4A", accent: "#A8CD7E", line: "Earth, water, fire, wind and sky, and the dark before them." },
];

/** The stotrams of a deity, in registry order. A hymn to a form of Śiva (Kālabhairava) counts under Śiva. */
export function stotramsOf(deity: DeityId, all: Stotram[]): Stotram[] {
  return all.filter((s) => s.deities.includes(deity));
}

/** The deity whose art and colours a stotram page uses: the first of its own deities (in its listed order) that has
 *  a petal, so the Gāyatrī (nature, devi) keeps Nature's art while also appearing under Devi. */
export function primaryDeity(s: Stotram): Deity {
  for (const id of s.deities) {
    const d = DEITIES.find((x) => x.id === id);
    if (d) return d;
  }
  return DEITIES[0];
}
