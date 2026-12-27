import { publicSources, publicVerse } from "./public";
import type { Annotation, Lang, Localized, Stotram } from "./schema";
import { getStotram } from "./stotrams";

// Data for the cover page (app/page.tsx): the one verse its tutorial opens, the Ṛg Veda pieces it lists and the
// five names under the banyan. Everything comes from the stotram files, so the cover never drifts from the pages.

/** The verse the cover's tutorial reads: Nāsadīya Sūkta 6, "Who truly knows?" (owner's choice, 2026-12-27). */
const TUTORIAL = { stotram: "nasadiya-sukta", verse: 6 };

export type DemoWord = {
  id: string;
  text: string;
  iast: string;
  meaning: Localized;
  /** The story card this word belongs to, if any. */
  ann: string | null;
  parts: { sa: string; iast: string; meaning: Localized }[];
};

export type DemoAnn = {
  id: string;
  kind: Annotation["kind"];
  /** The Sanskrit words the card is about. */
  frag: string;
  body: Localized;
  /** Ancient sources only, already formatted ("Name, locator"). */
  cites: string[];
};

export type DemoData = {
  href: string;
  title: string;
  verse: number;
  textLang: Stotram["language"];
  words: Record<string, DemoWord>;
  lines: { words: string[]; end: string }[];
  /** Per language, per line: [word id or null, phrase]. */
  meaning: Record<Lang, [string | null, string][][]>;
  anns: Record<string, DemoAnn>;
  /** The word and story the self-playing demo opens. */
  first: string;
  firstStory: string;
};

export function coverDemo(): DemoData {
  const s = getStotram(TUTORIAL.stotram);
  const raw = s?.verses.find((v) => v.number === TUTORIAL.verse);
  if (!s || !raw) throw new Error(`cover tutorial verse missing: ${TUTORIAL.stotram} ${TUTORIAL.verse}`);
  const v = publicVerse(raw, s);
  const sourceName = new Map(publicSources(s).map((src) => [src.id, src.label ?? src.name]));

  const annOf = new Map<string, string>();
  for (const a of v.annotations ?? []) for (const r of a.refs) if (!annOf.has(r)) annOf.set(r, a.id);

  const text = new Map(v.lines.flatMap((l) => l.words).map((w) => [w.id, w]));
  const words: Record<string, DemoWord> = {};
  for (const [id, w] of text) {
    const entry = v.words[id];
    words[id] = {
      id,
      text: w.text,
      iast: w.iast,
      meaning: entry.meaning,
      ann: annOf.get(id) ?? null,
      parts: entry.components.map((c) => ({ sa: c.sa, iast: c.iast, meaning: c.meaning })),
    };
  }

  // A phrase lights the last real word it maps to; supplied words (x1, x2…) alone light nothing.
  const line = (lang: Lang) =>
    v.translations[lang].lines.map((segs) =>
      segs.map((seg): [string | null, string] => [[...seg.refs].reverse().find((r) => r in words) ?? null, seg.text]),
    );

  const anns: Record<string, DemoAnn> = {};
  for (const a of v.annotations ?? []) {
    anns[a.id] = {
      id: a.id,
      kind: a.kind,
      frag: a.refs.map((r) => text.get(r)?.text ?? "").join(" "),
      body: a.body,
      cites: (a.citations ?? []).map((c) => [sourceName.get(c.source) ?? c.source, c.locator].filter(Boolean).join(", ")),
    };
  }

  const firstStory = v.annotations?.[0];
  if (!firstStory) throw new Error("cover tutorial verse has no story card");

  return {
    href: `/stotram/${s.id}`,
    title: s.title.en,
    verse: v.number,
    textLang: s.language,
    words,
    lines: v.lines.map((l) => ({ words: l.words.map((w) => w.id), end: l.end })),
    meaning: { en: line("en"), hi: line("hi") },
    anns,
    first: firstStory.refs[0],
    firstStory: firstStory.id,
  };
}

/** The Ṛg Veda pieces in the library, with their place in the Saṃhitā. */
const RIG_VEDA: [id: string, ref: string][] = [
  ["nasadiya-sukta", "10.129"],
  ["gayatri-mantra", "3.62.10"],
  ["mahamrityunjaya-mantra", "7.59.12"],
];

export function rigVeda() {
  return RIG_VEDA.flatMap(([id, ref]) => {
    const s = getStotram(id);
    return s ? [{ id, ref, sa: s.title.sa, en: s.title.en, line: (s.tagline ?? s.summary).en, lang: s.language }] : [];
  });
}

/** The five names under the sun, left to right, each with the hymn that stands for it and the x where its ray lands
 *  in the drawing (scripts/art/warli.py, ROOT_X; the drawing is 1200 wide). */
export const SUN_NAMES: { deity: "vishnu" | "shiva" | "devi" | "hanuman" | "krishna"; hymn: string; x: number }[] = [
  { deity: "vishnu", hymn: "vishnu-sahasranama", x: 120 },
  { deity: "shiva", hymn: "shiva-tandava-stotram", x: 360 },
  { deity: "devi", hymn: "mahishasura-mardini-stotram", x: 600 },
  { deity: "hanuman", hymn: "hanuman-chalisa", x: 840 },
  { deity: "krishna", hymn: "madhurashtakam", x: 1080 },
];
