# v21: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/21 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v21 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T2.1 `words.w12.padaccheda`: Vidyut's sandhi rules can't split 'tathā'numitāsi' into tathā + anumitā + asi; verify by hand
- T2.10 `p11`: Vidyut's lexicon lacks the stem 'jananī'; it reads the form only as ['janani Pum Prathama Dvi', 'janani Pum Dvitiya Dvi', 'janani Pum Sambodhana Dvi']
- T2.5 `p11.morph.stem`: stem 'jananī' equals the inflected form; check it is the prātipadika
- T3.1 `lines[line 1]`: line 1: syllable(s) [15] break śravaṇābharaṇa (got LLLLGLLGLLGLLGGLGLLGLLG); recorded as irregular: कृपयैव त्वया does not fit the pattern (31 beats, a heavy syllable out of place); it is the reading of nearly every witness, and the metrical variant करुणापरया is rare.
- T4.9 `annotations.a2.body`: A statement, not a request… is right for apākurute, but the translations in evidence render the line as a plea. (suggested: add: Worded as a statement, it is often heard as a prayer: may She take it away.)
- T1.9 `v19.p7`: 'kim' is analysed differently in v18 and v19; fine if the context differs, but say why
