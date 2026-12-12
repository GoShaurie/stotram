# v3: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/ranganathashtakam.json --verse v3 --sources bhaktibharat-ranganathashtakam,greenmesg-ranganathashtakam,sanskritdocuments-ranganathashtakam,shlokam-ranganathashtakam,templepurohit-ranganathashtakam,vedadhara-ranganathashtakam,vedadhara-srirangaraja-stotram --confirm "<your name>"`
- T4.9 `annotations.a2.body`: a2 says 'Tradition reads the first as the Lord present in the heart as awareness itself, and the second as the sun standing for His image'. The only support is parenthetical glosses in greenmesg-ranganathashtakam (3.1), a modern translator's gloss; shlokam repeats it and is not independent. The note is slightly stronger than the evidence. A human may want to reword it or add an ancient source.
