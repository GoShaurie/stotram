# v8: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v8 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T4.2 `words.w3.components`: second raṅga (in bahu-raṅga) is glossed only as colour, but the main reading takes bahu-raṅga as in many ways. (suggested: colour, here: variety / रंग, यहाँ: विविधता)
- T4.8 `translations.hi.lines[0]`: धनुष थामे जब आपके अंग… reads as if the limbs hold the bow; the जब…तो sentence sits awkwardly before the जिन्होंने clauses. (suggested: हे देवी, धनुष थामे हुए जिनके, रण-रूपी उत्सव के स्पर्श से फड़कते अंगों पर, कंगन नाच उठते हैं;)
- T4.8 `translations.hi.lines[2]`: बालक चहल-पहल करते is not idiomatic Hindi. (suggested: दौड़ते-फिरते)
