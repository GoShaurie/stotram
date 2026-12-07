# v91: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v91 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.5 `p7.morph.stem`: stem 'saṃnyāsakṛt' equals the inflected form; check it is the prātipadika
- T2.5 `p10.morph.stem`: stem 'niṣṭhā' equals the inflected form; check it is the prātipadika
- T3.5 `translations.hi.lines.1.0.text`: Hindi gives śama as मन का ठहराव; "mind" is not in the verse (only Krishnananda supports it). Human: keep or drop मन का.
- T4.7 `translations.hi.lines.1.0.text`: HI मन का ठहराव vs EN plain Calm: align granularity.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
