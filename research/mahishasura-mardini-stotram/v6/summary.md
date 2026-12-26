# v6: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v6 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.10a `annotations.a2.body.en`: 'cure': allowed only when quoting the phalaśruti and attributed to it
- T4.1 `words.w4.meaning`: No word-by-word source supports the sun being made to resound; the sun reading rests on the dictionary, with the other readings in alternatives. A human should decide. (suggested: keep, or promote the hand reading)
- T4.2 `words.w4.components.7.sense`: kara is taken as ray (tigma-kara, the sun), but the commentary takes kara as hand, as in the other two -kare of the verse. A human should decide which leads. (suggested: keep the sun reading (dictionary only), or promote the hand reading)
- T4.8 `translations.hi.bhavartha`: जो वीर होकर आपसे लड़े थे reads stilted. (suggested: उनके वीर पतियों को, जो आपसे लड़े थे,)
- T4.9 `annotations.a3`: sun reading supported only by analogy (citation is tigmadīdhiti); the commentary reads kara as hand, which the card does not mention. A human should decide. (suggested: cite mw-tigmakara; mention the hand reading)
