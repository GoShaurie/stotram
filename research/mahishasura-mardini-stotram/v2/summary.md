# v2: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 16/18 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v2 --sources greenmesg-mahishasura-mardini,gretil-markandeya-purana-dm,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T3.1 `lines[line 3]`: line 3: 24 syllables, śravaṇābharaṇa has 23 (LLLLGLLLLLLGLLGLLGLLGLLG); recorded as irregular: 24 syllables: दितिसुत puts four light syllables where the pattern has heavy-light-light; the 30 beats are kept and every witness reads so.
- T4.1 `words.w3.components`: component marṣiṇī is glossed one who bears with, but the word meaning is destroyed Durmukha (commentary: marṣayati nāśayati). A human should decide whether the component may differ from the leading meaning. (suggested: give the component both senses, or accept)
- T4.9 `annotations.a1`: Tradition explains marṣiṇī here as she who destroys rests on a single commentary. A human should decide whether Tradition overstates this. (suggested: soften)
