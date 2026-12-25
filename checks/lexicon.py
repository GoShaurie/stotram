"""Word analyses already done elsewhere in the library, reused to save tokens.

- Drafters get `drafts/known-words.json` (from `prepare`): earlier analyses of the same surface forms, to copy and adapt
  instead of re-deriving them.
- Judges get bundles where a word whose split and roots are identical to an already verified entry carries
  `same_as` instead of its `components`: that part was judged before.
Also: `dumps`, a compact JSON writer for files agents read (small nodes inline, short lines, no deep indentation).
"""
from __future__ import annotations

import json
import re

from .core import ROOT

DONE = {"ai_verified": 1, "reviewed": 2, "scholar_approved": 3}  # verified statuses, ranked
CARRY = ("padaccheda", "sandhi", "components", "vernacular", "meaning", "literal", "epithet", "notes", "alternatives")
SAME = ("padaccheda", "components", "vernacular")  # the context-free part of an analysis (sandhi depends on the next word)


def norm(iast: str) -> str:
    """Surface form as a lookup key: lowercase, final anusvāra and m treated alike."""
    return re.sub(r"ṃ$", "m", iast.strip().lower())


def library(stotram_id: str, verse_id: str, drafts_from_same: bool = True, language: str = "sa") -> dict[str, list[tuple]]:
    """norm(iast) → [(rank, ref, status, entry)], best first. Verified verses from every stotram; with drafts_from_same,
    also unverified verses of this stotram (refrains while earlier verses are still being judged). Skips this verse.
    Only stotrams in the same language: an Awadhi word's analysis is no use for its Sanskrit lookalike, or the reverse."""
    out: dict[str, list[tuple]] = {}
    for f in sorted((ROOT / "data" / "stotrams").glob("*.json")):
        doc = json.loads(f.read_text(encoding="utf-8"))
        same = doc["id"] == stotram_id
        if doc.get("language", "sa") != language:
            continue
        for v in doc.get("verses", []):
            status = (v.get("review") or {}).get("status", "")
            if (same and v["id"] == verse_id) or (status not in DONE and not (same and drafts_from_same)):
                continue
            for line in v.get("lines", []):
                for w in line["words"]:
                    e = (v.get("words") or {}).get(w["id"])
                    if not e or not e.get("components"):
                        continue
                    rank = (DONE.get(status, 0), same)  # verified beats draft; then this stotram first
                    out.setdefault(norm(w["iast"]), []).append((rank, f"{doc['id']}/{v['id']}/{w['id']}", status, e))
    for k in out:
        out[k].sort(key=lambda t: t[0], reverse=True)
    return out


def known_words(doc: dict, verse: dict) -> dict:
    """For the drafter: this verse's words that were analysed before, with the best earlier analysis."""
    lib = library(doc["id"], verse["id"], language=doc.get("language", "sa"))
    out = {}
    for line in verse["lines"]:
        for w in line["words"]:
            hits = lib.get(norm(w["iast"]))
            if not hits:
                continue
            _, ref, status, e = hits[0]
            item = {"iast": w["iast"], "from": ref, "status": status, "entry": {k: e[k] for k in CARRY if k in e}}
            others = {h[3]["meaning"]["en"] for h in hits[1:] if h[3].get("meaning", {}).get("en") != e.get("meaning", {}).get("en")}
            if others:
                item["other_meanings"] = sorted(others)[:3]
            out[w["id"]] = item
    return out


def _same(a: dict, b: dict) -> bool:
    pick = lambda e: json.dumps({k: e.get(k) for k in SAME}, sort_keys=True, ensure_ascii=False)
    return pick(a) == pick(b)


def strip_verified(doc: dict, verse: dict, words: dict | None) -> dict | None:
    """For judge bundles: replace components of words identical to a verified earlier entry with `same_as`."""
    if not words:
        return words
    lib = library(doc["id"], verse["id"], drafts_from_same=False, language=doc.get("language", "sa"))
    iast = {w["id"]: w["iast"] for line in verse["lines"] for w in line["words"]}
    out = {}
    for wid, e in words.items():
        hit = next((h for h in lib.get(norm(iast.get(wid, "")), []) if _same(h[3], e)), None)
        if hit:
            e = {k: v for k, v in e.items() if k not in ("components", "vernacular")}
            e["same_as"] = hit[1]
        out[wid] = e
    return out


def dumps(node, limit: int = 200, _ind: int = 0) -> str:
    """JSON for agents to read: a node goes on one line if it fits in `limit` chars, else it's expanded with a
    one-space indent. ~20% smaller than indent=2 and far fewer lines, with no line long enough to be truncated."""
    flat = json.dumps(node, ensure_ascii=False, separators=(", ", ": "))
    if len(flat) <= limit or not isinstance(node, (dict, list)) or not node:
        return flat
    pad = " " * (_ind + 1)
    if isinstance(node, dict):
        body = ",\n".join(f"{pad}{json.dumps(k, ensure_ascii=False)}: {dumps(v, limit, _ind + 1)}" for k, v in node.items())
        return "{\n" + body + "\n" + " " * _ind + "}"
    return "[\n" + ",\n".join(pad + dumps(v, limit, _ind + 1) for v in node) + "\n" + " " * _ind + "]"
