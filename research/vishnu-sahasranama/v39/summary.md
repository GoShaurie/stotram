# v39: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v39 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p6`: Vidyut's lexicon lacks the stem 'ahan'; it reads the form only as ['aha Pum Prathama Eka']
- T4.4 `words.w7.meaning`: Saṃvatsara: why Viṣṇu is 'the Year' (Time as His form) is only in the a2 card, not on the word.
- T4.4 `words.w8.meaning`: Vyāla: 'ungraspable like a snake' sits only in alternatives / card; main meaning reads just 'the Serpent'.
- T4.9 `annotations.a3.body`: vyāla card: 'wild elephant' / 'dangerous' not in MW (gives 'vicious elephant', 'vicious, wicked'); hand/mind elaboration goes beyond 'ungraspable like a serpent'.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
