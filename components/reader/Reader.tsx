"use client";

import { useCallback, useEffect, useState } from "react";
import { LANGS, type Lang, type Stotram, type Verse } from "@/lib/schema";
import { UI } from "@/lib/labels";
import { usePreference } from "./usePreference";
import { VerseView } from "./VerseView";
import { isWordNote } from "@/lib/annotations";

export type WordRef = { verseId: string; wordId: string };
export type AnnotationRef = { verseId: string; id: string };
export const LAYOUTS = ["reader", "split"] as const;
export type Layout = (typeof LAYOUTS)[number];
export type Hover = { verseId: string; ids: string[]; source: "word" | "segment" | "annotation" } | null;

type Props = {
  verses: Verse[];
  concepts: Stotram["concepts"];
  sources: Stotram["sources"];
  textLang: Stotram["language"];
  // Prefix for in-page links inside annotation bodies ("" on the stotram page).
  linkBase?: string;
};

const ANNOTATION_HASH = /^#([\w-]+?)-(a\w+)$/;

// Phones (below Tailwind's md breakpoint, where the columns stack): the first tap on a word only highlights it and
// its meaning; tapping the highlighted word again opens its card.
const isPhone = () => window.matchMedia("(width < 48rem)").matches;
const sameWord = (a: WordRef | null, b: WordRef) => a?.verseId === b.verseId && a.wordId === b.wordId;

export function Reader({ verses, concepts, sources, textLang, linkBase = "" }: Props) {
  const [lang, setLang] = usePreference<Lang>("stotram:lang", "en", LANGS);
  const [iast, setIast] = usePreference<"on" | "off">("stotram:iast", "off", ["on", "off"]);
  // Split view (Sanskrit left, meaning right, word or story card on the right on click) is the only layout in the
  // temple redesign (EDITORIAL_GUIDE, 2026-12-04). VerseView keeps the "reader" layout for now, unused.
  const layout: Layout = "split";
  const [hover, setHover] = useState<Hover>(null);
  const [pinned, setPinned] = useState<WordRef | null>(null);
  // Phone only: the word tapped once, highlighted but not yet opened.
  const [selected, setSelected] = useState<WordRef | null>(null);
  const [active, setActive] = useState<AnnotationRef | null>(null);

  const close = useCallback(() => {
    setPinned(null);
    setSelected(null);
    setActive(null);
  }, []);

  useEffect(() => {
    if (!pinned && !active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pinned, active, close]);

  // Annotation permalinks (#v1-a3) open that annotation, like a Genius referent URL.
  useEffect(() => {
    const open = () => {
      const m = ANNOTATION_HASH.exec(window.location.hash);
      if (!m) return;
      const verse = verses.find((v) => v.id === m[1]);
      const note = verse?.annotations?.find((a) => a.id === m[2]);
      if (!verse || !note) return;
      // Word-level notes live in the word card, so open that word.
      setPinned(isWordNote(note) ? { verseId: verse.id, wordId: note.refs[0] } : null);
      setActive({ verseId: verse.id, id: m[2] });
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [verses]);

  const t = UI[lang];
  const split = layout === "split";

  return (
    <div className="relative">
      <div className="sticky top-0 z-20 -mx-4 mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <p className="hidden text-sm text-ink-faint md:block">{t.hint}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Toggle
            label={t.transliteration}
            pressed={iast === "on"}
            onClick={() => setIast(iast === "on" ? "off" : "on")}
          />
          <div role="group" aria-label={t.translation} className="flex rounded-full bg-bg-raised p-0.5">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={`min-h-10 rounded-full px-4 py-1 text-sm font-medium transition-colors ${
                  lang === l ? "bg-gold-fill text-on-gold" : "text-ink-muted hover:text-ink"
                }`}
              >
                {l === "en" ? "English" : "हिन्दी"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={
          split
            ? "grid gap-y-12 md:grid-cols-[fit-content(55%)_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[fit-content(40%)_minmax(0,1fr)_300px] lg:gap-x-8"
            : "flex flex-col gap-24"
        }
      >
        {verses.map((verse) => (
          <VerseView
            key={verse.id}
            verse={verse}
            concepts={concepts}
            sources={sources}
            textLang={textLang}
            lang={lang}
            showIast={iast === "on"}
            layout={layout}
            linkBase={linkBase}
            hover={hover?.verseId === verse.id ? hover : null}
            pinnedWordId={pinned?.verseId === verse.id ? pinned.wordId : null}
            selectedWordId={selected?.verseId === verse.id ? selected.wordId : null}
            activeAnnotationId={active?.verseId === verse.id ? active.id : null}
            onHover={setHover}
            onPin={(wordId) => {
              const ref = { verseId: verse.id, wordId };
              const isOpen = sameWord(pinned, ref);
              if (!isOpen && !sameWord(selected, ref) && isPhone()) {
                setSelected(ref);
                setPinned(null);
                setActive(null);
                return;
              }
              setSelected(null);
              setPinned(isOpen ? null : ref);
              const annotation = verse.annotations?.find((a) => a.refs.includes(wordId));
              setActive(!isOpen && annotation ? { verseId: verse.id, id: annotation.id } : null);
            }}
            onOpen={(id) => {
              setPinned(null);
              setActive({ verseId: verse.id, id });
              // Bring the opened card into view once the rail has re-rendered.
              requestAnimationFrame(() =>
                document.getElementById(`${verse.id}-${id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
              );
            }}
            onActivate={(id) => {
              setPinned(null);
              setActive((a) => (a?.verseId === verse.id && a.id === id ? null : id ? { verseId: verse.id, id } : null));
            }}
            onClose={close}
          />
        ))}
      </div>
    </div>
  );
}

function Toggle({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-10 rounded-full px-4 py-1 text-sm font-medium transition-colors ${
        pressed ? "bg-gold-fill text-on-gold" : "bg-bg-raised text-ink-muted hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
