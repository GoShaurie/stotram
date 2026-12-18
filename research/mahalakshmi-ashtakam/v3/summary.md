# v3: stotram-refine run, 2026-12-17

**Outcome:** `ai_verified`. Penalty 0 → 0. 2/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahalakshmi-ashtakam.json --verse v3 --sources gitapress-devi-stotra-ratnakar,greenmesg-mahalakshmi-ashtakam,hindupedia-ramachander-mahalakshmi-ashtakam,khemraj-brihat-stotra-ratnakar,nirnayasagar-brihat-stotra-ratnakar,sanskritdocuments-mahalakshmyashtakam,shlokam-mahalakshmi-ashtakam,stotranidhi-mahalakshmi-ashtakam,stotrasamhita-mahalakshmyashtakam,vignanam-mahalakshmi-ashtakam --confirm "<your name>"`
- T3.5 `translations.hi.lines[0][2].text`: The Hindi says सभी दुष्टों के मन में भय जगाने वाली; no pada says mind (मन). (suggested: सभी दुष्टों को भय देने वाली)
- T1.9 `v2.p1`: 'namaḥ' is analysed differently in v1 and v2; fine if the context differs, but say why
- T1.9 `v5.p9`: 'te' is analysed differently in v1 and v5; fine if the context differs, but say why
