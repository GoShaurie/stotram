"""Tier 5: vernacular texts (Awadhi, Braj, old Hindi): word origins, the poet's signature, mātrā meter and rhyme.

These languages have no Pāṇinian generator to check against, so the code decides only what is mechanical
(is the field there, does the line scan, is the signature verse marked); judges T5.2, T5.3 and T5.4b do the rest."""

from __future__ import annotations

import re

from .core import VERNACULAR, all_words, check, fail, flag, nfc, skip

NEEDS_SOURCE_FORM = {"tatsama", "ardhatatsama", "tadbhava", "videshi"}


@check("T5.2a", "Every word has its vernacular analysis", tier=5, method="CODE", severity="blocker", languages=VERNACULAR)
def vernacular_fields(ctx, doc, verse):
    out = []
    for wid, w in verse.get("words", {}).items():
        v = w.get("vernacular")
        if not v:
            out.append(fail("T5.2a", f"{wid} has no vernacular {{origin, pos, …}}", f"words.{wid}.vernacular"))
            continue
        sf = v.get("source_form")
        if v["origin"] in NEEDS_SOURCE_FORM and not sf:
            out.append(fail("T5.2a", f"origin '{v['origin']}' needs the source_form it comes from (or say 'unknown')", f"words.{wid}.vernacular"))
        if sf and sf.get("lang", "sa") == "sa":
            got = ctx.to_iast(sf["sa"])
            if nfc(got).replace("-", "") != nfc(sf["iast"]).replace("-", ""):
                out.append(fail("T5.2a", f"source form '{sf['sa']}' is '{got}', not '{sf['iast']}'", f"words.{wid}.vernacular.source_form", suggested_fix=got))
    return out


# --- the poet's signature -------------------------------------------------------------------

POETS = re.compile(r"^(तुलसी|तुलसिदास|तुलसीदास|सूर|सूरदास|सूरश्याम|कबीर|कबीरा|मीरा|मीराँ|मीरां|रैदास|रविदास|रसखान|नरसैंयो|नन्ददास|नंददास)")
NOT_POETS = {"सूरज", "सूरा", "सूरति"}


@check("T5.4a", "Signature verse is marked", tier=5, method="CODE", severity="blocker", languages=VERNACULAR)
def signature(ctx, doc, verse):
    names = [w["text"] for w in all_words(verse) if POETS.match(nfc(w["text"])) and nfc(w["text"]) not in NOT_POETS]
    if names and verse["kind"] != "bhanita":
        return [fail("T5.4a", f"{', '.join(names)} looks like the poet's own name: mark the verse kind \"bhanita\"", "kind")]


# --- mātrā meter ----------------------------------------------------------------------------

LONG = set("आईऊॠऐऔ") | set("ाीूॄैौ")
FLEX = set("एओ") | set("ेो")  # e and o may be sung short in Awadhi and Braj
SIGNS = set("ािीुूृॄेैोौ")
VIRAMA, NUKTA, ANUSVARA, CANDRABINDU, VISARGA = "्", "़", "ं", "ँ", "ः"
LIGHT_CLUSTERS = {("म", "ह"), ("न", "ह"), ("ल", "ह")}  # mh, nh, lh are single sounds: tumhare is 1+1+2


def syllables(word: str) -> list[dict]:
    """[{onset: [consonants], vowel, marks}] for one Devanagari word; a final bare consonant closes the last one."""
    out, onset = [], []
    s = [c for c in nfc(word) if c not in (NUKTA, "\u200c", "\u200d")]
    i = 0
    while i < len(s):
        c = s[i]
        if "क" <= c <= "ह":
            onset.append(c)
            nxt = s[i + 1] if i + 1 < len(s) else ""
            if nxt == VIRAMA:
                i += 2
                continue
            if nxt not in SIGNS:
                out.append({"onset": onset, "vowel": "अ", "marks": ""})
                onset = []
        elif c in SIGNS or "अ" <= c <= "औ":
            out.append({"onset": onset, "vowel": c, "marks": ""})
            onset = []
        elif c in (ANUSVARA, CANDRABINDU, VISARGA) and out:
            out[-1]["marks"] += c
        i += 1
    if onset and out:
        out[-1]["closed"] = True
    return out


