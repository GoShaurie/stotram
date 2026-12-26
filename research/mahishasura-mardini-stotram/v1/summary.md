# v1: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 17/19 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v1 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.10 `p9`: Vidyut's lexicon lacks the stem 'bhagavatī'; it reads the form only as ['bhagavat Napumsaka Saptami Eka', 'bhagavat Pum Saptami Eka', 'bhagavat Stri Sambodhana Eka']
- T2.4 `p6`: could not generate from the stated analysis: girivaravinDyaSiro'DinivAsinI must be an SLP1 string.
- T2.8b `compounds.c9`: vigraha adds possessive -in to a karmadhāraya (bhūri-kuṭumba). A human should decide. (suggested: resolve as भूरिः च असौ कुटुम्बिनी च, or note the exception)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
