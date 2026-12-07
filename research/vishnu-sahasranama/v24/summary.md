# v24: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 24/25 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v24 --sources mahabharata-anushasana-149,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'viyadasuranilaś' into viyat + asuḥ + anilaḥ; verify by hand
- T2.1 `words.w19.padaccheda`: Vidyut's sandhi rules can't split 'suranarakhagagobhogigandharvadaityaiś' into sura + nara + khaga + go + bhogi + gandharva + daityaiḥ; verify by hand
- T2.10 `p26`: derived verb (yaṅ) not under √ram in Vidyut's lexicon: ['√raṃramya Lat Prathama Eka', '√raṃram Lat Prathama Eka']
- T2.5 `p5.morph.stem`: stem 'viyat' equals the inflected form; check it is the prātipadika
- T4.4 `words.w24.meaning`: w24 Viṣṇu is an epithet glossed only as Viṣṇu; no derivation (mw: All-pervader, from √viṣ). Human to decide whether to add one or rely on an earlier note.
- T4.9 `annotations.a2.body`: (1) "Three of the four printings read vāsteyam abdhiḥ" counts stotranidhi, whose quote is OCR-garbled (वास्तेयमद्दिः). (2) MW vāsteya gives only "being in / resembling the bladder"; "the ocean is the great belly" is an inference from vasti (lower belly). (suggested: Note the garbled witness; say "so the ocean is read as His belly".)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
