# v4: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v4 --sources stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.4 `words.w4`: viṣṇave marked epithet but the name's meaning (the all-pervading one) is never explained. (suggested: Add a one-line aside giving the meaning of the name Viṣṇu.)
- T4.4 `words.w1`: vyāsāya marked epithet; visible meaning is only 'to Vyāsa', the name's sense 'arranger, compiler' isn't shown. (suggested: Add a short aside: Vyāsa means 'arranger, compiler' (mw-vyasa), or link #v3-a1.)
- T4.8 `translations.en.lines.1`: English line 2 "salutations / be / truly;" reads stilted; consider "Salutations indeed" keeping "be" as the adhyāhāra segment.
