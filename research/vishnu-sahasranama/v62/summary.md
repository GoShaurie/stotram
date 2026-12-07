# v62: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 0/6 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v62 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'yugādikṛdyugāvarto' into yuga + ādi + kṛt + yuga + āvartaḥ; verify by hand
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'naikamāyo' into naika + māyaḥ; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'adṛśyo' into a + dṛśyaḥ; verify by hand
- T2.5 `p1.morph.stem`: stem 'yugādikṛt' equals the inflected form; check it is the prātipadika
- T2.5 `p8.morph.stem`: stem 'sahasrajit' equals the inflected form; check it is the prātipadika
- T2.5 `p9.morph.stem`: stem 'anantajit' equals the inflected form; check it is the prātipadika
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
