# v15: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v15 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.5 `p3.morph.stem`: stem 'mahat' equals the inflected form; check it is the prātipadika
- T2.5 `p7.morph.stem`: stem 'mahat' equals the inflected form; check it is the prātipadika
- T2.5 `p11.morph.stem`: stem 'mahat' equals the inflected form; check it is the prātipadika
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
