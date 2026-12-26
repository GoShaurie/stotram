# v15: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v15 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.3 `words.w2.components[4].meaning.hi`: Hindi gives only the literal रँगे (also रँग उठे हैं in compounds.c2.meaning.hi). (suggested: सुहावने बने / सुहावने हो उठे हैं)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
