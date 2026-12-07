# v19: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v19 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.5 `annotations.a2.body`: States Viṣṇu alone is the great Self, with powers no one can imagine as plain fact (hi same); that reading is Śaṅkara's (sastry-1927, MBh 13.149.13), not attributed. (suggested: Mark it as the traditional/Advaita reading, en and hi.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
