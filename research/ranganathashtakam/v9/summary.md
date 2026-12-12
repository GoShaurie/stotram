# v9: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/ranganathashtakam.json --verse v9 --sources bhaktibharat-ranganathashtakam,greenmesg-ranganathashtakam,sanskritdocuments-ranganathashtakam,shlokam-ranganathashtakam,templepurohit-ranganathashtakam,vedadhara-ranganathashtakam,vedadhara-srirangaraja-stotram --confirm "<your name>"`
- T4.5 `annotations.a2.body`: Says tradition counts sāyujya among four states of liberation, the soul absorbed into the divine; absorbed is an Advaita-leaning reading, and Viśiṣṭādvaita keeps the soul distinct; no school named. Human to decide whether to attribute or soften.
- T1.9 `v8.p10`: 'aṅgam' is analysed differently in v8 and v8; fine if the context differs, but say why
