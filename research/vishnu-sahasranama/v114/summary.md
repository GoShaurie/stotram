# v114: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v114 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'ratnanābhaḥ' into ratna + nābha; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'sulocanaḥ' into su + locana; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'vājasanaḥ' into vāja + sana; verify by hand
- T2.1 `words.w10.padaccheda`: Vidyut's sandhi rules can't split 'sarvavijjayī' into sarva + vid + jayin; verify by hand
- T4.1 `words.w6.meaning`: arka: main meaning "the Sun" (MW) but all three name-by-name sources give "the worshipped" (kept as alternative). Human: which should lead?
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
