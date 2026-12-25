# v7: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/hanuman-chalisa.json --verse v7 --sources bharatdiscovery,bhavan-sharma-1998,gita-press-227,jalans-varanasi,khemraj-venkateshwar,maganlal-ahmedabad-1923,mahaviri-rambhadracharya,neem-karoli-ashram-lutgendorf,rambhadracharya-mulapatha-2011,satik-surat-1939,shlokam-org --confirm "<your name>"`
- T5.2 `words.w4.vernacular.origin`: dhvajā is marked ardhatatsama, but Sanskrit dhvaja (mw-dhvaja) is not softened in spelling; only the final -ā is long, so tatsama is arguably the better label. Borderline call for a human. (suggested: Consider origin 'tatsama', keeping the note about the long final -ā in form.)
