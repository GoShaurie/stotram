# v89: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 2/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v89 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'bhagahā''nandī' into bhaga + hā + ānandī; verify by hand
- T2.10 `p3`: Vidyut's lexicon lacks the stem 'ānandin'; it reads the form only as ['ānaṃdi Pum Prathama Dvi', 'ānaṃdi Pum Dvitiya Dvi', 'ānaṃdi Pum Sambodhana Dvi']
- T2.8b `compounds.c5`: gati-sattama typed ṣaṣṭhī tatpuruṣa (best of refuges); 2.2.10 na nirdhāraṇe bars a genitive-of-selection compound, and Śaṅkara 566 reads two qualities (the refuge and the best). Human to decide type/vigraha or add a note.
- T4.5 `words.w4.aside`: Aside says plainly "his name is the Lord's own, as Balarāma is one of His forms" (Śaṅkara 562 reading); human may add "Tradition reads…".
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
