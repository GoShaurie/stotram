# v115: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/6 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v115 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'mahāhrado' into mahā + hradaḥ; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'mahāgarto' into mahā + gartaḥ; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'mahābhūto' into mahā + bhūtaḥ; verify by hand
- T4.3 `words.w1.meaning`: suvarṇabindu: meaning leads with literal "Golden Drop"; all witnesses read it as golden-limbed or the Om name (kept as alternatives). Human: lead with traditional sense?
- T4.3 `words.w4.meaning`: mahāgarta: only literal "Great Chasm"; traditional sense (Māyā hard to cross) only in alternatives.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
