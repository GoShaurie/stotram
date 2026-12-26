# v11: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v11 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.8b `compounds.c3.vigraha`: A judge reported one भ्रमर too many in the vigraha, but its suggested text is identical to the current value (सुनयनविभ्रमरभ्रमरभ्रमरभ्रमरा); recorded by the orchestrator as a flag for a human to confirm the count. (suggested: no change)
- T4.9 `annotations.a2.citations`: body says the moon is where the night takes shelter; the quoted shlokam phrase applies that to the Goddess. (suggested: quote the running translation instead)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
