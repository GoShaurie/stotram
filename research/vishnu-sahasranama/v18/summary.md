# v18: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 4/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v18 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'lokapradhānasya' into loka + pradhāna; verify by hand
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'jagannāthasya' into jagat + nātha; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'bhūpate' into bhū + pati; verify by hand
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
