# v20: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 21/23 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v20 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.10 `p7`: derived verb (ṇic) not under √kūl in Vidyut's lexicon: ['√kūli Lat Prathama Eka']
- T2.8b `compounds.c4`: printed bhavatīkṛpayā is irregular (regular bhavatkṛpā) and not marked so. (suggested: add a sentence to compounds.c4.note)
- T4.1 `words.w3.components`: alam as completely has no word-by-word support; the dictionary gives enough, sufficient. A human should accept or reject. (suggested: enough, fully)
- T4.2 `words.w3.components[2].meaning`: alam glossed completely; not attested in the evidence. A human should decide. (suggested: note it as an extension of enough, sufficiently)
- T4.8 `translations.en.lines.0`: full with all its phases is unidiomatic. (suggested: full in all its phases,)
- T4.8 `translations.en.lines.2`: But my wish, …, by Your grace how much more surely is it fulfilled! reads stiltedly. (suggested: …by Your grace is all the more surely fulfilled!)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
