import Link from "next/link";
import type { DeityId } from "@/lib/deities";
import { HeaderArt } from "@/components/art/DeityArt";

// The header of stotram and verse pages: the Sanskrit name, the English name and a plain description, with the
// deity's abstract art faint behind it, fading into the page (no box). EDITORIAL_GUIDE "Visual direction".
export function StotramHeader({
  deity,
  sa,
  title,
  summary,
  author,
  stats,
  children,
}: {
  deity: DeityId;
  sa: string;
  title: string;
  summary?: string;
  author?: string;
  stats?: [value: string, label: string][];
  children?: React.ReactNode;
}) {
  return (
    <header className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
      <HeaderArt deity={deity} />
      <div className="relative max-w-[44rem] pt-6 pb-12">
        <p lang="sa" className="font-sanskrit text-[clamp(2.25rem,5vw,3.75rem)] leading-tight">
          {sa}
        </p>
        <h1 className="mt-1 text-[clamp(1.65rem,3vw,2.25rem)] font-bold leading-tight text-gold-text">{title}</h1>
        {author && <Byline author={author} />}
        {summary && <p className="mt-3.5 max-w-[36rem] text-[1.06rem] leading-relaxed text-ink-muted">{summary}</p>}
        {stats && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            {stats.map(([value, label]) => (
              <div key={label} className="flex items-baseline gap-2">
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-bold">{value}</dd>
                <span aria-hidden className="text-sm text-ink-faint">
                  {label}
                </span>
              </div>
            ))}
          </dl>
        )}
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
