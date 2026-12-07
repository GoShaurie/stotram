# v96: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v96 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: bare ground / नंगी भूमि: bare is not in the verse. Small embellishment.
- T4.9 `annotations.a2.body`: bare sand / नंगी रेत: sources say ground of the seashore.
- T4.9 `annotations.a3.body`: śoka first meant a flame: MW lists flame among senses but not priority.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
