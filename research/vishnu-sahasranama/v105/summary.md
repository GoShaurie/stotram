# v105: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 1/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v105 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.3 `words.w5.meaning`: darpada main meaning "Giver of pride" bare; sources read rightful pride/self-respect to the righteous (only in alternatives). Human may qualify.
- T4.5 `annotations.a3.body`: "won over by the love of His devotees" turn comes only from the Gita Press gloss भक्तपरवश; unattributed in the card body (attributed in w7 alternatives). Human may add "the Hindi commentary adds".
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
