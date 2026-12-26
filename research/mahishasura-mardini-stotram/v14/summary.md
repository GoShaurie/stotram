# v14: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 100 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahishasura-mardini-stotram.json --verse v14 --sources greenmesg-mahishasura-mardini,hindupedia-ramachander-mahishasura-mardini,kashikananda-mahishasuramardini-vyakhya,sa-wikisource-mahishasuramardini,sanskritdocuments-bhagavati-padya-pushpanjali,sanskritdocuments-mahishasuramardini-meaning,shlokam-mahishasuramardini,stotranidhi-mahishasuramardini,stotrasamhita-mahishasuramardini --confirm "<your name>"`
- T3.1 `lines[line 3]`: line 3: 24 syllables, śravaṇābharaṇa has 23 (LLLLGLLLLLLGLLGLLGLLGLLG); recorded as irregular: 24 syllables: कुवलय puts four light syllables where the pattern has heavy-light-light; the 30 beats are kept and every witness reads so.
- T4.1 `words.w1.components.5.meaning`: kalā is taken as share (a portion of glow); no word-by-word source takes it so (art / artistically / the moon). Other readings are in alternatives; a human’s call. (suggested: keep, or promote a recorded reading)
- T4.7 `translations.hi.bhavartha`: EN reads the creeper image as curve, HI as delicacy (लता-सा सुकुमार). (suggested: आपका ललाट निर्मल है और लता-सा सुन्दर वक्र है)
- T4.9 `annotations.a1.body`: the commentary gives two alternative explanations; the note merges them as a lotus-face and a moon-face at once. (suggested: So the brow can be heard as soft like the lotus and spotless, curved like the moon.)
