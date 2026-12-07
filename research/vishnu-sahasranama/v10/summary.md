# v10: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v10 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-critical-edition-bhagavad-gita,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p5`: 'stuvat' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['stuvat Pum Sambodhana Eka']
- T2.8b `compounds.c3.subtype`: puruṣottama typed ṣaṣṭhī with vigraha puruṣāṇām uttamaḥ; nirdhāraṇa genitive is barred by 2.2.10, usually read saptamī (puruṣeṣu uttamaḥ). (suggested: Set subtype saptamī, vigraha पुरुषेषु उत्तमः.)
- T4.5 `translations.en.bhavartha`: The supplied result "rises above all sorrow" (x1/x2, from Śaṅkara on MBh 13.149.4) is stated as plain sense in the bhāvārtha (hi same); a2 attributes it to tradition.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
