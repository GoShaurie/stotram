# v11: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v11 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p10`: 'stuvat' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['stuvat Pum Sambodhana Eka']
- T4.9 `annotations.a2.body`: The claim that in a Vedic sacrifice the fruit of the rite is the yajamāna's has no supporting excerpt (mw-yajamana: the person paying the cost of a sacrifice, the institutor); the Sastry line is about this verse's worshipper. Plausible background; human to decide. (suggested: Drop the clause or add a citation.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
