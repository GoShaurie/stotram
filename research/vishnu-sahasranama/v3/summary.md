# v3: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v3 --sources stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.5 `annotations.a1.body`: 'come from his Mahābhārata' stated flatly; consider 'tradition holds…'.
- T4.9 `annotations.a1.citations[4].locator`: Locator gives vulgate 13.149.141; evidence shows only CE 13,135.141. Use 'Mahābhārata 13.135.141 (critical edition; = Anuśāsana 149 in the vulgate)'.
- T4.9 `annotations.a1.citations[1]`: Krishnananda citation has no quote; add one or drop it.
