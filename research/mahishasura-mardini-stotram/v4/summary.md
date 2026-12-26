# v4: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v4 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.1 `words.w3.components.6.meaning`: component śuṇḍa is glossed skilled/निपुण but the word meaning now says famed/प्रसिद्ध (commentary: śauṇḍo vikhyātaḥ). (suggested: component meaning famed/प्रसिद्ध; align compounds.c2.meaning)
- T4.9 `annotations.a1`: This line spreads that one stroke across a whole battlefield states a link no excerpt makes. (suggested: The line can be heard as that one stroke spread across a whole battlefield)
- T4.9 `annotations.a2`: Most printings have śuṇḍa: the witnesses are mainly web texts; the printed edition reads śauṇḍa. (suggested: Most versions of the text have śuṇḍa here)
