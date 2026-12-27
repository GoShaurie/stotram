import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStotram, listStotrams } from "@/lib/stotrams";
import { faqJsonLd, stotramJsonLd, stotramPath } from "@/lib/seo";
import { LANGUAGE_NAME, PAGE } from "@/lib/labels";
import { Reader } from "@/components/reader/Reader";
import { publicSources, publicVerse } from "@/lib/public";
import { WordGlossary } from "@/components/WordGlossary";
import { About, Credits, Faq, Sources, Themes } from "@/components/StotramSections";
import { JsonLd } from "@/components/JsonLd";
import { HeaderPill, StotramHeader } from "@/components/StotramHeader";
import { primaryDeity } from "@/lib/deities";

export function generateStaticParams() {
  return listStotrams().map((s) => ({ id: s.id }));
}

// Pages are fully prerendered (ensureStatic = "navigation") and their content depends on
// params. Allow navigations to block on that static payload instead of streaming a
// fallback, so the prerendered HTML keeps the text inline (SEO; see CLAUDE.md).
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/stotram/[id]">): Promise<Metadata> {
  const s = getStotram((await params).id);
  if (!s) return {};
  return {
    title: `${s.title.en} Lyrics with Meaning (Word by Word)`,
    description: `${s.title.en} (${s.title.sa}) in ${LANGUAGE_NAME[s.language]} with word-by-word meaning in English and Hindi${s.language === "sa" ? ": sandhi split, roots and grammar for every word" : ""}. ${s.summary.en}`,
    alternates: { canonical: stotramPath(s) },
    openGraph: { title: `${s.title.en}: ${s.title.sa}`, description: s.summary.en, type: "article" },
  };
}

export default async function StotramPage({ params }: PageProps<"/stotram/[id]">) {
  const s = getStotram((await params).id);
  if (!s) notFound();

  return (
    <main>
      <JsonLd data={stotramJsonLd(s)} />
      {s.faq?.length ? <JsonLd data={faqJsonLd(s)} /> : null}

      <StotramHeader
        deity={primaryDeity(s).id}
        textLang={s.language}
        sa={s.title.sa}
        title={s.title.en}
        summary={s.summary.en}
        author={s.credits?.find((c) => c.role === "composer")?.value.en}
        source={s.source_text?.en}
      >
        <nav aria-label="Jump to" className="mt-6 flex flex-wrap gap-2 text-sm">
          {s.about && <HeaderPill href="#about">{PAGE.about}</HeaderPill>}
          {s.faq?.length ? <HeaderPill href="#faq">Q&amp;A</HeaderPill> : null}
          <HeaderPill href={`${stotramPath(s)}/print`}>Print / PDF</HeaderPill>
        </nav>
      </StotramHeader>

      {/* The reading itself is on a whitewashed panel: dark ink on cream, edge to edge on a phone. */}
      <div className="panel mx-auto w-full max-w-6xl px-4 pt-6 pb-12 sm:rounded-md sm:px-6 sm:pt-8">
        <Reader verses={s.verses.map((v) => publicVerse(v, s))} concepts={s.concepts} sources={publicSources(s)} textLang={s.language} />
        <div className="mt-24">
          <About s={s} />
          <Faq s={s} />
          <Credits s={s} />
          <Themes s={s} />
          <WordGlossary verses={s.verses} textLang={s.language} />
          <Sources s={s} />
        </div>
      </div>
    </main>
  );
}
