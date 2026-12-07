# v25: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 16/16 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v25 --sources mahabharata-anushasana-149,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.4 `words.w14.meaning`: w14 viṣṇum is an epithet but no derivation of the name is given (same_as v1/w2); a human should confirm the name is explained elsewhere.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
