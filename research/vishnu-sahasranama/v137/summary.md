# v137: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 100 → 0. 8/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v137 --sources stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p7`: Vidyut's lexicon lacks the stem 'nandakin'; it reads the form only as ['naṃdaki Pum Prathama Dvi', 'naṃdaki Pum Dvitiya Dvi', 'naṃdaki Pum Sambodhana Dvi']
- T4.9 `words.w2.aside`: Asides on w2/w4/w5 name the mace Kaumodakī, conch Pāñcajanya and discus Sudarśana without a citation or link; standard Vaiṣṇava lore. Human: source or link to where first cited.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
