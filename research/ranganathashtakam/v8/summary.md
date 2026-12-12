# v8: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 14/16 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/ranganathashtakam.json --verse v8 --sources bhaktibharat-ranganathashtakam,greenmesg-ranganathashtakam,sanskritdocuments-ranganathashtakam,shlokam-ranganathashtakam,templepurohit-ranganathashtakam,vedadhara-ranganathashtakam --confirm "<your name>"`
- T2.10 `p4`: 'tyajat' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['√tyaj Lot Prathama Dvi']
- T2.5 `p1.morph.stem`: stem 'idam' equals the inflected form; check it is the prātipadika
- T1.9 `v8.p10`: 'aṅgam' is analysed differently in v8 and v8; fine if the context differs, but say why
