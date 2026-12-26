# v9: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v9 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: Mother, Singers and for You come from no pada (en and hi). A human should decide whether this paraphrase is acceptable. (suggested: drop them)
- T4.8 `annotations.a2.body.hi`: झुके हुए दुखियों reads as sufferers who are stooped, not the distressed who bow to her. (suggested: शरण में आकर प्रणाम करने वाले दुखियों के लिए)
- T4.8 `translations.hi.lines[0]`: अभिनय के बीच के नृत्य में stacks के-phrases and reads stiffly. (suggested: …अभिनय के बीच होने वाले नृत्य में रमती हैं)
