# v119: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v119 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'guṇabhṛnnirguṇo' into guṇabhṛt + nirguṇaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'prāgvaṃśo' into prāk + vaṃśaḥ; verify by hand
- T2.5 `p2.morph.stem`: stem 'bṛhat' equals the inflected form; check it is the prātipadika
- T2.5 `p5.morph.stem`: stem 'guṇabhṛt' equals the inflected form; check it is the prātipadika
- T4.9 `annotations.a3.body`: vaṃśavardhana: card says tradition hears vardhana "cutting"; sources only say "or dissolver"; the cutting link (separate MW homonym) is the drafter's.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
