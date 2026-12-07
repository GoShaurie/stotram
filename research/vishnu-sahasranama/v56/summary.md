# v56: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v56 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.5 `p4.morph.stem`: stem 'śiṣṭakṛt' equals the inflected form; check it is the prātipadika
- T4.9 `annotations.a3.body`: a3 says the Chāndogya says 'the Self's wish is truth' but the excerpt has 'Truth is His resolve'; 'Siddhi-sādhana also brings it about' lacks a citation for name 255 (Sastry/Krishnananda 255 are in the pack). (suggested: Say 'His wish'; add Krishnananda name 255 citation.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
