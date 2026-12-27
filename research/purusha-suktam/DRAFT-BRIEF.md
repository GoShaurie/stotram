# Drafting notes for this hymn (Puruṣa Sūkta, Ṛgveda 10.90)

Read after `checks/DRAFTING.md` and `docs/EDITORIAL_GUIDE.md`.

- Prefix every checks command with `PATH=/opt/homebrew/bin:$PATH`.
- The text is fixed: the Ṛgveda reading, 16 mantras. `text-report.md` has the padapāṭha, the variants and Sāyaṇa on odd forms.
- **Fixed wording, so all 16 mantras agree.** पुरुष = "Puruṣa, the cosmic Person" at first mention in a verse, then "Puruṣa" or
  "Him"; Hindi "विराट् पुरुष" then "पुरुष" / "उन्हें", honorific plural (पुरुष हैं, उनका, उनसे). विराज् = "Virāj" (the shining, wide-ruling
  one), Hindi "विराज्". यज्ञ = "sacrifice", Hindi "यज्ञ". देवाः = "the gods" / "देवता". साध्याः = "the Sādhyas" / "साध्य देव".
  "offering" for हविस्, never "oblation". Repeated words and phrases (yat puruṣeṇa haviṣā, sādhyā(ḥ), ajāyata, tasmād yajñāt sarvahutaḥ)
  get the same split, root and part meanings as in `known-words.json`.
- **Vedic forms are regular Vedic, not mistakes.** Analyse from the padapāṭha. When the generator can't make one (lost augment,
  -ā for -āni or -au, an ending dropped, a perfect or aorist the tool lacks), put `irregular: {note}` on that pada with a one-line
  reason and the padapāṭha form. Never use it on a form that is regular.
- A line whose pāda doesn't count 8 (11 in v16) already has `meter_irregular` in the skeleton. Copy it.
- **Say only what the mantra says.** The mantra's words go in meanings and bhāvārtha. Vedānta, Vaiṣṇava and ritual readings
  (Puruṣa = Nārāyaṇa, the sacrifice as an inward, mental one, the three feet as the unmanifest) go in a card, framed with
  "tradition holds…" / "in the Vaiṣṇava reading…" / "in the Vedānta reading…". Never name Sāyaṇa or a translator in visible text.
- Bhāvārtha: tell it directly ("From that sacrifice came…"). No "the poet", no "the hymn says".
- **v12 (the four varṇas):** translate exactly: the brāhmaṇa *was* His mouth, the rājanya was *made* the arms (kṛtaḥ is singular), the thighs were
  what the vaiśya is, the śūdra *was born from* the feet. No ranking word the mantra doesn't have, no apology, no modern polemic.
  A card may show that all four are one body, resting only on what the excerpts say.
- Cite the hymn as `stotram-text`, its padapāṭha or other Ṛgveda hymns as `rigveda`, Sāyaṇa as `sayana-rigveda`. Upaniṣads, Gītā,
  Manusmṛti, purāṇas: use the `source:` id in the excerpt's header.
- Cards: 2–4 per mantra, each a picture, story, layered meaning or sense-changing variant. A variant card says "the text is also
  found as X" and never who reads it. Look in `context.json` before repeating an earlier mantra's point: link to it instead.
- Count and quote exactly. Never write "all the Vedas" or "every text" unless the excerpts show it.
- `notes` on words: never mention Vidyut or the analyser.
- Dictionary ids drop vowel length (`mw-shiva` could be śiva or śivā). Before `checks dict` on a stem, look in `sources/` for a file
  with the same letters; if one exists for a different word, don't run it: leave `sense` off and say so in your report.
- Concept ids to use where they fit (existing across the library or planned for this hymn): cosmic-person, more-than-the-world,
  first-sacrifice, virat, born-from-the-sacrifice, one-body-of-society, cosmos-as-body, vishvarupa, yajna. Others go in `_new_concepts`.
- Hindi: natural Hindi; plural and gender agreement throughout ("उनके मन से चन्द्रमा उत्पन्न हुआ").
- **Citing ancient texts:** cite the evidence id itself (`gretil-bhagavadgita`, `wikisource-rv-10-90-sayana`, `wikisource-mundaka`…): these are
  registered as ancient with a clean label, so the reader sees them. Every card needs at least one such citation with a verbatim quote.
- Dictionary entries for every stem of the padapāṭha are already saved; you should rarely need `checks dict`.
- "A thousand" stands for "beyond counting" and "ten fingers" for "beyond all measure" in the old explanation: give the literal
  number in the meanings, the sense in a card.
- **v5 only (and any mantra naming Virāj): Hindi says plain "पुरुष"**, not "विराट् पुरुष", because विराट् is a form of the name विराज् and the two figures would blur.
