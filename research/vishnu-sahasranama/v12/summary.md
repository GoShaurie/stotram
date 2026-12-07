# v12: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v12 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p5`: 'stuvat' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['stuvat Pum Sambodhana Eka']
- T4.5 `annotations.a2.body`: a2 gives Śaṅkara's readings (loka = what is seen; the Overseer watches it directly by His own knowing; sastry-1927 at MBh 13.149.6) as plain sense, without marking them as interpretation. Human to decide whether to attribute to the tradition. (suggested: Mark it as the traditional reading.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
