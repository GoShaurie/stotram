# v7: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v7 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'nijahuṅkṛtimātranirākṛtadhūmravilocanadhūmraśate' into nija + hum + kṛti + mātra + nirākṛta + dhūmravilocana + dhūmra + śate; verify by hand
- T4.9 `annotations.a3.body`: her message is quoted as come, and let my jackals be filled; in 88.26 the invitation is conditional (if you want battle, then come). (suggested: if it is battle you want, come, and let my jackals be filled with your flesh)
