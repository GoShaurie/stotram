# v136: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v136 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p2`: Vidyut's lexicon lacks the stem 'nandakin'; it reads the form only as ['naṃdaki Pum Prathama Dvi', 'naṃdaki Pum Dvitiya Dvi', 'naṃdaki Pum Sambodhana Dvi']
- T2.5 `p1.morph.stem`: stem 'śaṅkhabhṛt' equals the inflected form; check it is the prātipadika
- T3.1 `lines[line 3 pāda 1]`: line 3 pāda 1: 7 syllables, anuṣṭubh (pathyā) has 8 (GGLLLGL); recorded as irregular: Prose refrain that closes the thousand names; recited, not metrical.
- T3.1 `lines[line 3 pāda 2]`: line 3 pāda 2: 7 syllables, anuṣṭubh (pathyā) has 8 (LGGLLLL); recorded as irregular: Prose refrain that closes the thousand names; recited, not metrical.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
- T1.9 `v139.p2`: 'idam' is analysed differently in v138 and v139; fine if the context differs, but say why
