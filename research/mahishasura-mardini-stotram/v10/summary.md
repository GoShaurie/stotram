# v10: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 11/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v10 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.8 `translations.hi.lines`: ‘जय’ के घोष की प्रधानता वाले स्तवन में लीन is stiff, Sanskritised Hindi (also in the bhāvārtha). (suggested: उस स्तुति में लीन है जिसमें ‘जय’ का घोष सबसे ऊँचा है)
- T4.8 `translations.en.lines`: absorbed dangles in line 1 (w4). (suggested: whom the whole world praises as it loses itself in a hymn led by the cry jaya)
