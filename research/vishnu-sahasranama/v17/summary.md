# v17: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v17 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.1 `words.w4.components.2.meaning`: ādi glossed first, but MW and both translations read at the beginning of an age; that reading is only the alternative. (suggested: Lead with at the beginning of an age; keep first age as the alternative.)
- T4.2 `words.w4.components[1].meaning`: ādi meaning first vs MW sense beginning, commencement; both translations read beginning of the Yuga; make sense.gloss and meaning agree, consider leading with the beginning reading.
- T4.9 `annotations.a2.body`: golden Kṛta age and like salt into water are not in the cited excerpts; minor.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
