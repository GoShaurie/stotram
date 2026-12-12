# v3: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 11/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/madhurashtakam.json --verse v3 --sources bhaktibharat-madhurashtakam,gitapress-stotraratnavali,greenmesg-madhurashtakam,ku-ms-madhurashtak,sanskritdocuments-madhunew,sanskritdocuments-madhurst,shlokam-madhurashtakam,wikisource-sa-madhurashtakam --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'veṇurmadhuro' into veṇuḥ + madhuraḥ; verify by hand
