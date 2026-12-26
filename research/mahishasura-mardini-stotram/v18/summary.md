# v18: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 23/27 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v18 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.1 `words.w17.padaccheda`: Vidyut's sandhi rules can't split 'parampadamityanuśīlayato' into param + padam + iti + anuśīlayataḥ; verify by hand
- T2.5 `p24.morph.stem`: stem 'kim' equals the inflected form; check it is the prātipadika
- T3.5 `translations.en.lines.1`: home of all good fortune / समस्त सौभाग्य के धाम add all, which no pada says; a mild intensifier. (suggested: home of good fortune / हे सौभाग्य के धाम)
- T4.4 `words.w8.meaning`: कमले is glossed only as the name; the verse plays on kamala/kamalā. A human should decide whether to say what the name means. (suggested: O Kamalā, Lakṣmī, goddess of good fortune)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
