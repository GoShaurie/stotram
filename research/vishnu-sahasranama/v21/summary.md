# v21: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v21 --sources mahabharata-anushasana-149,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'amṛtāṃśūdbhavo' into amṛta + aṃśu + udbhavaḥ; verify by hand
- T4.1 `words.w4.meaning`: trisāmā read as he of the three Sāman chants; no source states this (MW: river name only). Medium confidence; human to confirm or add the river reading as alternative.
- T4.8 `translations.hi.bhavartha`: इनका बीज चन्द्रमा से प्रकट होने वाले हैं: singular बीज with plural honorific predicate; slightly stilted. (suggested: इनके बीज चन्द्रमा से प्रकट होने वाले (भगवान) हैं…)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