def matras(word: str) -> tuple[int, int]:
    """Fewest and most mātrās the word can be sung with. A conjunct weighs down the syllable before it only
    inside the word, as Hindi prosody counts."""
    syl = syllables(word)
    lo = hi = 0
    for i, x in enumerate(syl):
        nxt = syl[i + 1]["onset"] if i + 1 < len(syl) else []
        heavy = x.get("closed") or VISARGA in x["marks"] or (len(nxt) > 1 and tuple(nxt[:2]) not in LIGHT_CLUSTERS)
        if x["vowel"] in LONG or heavy:
            a, b = 2, 2
        elif x["vowel"] in FLEX:
            a, b = 1, 2
        elif ANUSVARA in x["marks"]:
            # Word-finally ं is usually just nasalisation (तिहुं = तिहुँ), so either count is possible.
            a, b = (1, 2) if i == len(syl) - 1 else (2, 2)
        else:
            a, b = 1, 1
        lo, hi = lo + a, hi + b
    return lo, hi


def two_caranas_per_line(spec: dict, n_lines: int) -> bool:
    c = spec.get("caranas") or []
    return len(c) == 4 and c[0] != c[1] and n_lines == 2


def _fits(counts: list[tuple[int, int]], want: list[int]) -> bool:
    """Can the words, in order, be cut at word boundaries into caraṇas of exactly these mātrās?"""
    if len(want) == 1:
        return sum(a for a, _ in counts) <= want[0] <= sum(b for _, b in counts)
    return any(_fits(counts[:k], want[:1]) and _fits(counts[k:], want[1:]) for k in range(1, len(counts)))


@check("T5.5", "Mātrā meter and rhyme", tier=5, method="CODE", severity="major", languages=VERNACULAR)
def matra_meter(ctx, doc, verse):
    meter_id = verse.get("meter") or (doc.get("meter") or {}).get("id")
    if not meter_id:
        return [skip("T5.5", "no meter.id declared")]
    spec = ctx.meters.get(meter_id)
    if not spec:
        return [fail("T5.5", f"meter '{meter_id}' is not defined in data/meters.json", "meter")]
    if spec["kind"] != "matra":
        return [skip("T5.5", "not a mātrā meter (T3.1 scans it)")]
    out, k = [], 0
    for li, line in enumerate(verse["lines"]):
        n = line.get("pada_count", 1)
        want = [spec["caranas"][(k + j) % len(spec["caranas"])] for j in range(n)]
        k += n
        counts = [matras(w["text"]) for w in line["words"]]
        if _fits(counts, want):
            continue
        got = " ".join(f"{w['text']}={a if a == b else f'{a}–{b}'}" for w, (a, b) in zip(line["words"], counts))
        msg = f"line {li + 1} can't be sung as {'+'.join(map(str, want))} mātrās ({got})"
        if line.get("meter_irregular"):
            out.append(flag("T5.5", f"{msg}; recorded as irregular: {line['meter_irregular']}", f"lines[{li}]"))
        else:
            out.append(fail("T5.5", f"{msg}; check the text for a typo", f"lines[{li}]"))
    ends = [syllables(line["words"][-1]["text"])[-1] for line in verse["lines"]]
    if len(ends) == 2 and (ends[0]["onset"], ends[0]["vowel"]) != (ends[1]["onset"], ends[1]["vowel"]):
        out.append(flag("T5.5", f"the lines don't rhyme ({verse['lines'][0]['words'][-1]['text']} / {verse['lines'][1]['words'][-1]['text']})", "lines"))
    return out
