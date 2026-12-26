"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DemoData } from "@/lib/cover";
import { UI } from "@/lib/labels";
import { RichText } from "@/lib/markdown";
import type { Lang } from "@/lib/schema";

// The cover's tutorial: one real verse that reads the way every verse page does. It plays itself through three
// steps (point at a word, open it, read the story) until the reader touches it; after that it is theirs.
// The verse, its meaning and the first step are in the server-rendered HTML.

const STEPS = [
  { num: "१", title: "Point at a word" },
  { num: "२", title: "Open it" },
  { num: "३", title: "Read the story" },
];
const STEP_MS = 3600;

type State = { step: 1 | 2 | 3; word: string | null; story: string | null };

export function CoverDemo({ data }: { data: DemoData }) {
  const [lang, setLang] = useState<Lang>("en");
  const [st, setSt] = useState<State>({ step: 1, word: null, story: null });
  const [hover, setHover] = useState<string | null>(null);
  // Autoplay is on until the reader interacts, and never starts under reduced motion or while off screen.
  const [auto, setAuto] = useState(false);
  const [tick, setTick] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const t = UI[lang];
  const hi = lang === "hi";

  const frame = useCallback(
    (n: 1 | 2 | 3): State =>
      n === 1
        ? { step: 1, word: null, story: null }
        : n === 2
          ? { step: 2, word: data.first, story: null }
          : { step: 3, word: null, story: data.firstStory },
    [data.first, data.firstStory],
  );

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setAuto(e.isIntersecting && !touched.current), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setSt((s) => frame(((s.step % 3) + 1) as 1 | 2 | 3));
      setTick((k) => k + 1);
    }, STEP_MS);
    return () => clearInterval(id);
  }, [auto, frame]);

  const stop = () => {
    touched.current = true;
    setAuto(false);
  };
  const act = (next: State) => {
    stop();
    setSt(next);
    setTick((k) => k + 1);
  };
  const toggle = () => {
    if (auto) return stop();
    touched.current = false;
    setSt((s) => frame(((s.step % 3) + 1) as 1 | 2 | 3));
    setTick((k) => k + 1);
    setAuto(true);
  };

  const W = data.words;
  const activeAnn = st.story ?? (st.word ? W[st.word].ann : null);
  const pinned = st.step === 1 && !hover && !st.word && !st.story ? data.first : null;
  const lit = (id: string) => hover === id || st.word === id || pinned === id;
  const tint = (id: string | null) =>
    !id ? "" : lit(id) ? "bg-brand-soft" : activeAnn && W[id].ann === activeAnn ? "bg-hl-hover" : "bg-hl";
  const pick = (id: string | null) => () => {
    if (id) act(st.word === id ? { step: 1, word: null, story: null } : { step: 2, word: id, story: null });
  };
  const enter = (id: string | null) => () => {
    if (!id) return;
    stop();
    setHover(id);
  };
  const leave = () => setHover(null);
  const cursorOn = !hover && (pinned || (st.step === 2 && st.word === data.first)) ? data.first : null;

  const cw = st.word ? W[st.word] : null;
  const story = st.story ? data.anns[st.story] : null;
  const textClass = hi ? "font-hindi" : "";

  return (
    <div ref={root} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex flex-col gap-1.5">
          <h2 id="read-title" className="font-display text-[2.5rem] font-normal leading-[1.15]">
            Read the verse that asks it
          </h2>
          <p className="text-[1.2rem] leading-normal text-ink-muted">
            Every word opens. This is how the whole library reads.
          </p>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={auto ? "Pause the demo" : "Play the demo"}
          className="cv-btn inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold-text"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
            {auto ? (
              <>
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </>
            ) : (
              <path d="M8,5 L19,12 L8,19 Z" />
            )}
          </svg>
        </button>
      </div>

      <ol aria-label="Steps" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-2">
        {STEPS.map((s, i) => {
          const on = st.step === i + 1;
          return (
            <li key={s.num}>
              <button
                type="button"
                onClick={() => act(frame((i + 1) as 1 | 2 | 3))}
                aria-pressed={on}
                className={`cv-tile relative flex min-h-14 w-full items-center gap-3 overflow-hidden rounded-[22px_6px_22px_6px] border px-[18px] py-2 text-left ${
                  on ? "border-gold bg-bg-raised" : "border-line"
                }`}
              >
                <span aria-hidden="true" lang="sa" className="font-display text-[1.75rem] leading-none text-gold-text">
                  {s.num}
                </span>
                <span className="text-lg font-bold leading-tight">{s.title}</span>
                {on && auto && (
                  <span
                    key={tick}
                    aria-hidden="true"
                    className="cv-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold"
                    style={{ animationDuration: `${STEP_MS}ms` }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="rounded-2xl border border-line bg-bg-raised/40 px-5 pt-7 pb-9 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[0.8rem] font-bold uppercase tracking-[0.16em] text-ink-faint">
            {data.title} · Verse {data.verse}
          </p>
          <div role="group" aria-label="Translation" className="flex rounded-full bg-bg-raised p-0.5">
            {(["en", "hi"] as const).map((l) => (
              <button
                key={l}
                type="button"
                lang={l}
                aria-pressed={lang === l}
                onClick={() => {
                  stop();
                  setLang(l);
                }}
                className={`min-h-11 rounded-full px-[18px] text-[0.95rem] font-medium transition-colors ${
                  lang === l ? "bg-gold-fill text-on-gold" : "text-ink-faint"
                }`}
              >
                {l === "en" ? "English" : "हिन्दी"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-start gap-x-12 gap-y-7">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            {data.lines.map((ln, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <p lang={data.textLang} className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                  {ln.words.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={pick(id)}
                      onMouseEnter={enter(id)}
                      onMouseLeave={leave}
                      aria-pressed={st.word === id}
                      aria-label={`${W[id].text} (${W[id].iast}): ${W[id].meaning[lang]}`}
                      className={`relative min-h-12 rounded-lg px-2 font-sanskrit text-[1.7rem] leading-[1.4] transition-colors ${tint(id)} ${
                        cursorOn === id && st.step === 1 ? "cv-pulse" : ""
                      }`}
                    >
                      {W[id].text}
                      {cursorOn === id && (
                        <svg
                          key={st.step}
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          width="28"
                          height="28"
                          className={`pointer-events-none absolute -right-3 -bottom-4 z-[2] ${st.step === 2 ? "cv-tap" : "cv-cursor"}`}
                        >
                          <path
                            d="M5,3 L5,19 L9.5,15 L12.5,21.5 L15,20.3 L12,14 L18,14 Z"
                            strokeWidth={1.5}
                            strokeLinejoin="round"
                            style={{ fill: "var(--ink)", stroke: "var(--bg)" }}
                          />
                        </svg>
                      )}
                    </button>
                  ))}
                  <span aria-hidden="true" className="pl-0.5 font-sanskrit text-xl text-ink-faint">
                    {ln.end}
                  </span>
                </p>
                <p lang={lang} className={`pl-1.5 text-lg leading-[1.7] text-ink-muted ${textClass}`}>
                  {data.meaning[lang][i].map(([ref, text], j) => (
                    <span key={j}>
                      <span
                        onClick={pick(ref)}
                        onMouseEnter={enter(ref)}
                        onMouseLeave={leave}
                        className={`rounded px-[3px] py-0.5 transition-colors ${ref ? "cursor-pointer" : ""} ${tint(ref)}`}
                      >
                        {text}
                      </span>{" "}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <div className="min-h-[380px] min-w-0 flex-[1_1_340px]" aria-live="polite">
            {!cw && !story && (
              <div
                aria-hidden="true"
                className="cv-swap flex flex-col gap-3.5 rounded-2xl border border-dashed border-gold/60 p-6"
              >
                <span className="h-[30px] w-[45%] rounded-lg bg-hl-hover" />
                <span className="h-3 w-[30%] rounded-md bg-hl" />
                <span className="h-[18px] w-[70%] rounded-md bg-hl-hover" />
                <span className="mt-2 flex gap-3">
                  <span className="h-16 w-[84px] rounded-[10px] bg-hl" />
                  <span className="h-16 w-[84px] rounded-[10px] bg-hl" />
                </span>
              </div>
            )}
            {cw && (
              <div key={cw.id} className="cv-swap rounded-2xl bg-bg-raised p-6">
                <h3
                  lang={data.textLang}
                  className={`font-sanskrit font-normal leading-tight [overflow-wrap:anywhere] ${
                    cw.text.length > 16 ? "text-[1.6rem]" : cw.text.length > 10 ? "text-[1.9rem]" : "text-[2.25rem]"
                  }`}
                >
                  {cw.text}
                </h3>
                <p lang={`${data.textLang}-Latn`} className="mt-1 mb-4 italic text-ink-faint">
                  {cw.iast}
                </p>
                <p lang={lang} className={`mb-5 text-xl font-bold leading-snug ${textClass}`}>
                  {cw.meaning[lang]}
                </p>
                <p lang={lang} className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ink-faint">
                  {t.split}
                </p>
                <ol className="mb-5 flex flex-wrap gap-3">
                  {cw.parts.map((p, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {i > 0 && (
                        <span aria-hidden="true" className="pt-0.5 font-sanskrit text-[1.4rem] text-ink-faint">
                          +
                        </span>
                      )}
                      <span className="flex max-w-36 flex-col">
                        <span lang={data.textLang} className="font-sanskrit text-[1.4rem] leading-snug">
                          {p.sa}
                        </span>
                        <span lang={`${data.textLang}-Latn`} className="text-sm italic text-ink-faint">
                          {p.iast}
                        </span>
                        <span lang={lang} className={`mt-0.5 text-[0.95rem] leading-snug ${textClass}`}>
                          {p.meaning[lang]}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
                {cw.ann && (
                  <button
                    type="button"
                    lang={lang}
                    onClick={() => act({ step: 3, word: null, story: cw.ann })}
                    className={`cv-btn block min-h-11 w-full rounded-xl bg-hl-hover px-3.5 py-2.5 text-left text-[0.95rem] font-bold text-gold-text ${textClass}`}
                  >
                    {t.readStory} →
                  </button>
                )}
              </div>
            )}
            {story && (
              <div key={story.id} className="cv-swap rounded-2xl bg-bg-raised px-6 pt-5 pb-6">
                <div className="flex items-start justify-between gap-3">
                  <p lang={data.textLang} className="font-sanskrit text-lg leading-snug">
                    {story.frag}
                  </p>
                  <span
                    lang={lang}
                    className="shrink-0 rounded-full bg-gold-fill px-2.5 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-on-gold"
                  >
                    {t.kind[story.kind]}
                  </span>
                </div>
                <div lang={lang} className={`mt-3 leading-[1.65] ${hi ? "font-hindi text-[1.05rem]" : "text-base"}`}>
                  <RichText text={story.body[lang]} linkBase={data.href} />
                </div>
                {story.cites.length > 0 && (
                  <p className="mt-4 text-[0.8rem] leading-normal text-ink-faint">
                    <span lang={lang} className="font-bold uppercase tracking-wider">
                      {t.cited}
                    </span>{" "}
                    · {story.cites.join("; ")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
