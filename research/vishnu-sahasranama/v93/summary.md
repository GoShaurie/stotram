# v93: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v93 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p3`: 'saṅkṣeptṛ' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['√saṃkṣip Lut Prathama Eka']
- T2.5 `p4.morph.stem`: stem 'kṣemakṛt' equals the inflected form; check it is the prātipadika
- T3.5 `translations.en.lines[0][1].text`: Nivṛttātmā rendered turned away from the world / संसार से विरत; sources say from sense objects / material pleasures. Human: keep or narrow.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
