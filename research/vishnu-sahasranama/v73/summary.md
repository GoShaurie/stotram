# v73: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v73 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'prāṇadaḥ' into prāṇa + da; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'śatrughno' into śatru + ghnaḥ; verify by hand
- T4.9 `annotations.a3.body`: vast cosmic form that fills the space from earth to heaven is a gloss on Vairāja beyond Sastry 415 (born as Vairaja in the middle region between earth and heaven); same in Hindi and w10.alternatives.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
