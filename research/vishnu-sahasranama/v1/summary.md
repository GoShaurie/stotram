# v1: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v1 --sources stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.5 `stotram.attribution`: Attribution states 'composed by Vyāsa' / 'From the Mahābhārata' as fact; the opening verse śuklāmbaradharaṃ is not a Mahābhārata verse. Human to decide wording. (suggested: Say the thousand names come from the Mahābhārata and the opening verses are traditional invocations.)
- T4.9 `annotations.a2.body`: 'the Lord who clears the way' for Gaṇeśa is unsupported; mw-vighna only says 'N. of Gaṇeśa'. (suggested: Drop the clause or cite a source for Gaṇeśa as remover of obstacles.)
