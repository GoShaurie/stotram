# v27: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/6 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v27 --sources gita-press-vishnu-sahasranama-hindi,mahabharata-anushasana-149,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: Closing sentence "Everything that is begins in Him and rests on Him" (and the Hindi) goes a little beyond ādibhūta/bhūbhṛt; "mighty over all" slightly widens prabhaviṣṇu. Human to decide.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
