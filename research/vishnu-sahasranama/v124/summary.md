# v124: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v124 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.1 `words.w5.components.1.meaning`: Component 'weary' (hi थका हुआ) and word 'Never-Weary' vs evidence 'despondent/dejected' (MW nirviṇṇa; sastry 'knows no dejection'; krishnananda 'free from all sorrow'; gita-press 'विरक्ति से रहित'). (suggested: Component 'downcast, dejected' (hi 'उदास, निराश'); word 'Never-Dejected' (hi 'कभी उदास न होनेवाले').)
- T4.9 `annotations.a1.body`: Avatāra link for naikaja not cited by excerpt (sastry: 'Having numerous births ... For the sake of preserving virtue'; krishnananda: 'takes birth again and again for the preservation of Dharma'). Standard gloss; flag only. (suggested: Soften to 'births we would call avatāras' or cite an excerpt.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
