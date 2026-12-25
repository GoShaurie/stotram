# v12: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/hanuman-chalisa.json --verse v12 --sources bharatdiscovery,bhavan-sharma-1998,gita-press-227,jalans-varanasi,khemraj-venkateshwar,maganlal-ahmedabad-1923,mahaviri-rambhadracharya,neem-karoli-ashram-lutgendorf,rambhadracharya-mulapatha-2011,satik-surat-1939,shlokam-org --confirm "<your name>"`
- T5.2 `words.w7.vernacular.source_form`: origin kṛta not supported by this verse's own evidence pack (v5's pack has the entries) (suggested: add the entries for का)
