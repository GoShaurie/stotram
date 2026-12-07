# v76: stotram-refine run, 2026-12-05

**Outcome:** `ai_draft`. Penalty 0 → 10. 4/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v76 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- **FAIL T4.5** `words.w6.meaning`: After the repair, the base meaning (and EN/HI line and bhāvārtha) give tradition's reading 'the One who remains when all else wears away' unattributed; MW plain sense is 'scorched, dried up, thin'. Note: the first-round meaning judge (T4.3) had failed the plain 'Worn-Thin One' for the opposite reason — this is the MW-vs-tradition house-rule question.
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'sthaviṣṭho'bhūrdharmayūpo' into sthaviṣṭhaḥ + abhūḥ + dharma + yūpaḥ; verify by hand
- T4.9 `annotations.a3.body`: 'Kṣāma grows from kṣai' is not shown by the cited mw excerpts; soften or cite Pāṇ. 8.2.53.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
