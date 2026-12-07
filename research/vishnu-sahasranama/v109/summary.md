# v109: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v109 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'mānado' into māna + daḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'sumedhā' into su + medhāḥ; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'medhajo' into medha + jaḥ; verify by hand
- T2.1 `words.w9.padaccheda`: Vidyut's sandhi rules can't split 'satyamedhā' into satya + medhāḥ; verify by hand
- T2.5 `p5.morph.stem`: stem 'trilokadhṛk' equals the inflected form; check it is the prātipadika
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
