# v9: stotram-refine run, 2026-12-17

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahalakshmi-ashtakam.json --verse v9 --sources gitapress-devi-stotra-ratnakar,greenmesg-mahalakshmi-ashtakam,hindupedia-ramachander-mahalakshmi-ashtakam,khemraj-brihat-stotra-ratnakar,nirnayasagar-brihat-stotra-ratnakar,sanskritdocuments-mahalakshmyashtakam,shlokam-mahalakshmi-ashtakam,stotranidhi-mahalakshmi-ashtakam,stotrasamhita-mahalakshmyashtakam,vignanam-mahalakshmi-ashtakam --confirm "<your name>"`
- T3.6 `anvaya`: p11 (sarvadā) sits after p8 (avāpnoti) and before p9 (rājyam), so in prose order it reads as qualifying avāpnoti, while the data attaches it to p10 (prāpnoti). A paṇḍita would more naturally write rājyaṃ sarvadā prāpnoti. Small ordering issue, human to decide. (suggested: ..., x1, p7, p8, p9, p11, p10)
- T1.9 `v2.p1`: 'namaḥ' is analysed differently in v1 and v2; fine if the context differs, but say why
- T1.9 `v5.p9`: 'te' is analysed differently in v1 and v5; fine if the context differs, but say why
- T1.9 `v7.p9`: 'te' is analysed differently in v1 and v7; fine if the context differs, but say why
