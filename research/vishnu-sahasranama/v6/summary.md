# v6: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v6 --sources gita-press-vishnu-sahasranama-hindi,mahabharata-anushasana-149,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.7 `translations.hi.lines.1.2`: EN w7 "the mighty Lord" vs HI "सर्वसमर्थ" (no प्रभु, adds सर्व); minor granularity mismatch.
