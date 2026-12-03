# v5: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock /Users/shauryab/Documents/stotram/data/stotrams/shri-hari-stotram.json --verse v5 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T2.8b `compounds.c3.vigraha`: Vigraha makes hara a governing action noun, which would yield arātimāna-hara, not hara-arātimāna; order is irregular. (suggested: Say in compounds.c3 note that the order is unusual, or base the analysis on hatārātimānam.)
- T4.1 `words.w4.components[0].meaning`: hara as action noun 'removal' first in a bahuvrīhi; MW gives 'taking away' only ifc. Plausible and agrees with the hatārātimānam variant; human to confirm. (suggested: Note in w4 that hara is taken as an action noun from √hṛ (+ap), or add a supporting source.)
- T4.2 `words.w4.components[0].sense`: MW gives hara 'taking away' only ifc.; here it stands first. Fits context and the hata- variant, but cited entry doesn't support this position. (suggested: Note the irregularity in w4.notes or lean on the hatārātimānam variant.)
