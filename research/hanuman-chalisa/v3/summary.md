# v3: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/hanuman-chalisa.json --verse v3 --sources bharatdiscovery,bhavan-sharma-1998,gita-press-227,jalans-varanasi,khemraj-venkateshwar,maganlal-ahmedabad-1923,mahaviri-rambhadracharya,neem-karoli-ashram-lutgendorf,rambhadracharya-mulapatha-2011,satik-surat-1939,shlokam-org --confirm "<your name>"`
- T5.2 `words.w10.vernacular.source_form`: source_form gives उज्जागर (ujjāgara), which hindi-shabdasagara.md labels Prakrit, analysed as ud + jāgara; it also offers Skt udyotakara, and platts.md gives udaya+kara. The tadbhava origin is sound and `form` records the disagreement. (suggested: Mark the source form as Prakrit (lang: pra), or record the Sanskrit analysis ud + jāgara.)
