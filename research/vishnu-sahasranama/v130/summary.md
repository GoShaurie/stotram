# v130: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 300 → 0. 4/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v130 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'anādirbhūrbhuvo' into anādiḥ + bhūḥ + bhuvaḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'janajanmādirbhīmo' into jana + janma + ādiḥ + bhīmaḥ; verify by hand
- T2.10 `p3`: Vidyut's lexicon lacks the stem 'bhū'; it reads the form only as ['bhuva Pum Prathama Eka']
- T4.1 `words.w1.components.2.meaning`: bhū glossed support; MW sense is place of being; support is backed by all three commentaries. Human to decide.
- T4.2 `words.w1.components[2].sense`: bhū component meaning support (from commentaries) vs cited MW sense place of being/world; MW also has m. N. of Viṣṇu.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
