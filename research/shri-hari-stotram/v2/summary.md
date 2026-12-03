# v2: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/shri-hari-stotram.json --verse v2 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T4.9 `annotations.a1.body`: 'The verse opens on this smile' / 'श्लोक इसी मुस्कान से शुरू होता है': the verse opens with sadāmbhodhivāsaṃ; the smile word is second. (suggested: 'The verse's first line holds this smile and its last line another'.)
