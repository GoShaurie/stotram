# v128: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v128 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p7`: 'sat' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['saṃta Pum Prathama Eka', '√saṃst Lat Prathama Dvi']
- T4.2 `words.w5.meaning`: vīrahā main meaning 'strikes down the mighty' (MW vīra-han); all three commentaries read name 927 as vi+ira+han 'ends the many paths of rebirth' (sastry-1927, krishnananda, gita-press). Recorded as alternative; human to decide which leads. (suggested: Consider leading with the traditional liberation sense.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
