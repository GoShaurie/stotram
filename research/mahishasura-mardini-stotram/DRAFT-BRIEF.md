# Drafting notes for this hymn (Mahiṣāsuramardinī Stotram)

Read after `checks/DRAFTING.md` and `docs/EDITORIAL_GUIDE.md`.

- Prefix every checks command with `PATH=/opt/homebrew/bin:$PATH` (the default node is too old; T1.1 crashes without it).
- Lines 1–3 are mostly strings of vocatives to the Goddess (Durgā / Pārvatī), often one long compound per line. Say plainly who
  is meant in each meaning ("O You (the Goddess) who…").
- **Refrain (line 4):** it is copied in from verse 1 by the orchestrator after you finish (words, compounds, padas, translation
  line). Fill it from `drafts/known-words.json` so draft-check passes, but spend no effort on it, write no card or aside on it,
  and keep its English as: "be victorious, be victorious, O You who crushed the buffalo-demon Mahiṣa, You of the lovely braided
  hair, the Mountain's own Daughter!". In the bhāvārtha it is fine to close with "victory, victory to You".
- The text is fixed (majority reading; variants are in `text-report.md`). Write a variant card only when the other reading changes
  the sense; say "the text is also found as X", never who reads it, and not "most printings".
- Meanings: where the story and the commentary agree on a sense (she *killed* the demon), lead with that sense even if the bare
  dictionary gloss is milder; keep the dictionary sense as `literal` / in `alternatives`.
- A component that is a proper name gets the proper-name sense from its dictionary entry in `sense.gloss`, not the adjective.
- Compound types: don't put a possessive ending on a karmadhāraya (X-Y + -inī); resolve as "X ca asau Y-inī ca" or as a bahuvrīhi.
  The outer type must match the vigraha you write.
- `notes` on words are for the reader's benefit: never mention Vidyut, the analyser, or rejected machine splits there.
- A word with an avagraha inside needs the pausa form in its split (śiraḥ + adhi…, not śiras), or T2.2 fails.
- Dictionary ids: `mw-suta` is sutā (daughter); masculine suta is `mw-suta-m`. Before `checks dict` on a stem that differs from an
  existing one only by vowel length, look in `sources/` first so you don't overwrite a file. Cite only dictionary files you opened.
- Stories come from the Devīmāhātmya (`sources/gretil-markandeya-purana-dm.md`, with locators). Cite every verse a card's details
  rest on, quote exactly, and say only what the excerpt says: no "tradition says" resting on a single modern commentary, no link
  between this line and an episode unless an excerpt makes it ("can be heard as…" is the honest form).
- Hindi: natural Hindi. Don't carry Sanskrit words that mislead in Hindi (पान = betel; दुर्धर is opaque: say अदम्य); check that
  each sentence's subject and verb agree after "आपने…".
- Onomatopoeia (drum and anklet syllables) are sound-words: gloss them as the sound, don't force a dictionary sense.
- Concept ids already proposed: mahishasura-mardini, daughter-of-the-mountain, vindhyavasini, shivaduti, madhu-kaitabha,
  lion-mount, chanda-munda. Put new ones in `_new_concepts`.
- More dictionary ids that must not be overwritten: `mw-gana` is gāna (song) and gaṇa (troop) is `mw-gana-group`; `mw-tala` is tāla
  (rhythm) and tala (surface) is `mw-tala-surface`. If you need a stem whose id would clash with one of these (or with any
  same-letters-different-length stem), do NOT run `checks dict` for it; cite the existing file or leave `sense` off and say so.
- Yamaka verses (the same syllables repeated with a new meaning each time, vv. 11 and 17): follow the Sanskrit commentary's
  division of the repeats, give each repeat its own meaning in the word's parts, and say in one card how the repeat works.
- After a line that ends with "!" or ".", start the next line with a capital. In cards, count things exactly ("six of the words
  in this line", not "six words in a row") and never say "some texts" for what a single witness does.
- More reserved ids (do not re-run `checks dict` for these stems; cite the file named): nata "bowed" = `mw-nata-bowed` (v19);
  taṭa "slope, bank" = `mw-tata-slope` (v16); vijita "conquered" = `mw-vijita-conquered` (v17); kala "sweet-sounding" =
  `mw-kala-sweet` (v19); raja = `mw-raja-dust` (v11). `mw-nata` is naṭa, `mw-tata` is tata, `mw-vijita` is vījita, `mw-kala` is kalā,
  `mw-raja` is rāja.
- Verses 18–21 are plain sentences (not chains of vocatives): give every finite verb, subject and object its proper role and head,
  and supply an adhyāhāra only where the sentence really needs one. Verses 18–20 state the fruit of worship; 21 is the closing prayer.
