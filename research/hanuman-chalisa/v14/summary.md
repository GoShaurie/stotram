# v14: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/hanuman-chalisa.json --verse v14 --sources bharatdiscovery,bhavan-sharma-1998,gita-press-227,jalans-varanasi,khemraj-venkateshwar,maganlal-ahmedabad-1923,mahaviri-rambhadracharya,neem-karoli-ashram-lutgendorf,rambhadracharya-mulapatha-2011,satik-surat-1939,shlokam-org --confirm "<your name>"`
- T4.9 `annotations.a2.body`: Opening sentence states a general habit of Rama; the evidence shows two such moments. A human should decide whether it reads as framing. (suggested: Twice in the Ramcaritmanas ...)
- T5.2 `words.w3.vernacular`: no Hindi dictionary entry for बहुत in the pack (suggested: add an entry)
