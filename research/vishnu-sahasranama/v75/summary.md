# v75: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 4/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v75 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'artho'nartho' into arthaḥ + anarthaḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'mahākośo' into mahā + kośaḥ; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'mahābhogo' into mahā + bhogaḥ; verify by hand
- T4.5 `words.w7.meaning.hi`: Hindi meaning and both translation lines render bhoga as bliss (आनन्द / great joy), the traditional gloss; MW gives enjoyment. Bliss is attributed in alternatives and a3.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
