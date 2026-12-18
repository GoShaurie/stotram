# v10: stotram-refine run, 2026-12-17

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahalakshmi-ashtakam.json --verse v10 --sources gitapress-devi-stotra-ratnakar,greenmesg-mahalakshmi-ashtakam,khemraj-brihat-stotra-ratnakar,nirnayasagar-brihat-stotra-ratnakar,sanskritdocuments-mahalakshmyashtakam,shlokam-mahalakshmi-ashtakam,stotranidhi-mahalakshmi-ashtakam,stotrasamhita-mahalakshmyashtakam,vignanam-mahalakshmi-ashtakam --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'mahāpāpavināśanam' into mahat + pāpa + vināśanam; verify by hand
- T3.5 `translations.hi.bhavartha`: The Hindi bhavartha says उसके घर धन और अन्न की कमी नहीं रहती; no pada says house. (suggested: वह धन और अन्न से भरपूर रहता है)
- T1.9 `v2.p1`: 'namaḥ' is analysed differently in v1 and v2; fine if the context differs, but say why
- T1.9 `v5.p9`: 'te' is analysed differently in v1 and v5; fine if the context differs, but say why
- T1.9 `v7.p9`: 'te' is analysed differently in v1 and v7; fine if the context differs, but say why
