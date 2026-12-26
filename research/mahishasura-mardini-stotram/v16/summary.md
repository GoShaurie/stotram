# v16: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v16 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.9b `compounds.c3.structure`: brackets make (jita…mauli-pada)-(…kumbha) a unit, but the vigraha treats these as two separate qualifiers of the breasts. A human should decide. (suggested: ((jita-((kanaka-acala)-(mauli-pada)))-(((ūrjita-(nirbhara-kuñjara))-kumbha)-kucā)))
