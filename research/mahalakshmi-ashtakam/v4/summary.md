# v4: stotram-refine run, 2026-12-17

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahalakshmi-ashtakam.json --verse v4 --sources gitapress-devi-stotra-ratnakar,greenmesg-mahalakshmi-ashtakam,hindupedia-ramachander-mahalakshmi-ashtakam,khemraj-brihat-stotra-ratnakar,nirnayasagar-brihat-stotra-ratnakar,sanskritdocuments-mahalakshmyashtakam,shlokam-mahalakshmi-ashtakam,stotranidhi-mahalakshmi-ashtakam,stotrasamhita-mahalakshmyashtakam,vignanam-mahalakshmi-ashtakam --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: The sentence about pleasures and freedom coming from the same hands (HI: दोनों एक ही हाथों से मिलते हैं) adds a hands image no pada carries. (suggested: Worldly enjoyment and liberation both come from you. Same change in HI.)
- T4.5 `annotations.a2.body.en`: the goddess and the sacred sound are one, so to say her mantra is to meet her is a devotional/doctrinal claim stated as fact, not attributed to tradition. The text only says her form is mantra. The Hindi body has the same claim.
- T1.9 `v2.p1`: 'namaḥ' is analysed differently in v1 and v2; fine if the context differs, but say why
- T1.9 `v5.p9`: 'te' is analysed differently in v1 and v5; fine if the context differs, but say why
