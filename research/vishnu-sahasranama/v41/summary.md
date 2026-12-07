# v41: stotram-refine run, 2026-12-05

**Outcome:** `ai_draft`. Penalty 0 → 10. 6/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v41 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- **FAIL T4.7** `translations.en.lines.0.2.text`: EN line for w1 says only 'the Good One'; HI line and both bhāvārthas carry the wealth sense (धन-रूप / Treasure).
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'samātmā'sammitaḥ' into sama + ātmā + a + sammitaḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'puṇḍarīkākṣo' into puṇḍarīka + akṣaḥ; verify by hand
- T2.10 `p5`: Vidyut's lexicon lacks the stem 'asammita'; it reads the form only as ['asaṃmita Pum Prathama Eka']
- T4.2 `words.w1.components.0.sense`: vasu: all three commentaries lead with "dweller"; data leads with "the Good One" (dweller in alternatives). Owner to decide.
- T4.8 `translations.hi.lines.0.3.text`: 'सम आत्मावाले' is stilted; consider 'समभाव वाले'.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
