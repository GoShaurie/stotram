import Link from "next/link";
import type { DeityId } from "@/lib/deities";
import type { Stotram } from "@/lib/schema";
import { HeaderArt } from "@/components/art/DeityArt";

// The header of stotram and verse pages: the Sanskrit name, the English name and a plain description, with the
// deity's abstract art faint behind it, fading into the page (no box). EDITORIAL_GUIDE "Visual direction".
export function StotramHeader({
  deity,
  textLang,
  sa,
  title,
  summary,
  author,
  source,
  children,
}: {
  deity: DeityId;
  textLang: Stotram["language"];
  sa: string;
  title: string;
  summary?: string;
  author?: string;
  source?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
      <HeaderArt deity={deity} />
      <div className="relative max-w-[44rem] pt-6 pb-12">
        <p lang={textLang} className="font-sanskrit text-[clamp(2.25rem,5vw,3.75rem)] leading-tight">
          {sa}
        </p>
        <h1 className="mt-1 text-[clamp(1.65rem,3vw,2.25rem)] font-bold leading-tight text-gold-text">{title}</h1>
        {author && <Byline author={author} />}
        {source && (
          <p className={`${author ? "mt-1" : "mt-2"} text-[1.02rem] text-ink-muted`}>
            from <span className="font-semibold text-ink">{source}</span>
          </p>
        )}
        {summary && <p className="mt-3.5 max-w-[36rem] text-[1.06rem] leading-relaxed text-ink-muted">{summary}</p>}
        {children}
      </div>
    </header>
  );
}

export function HeaderPill({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-full border border-line px-3 py-1 font-medium transition-colors hover:border-gold hover:bg-gold-fill hover:text-on-gold"
    >
      {children}
    </Link>
  );
}

// "Ādi Śaṅkarācārya (traditional attribution)" → the name, with the hedge set quieter beside it.
function Byline({ author }: { author: string }) {
  const m = author.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  const [name, hedge] = m ? [m[1], m[2]] : [author, undefined];
  return (
    <p className="mt-2 text-[1.02rem] text-ink-muted">
      by <span className="font-semibold text-ink">{name}</span>
      {hedge && <span className="text-sm text-ink-faint"> · {hedge}</span>}
    </p>
  );
}
