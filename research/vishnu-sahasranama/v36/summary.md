# v36: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 11/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v36 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'lohitākṣaḥ' into lohita + akṣa; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'trikakub' into tri + kakubh; verify by hand
- T4.9 `annotations.a1.citations`: Kṛṣṇa as Arjuna name is in mw-krshna but not quoted; "In the Mahābhārata" for Devakī son detail — MW sources it to Hariv./Purāṇas. (suggested: Quote the Arjuna sense; say "In the epics and Purāṇas".)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
