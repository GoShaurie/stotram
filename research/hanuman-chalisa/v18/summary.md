# v18: stotram-refine run, 2026-12-25

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/hanuman-chalisa.json --verse v18 --sources bharatdiscovery,bhavan-sharma-1998,gita-press-227,jalans-varanasi,khemraj-venkateshwar,maganlal-ahmedabad-1923,mahaviri-rambhadracharya,neem-karoli-ashram-lutgendorf,rambhadracharya-mulapatha-2011,satik-surat-1939,shlokam-org --confirm "<your name>"`
- T5.5 `lines[0]`: line 1 can't be sung as 16 mātrās (तुम=2 उपकार=5 सुग्रीवहिं=6–7 कीन्हा=4); recorded as irregular: 17 mātrās counted strictly, in every witness; 16 only if su- is sung light before gr (sugrīvahiṃ)
