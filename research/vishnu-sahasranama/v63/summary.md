# v63: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v63 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.5 `p8.morph.stem`: stem 'krodhakṛt' equals the inflected form; check it is the prātipadika
- T4.2 `words.w1.meaning`: The main reading of aviśiṣṭa ('the One whom no distinction sets apart') takes viśiṣṭa as 'distinct' (mw-vishishta). Śaṅkara (sastry-1927 309) reads it as 'pervading all as the indweller'; gita-press reads 'devoid of qualifying attributes'. These appear only as alternatives. A human should decide whether the traditional sense should lead.
- T4.5 `words.w3.meaning`: Base meaning gives the peacock-feather / Kṛṣṇa sense; MW plain sense is 'crested'. The reading is the commentators' (sastry-1927, swami-krishnananda, gita-press 311); a2 frames it as tradition, but w3 has no alternatives entry. Human: add an attributed alternative or keep the base as 'crested'.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
