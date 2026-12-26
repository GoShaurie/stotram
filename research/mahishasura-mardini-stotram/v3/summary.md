# v3: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/16 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v3 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.8 `annotations.a1.body.en`: drinks a fine drink again and again repeats the word. (suggested: drinks deep of a choice drink, again and again)
- T4.8 `annotations.a3.body.hi`: quoted gloss ends on a bare में. (suggested: ‘कैटभ का नाश करने वाले (विष्णु) के रास में’ की तरह भी पढ़ा जा सकता है)
- T4.8 `words.w9.literal.hi`: कैटभ को तोड़ने वाली is a calque. (suggested: हे कैटभ का भंजन करने वाली)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
