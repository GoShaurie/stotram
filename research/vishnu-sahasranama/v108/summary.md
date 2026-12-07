# v108: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v108 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'suvarṇavarṇo' into suvarṇa + varṇaḥ; verify by hand
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'hemāṅgo' into hema + aṅgaḥ; verify by hand
- T4.9 `annotations.a1.body`: 'cool sandal paste': no excerpt says the paste is cool (Gita Press 740 चन्दनके लेप; Sastry 740 Vya. 'besmeared with sandal'). Rest of a1 supported. Also (earlier wave): a3 names Kṛṣṇa as the ghee-eater; excerpt (Vya. 744) doesn't name him.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
