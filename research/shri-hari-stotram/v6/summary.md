# v6: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/shri-hari-stotram.json --verse v6 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T4.9 `verse.annotations.a3.body`: 'As in verse 2 (#v2-a2), He has two homes: His own heaven, and the space inside the heart' — v2-a2's two homes are the ocean and the world, so the parallel reads as a wrong claim. (suggested: 'Verse 2 also gave Him two homes; here they are Vaikuṇṭha and the space inside the heart.')
