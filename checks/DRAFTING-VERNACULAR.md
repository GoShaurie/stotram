# Drafting brief: Awadhi and other vernacular texts

Read `checks/DRAFTING.md` first. Everything there about meanings, translations, annotations, citations, plain language and
review applies. This page says what is **different** when the file's `language` is `awa` (Awadhi), `bra` or `hi`.

**Match `checks/example-verse-awadhi.json`** (a judged verse) instead of `checks/example-verse.json`; don't read the Sanskrit example.

## Leave out
`compounds`, `padas`, `anvaya`, and every word's `sandhi`. There is no Pāṇinian layer. Don't analyse Awadhi as Sanskrit.

## Each word
```json
"w4": {
  "padaccheda": [{ "sa": "जसु", "iast": "jasu" }],
  "components": [{ "sa": "जसु", "iast": "jasu", "meaning": { "en": "glory", "hi": "यश" } }],
  "vernacular": { "origin": "ardhatatsama", "source_form": { "sa": "यशस्", "iast": "yaśas" }, "pos": "noun",
                  "form": "-u: plain object, as often in Awadhi", "hindi": "यश" },
  "meaning": { "en": "the glory (of Rāma)", "hi": "(राम का) यश" },
  "confidence": "high", "sources": ["…", "…"]
}
```
- `padaccheda` and `components`: the word itself. Split only a real joined word (पवनकुमार = पवन + कुमार), each part spelled as
  in the text with a one-word meaning.
- `vernacular.origin`: tatsama (Sanskrit, unchanged) · ardhatatsama (Sanskrit in a softened spelling: गुन ← गुण, बिमल ← विमल) ·
  tadbhava (worn down through Prakrit: हाथ ← हस्त) · deshaja (local) · videshi (Persian, Arabic; add `lang` to `source_form`) ·
  unknown (say so rather than guess). `source_form` is the Sanskrit word where the
  dictionaries give one; if they give only a Prakrit form, use it with `"lang": "pra"`. All but deshaja and unknown need `source_form`: stem, Devanagari and exact IAST.
  A Sanskrit word that only gains a final *a* or takes the nominative as its stem (*hanumāna* ← *hanumat*) is ardhatatsama. But a Sanskrit nominative used exactly as it stands (*rājā*, *mātā*, *tapasvī*) is tatsama, and so is one whose last vowel is only lengthened for the rhyme (*dāsā*, *nāmā*). When
  dictionaries disagree on the origin, give the best supported one, say so in `form`, and set confidence to medium.
- `concepts`: use the ids in `context.json`; the themes are already chosen, so don't propose new ones.
- `pos`: noun, proper-noun, pronoun, adjective, numeral, verb, participle, absolutive, adverb, postposition, conjunction,
  particle, interjection.
- `form` (data only, never shown): what the ending does. `hindi`: the same word in modern Hindi.
- `metri_causa`: only when a vowel is lengthened or shortened for the meter or rhyme (*nāmā* for *nāma*), and how.
- Supplied words go in `adhyahara` with ids x1…, `role` (e.g. `kartā`, `kriyā`), `head: null`, no `morph`. Give the Awadhi or
  Hindi word in `sa`. This overrides the `head` rule in `DRAFTING.md`.
- *jaya* / *jai* as a greeting is a noun ("victory"), with a supplied "to you" (आपकी, `sambandha`): meaning "victory (to you)", "(आपकी) जय".
- के / को / का / की / कै meaning "of" or "for": postposition, tadbhava, `source_form` कृत (*kṛta*), confidence medium, `form`: "'of', linking X to Y"
  (cite platts and hindi-shabdasagara, which have the का entry). Don't call *ke* a plural or bring in the modern का/के/की contrast.
- `source_form` for a numeral or pronoun is its stem (*tri* for *tihum̐*).

## Reading Awadhi
- Decide who does what from the endings, not from modern Hindi. *-aũ* "I do"; *-ai, -ahi* "he does"; *-ahĩ* "they do"; *-ahu, -o* "you
  do" or a request; *-i, -ike* "having done"; *mahã* "in"; *tẽ, te* "from"; *kahã* "to"; *jehi, tehi* "whom, him".
- An unmarked noun may be "of", "in" or "by". If two readings are really open, translate the better supported one and put the
  other in `alternatives`.
- Spelling in the text is right as it stands. Never correct it towards Sanskrit or Hindi, in any field.
- IAST follows the Devanagari letter by letter, with every inherent *a* (*hanumāna*), candrabindu as m̐ (*tihum̐*) and ड़ as ṛ.
  `draft-check` prints the exact form when yours differs.

## In Hindi

- रामचरितमानस and मानस are masculine (मानस कहता है, मानस में आता है); रामायण and चौपाई are feminine. वन्दना करना takes की: हनुमान जी की वन्दना.
- The bhāvārtha adds no quality the verse doesn't state (not even "simple" for a grass thread), in Hindi or English.

## Before draft-check
Run `export PATH=/opt/homebrew/bin:$PATH` in the same command: the validator needs Node 26. Annotation `kind` is one of context,
mythology, wordplay, sound, theology, grammar, variant, cross-reference.

## In English
Names keep IAST (*Rāma*, *Hanumān*, *Tulsīdās*). A signature verse (`kind: "bhanita"`) is the poet speaking: "I, Tulsīdās".

## Evidence
Dictionary files are per verse: `hindi-shabdasagara.md`, `platts.md`, `turner-cdial.md`. For the Sanskrit word behind an Awadhi one,
`checks dict <file> --verse <v> --stems <iast>` fetches Monier-Williams (nothing is fetched
in advance). There is no `analyzer.json`.

**Read `research/hanuman-chalisa/fulltext/story-notes.md` for the Chalisa**: popular stories that have no old source. Never present those as
scripture, and never cite a passage for something it doesn't say. A verse with nothing citable to tell may have one annotation, or only asides.

**Read `research/hanuman-chalisa/used-stories.md` too**: stories other verses already tell. Tell a different one, or link to it in half a sentence. If the only story
in the pack is already used, write one card or only asides.
