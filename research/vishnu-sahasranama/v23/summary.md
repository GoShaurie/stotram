# v23: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/13 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v23 --sources mahabharata-anushasana-149,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p14`: Vidyut's lexicon lacks the stem 'ānandin'; it reads the form only as ['ānaṃdi Pum Prathama Dvi', 'ānaṃdi Pum Dvitiya Dvi', 'ānaṃdi Pum Sambodhana Dvi']
- T4.8 `translations.hi.bhavartha`: In "…जो अमृत की वर्षा करते हैं, और वे आनन्द से भरे हैं", वे follows बादल and reads as the clouds being joyful; the sense is that Mukunda is joyful (ānandī). (suggested: …अमृत की वर्षा करते हैं, और मुकुन्द आनन्द से भरे हैं।)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
