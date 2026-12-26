# v12: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v12 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: bhāvārthas add the forest’s own company and turn graceful with young shoots into a simile. A human should decide. (suggested: say only what the verse says)
- T4.3 `words.w1.meaning`: says Her own eyelashes are Her wrestler but never says what the image means (a mere movement of Her lashes does the rival wrestler’s work). (suggested: …and a mere flicker of Your eyelashes is wrestler enough to meet them)
- T4.8 `translations.en.lines.0`: the bout where the finest of wrestlers have joined the great battle and Your wrestler is Your own eyelashes is hard to follow. (suggested: O You who enjoy the bout where the finest wrestlers throng the great battle, and Your own eyelashes serve as Your wrestler,)
- T4.8 `translations.hi.lines.1`: reads as if the whole group, jasmine and crickets included, has huts. (suggested: आप चमेली, झींगुरों और लताओं से बनी झोपड़ियों वाली भील स्त्रियों के समूह से घिरी हैं,)
