# v17: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v17 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.10a `words.w3.literal.en`: 'cures': allowed only when quoting the phalaśruti and attributed to it
- T4.10a `translations.en.bhavartha`: 'cure': allowed only when quoting the phalaśruti and attributed to it
- T4.10a `annotations.a3.body.en`: 'cure': allowed only when quoting the phalaśruti and attributed to it
- T4.1 `compounds.c2.meaning.hi`: तारक-पुत्र reads in Hindi as son of Tāraka the demon. (suggested: use the wording of words.w2.meaning.hi)
- T4.8 `translations.hi.lines[1]`: पुत्र … पुत्र stacked stiffly; grammatical. (suggested: जिनके बेटे हैं तारने वाले शिव के पुत्र कार्तिकेय, …)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
