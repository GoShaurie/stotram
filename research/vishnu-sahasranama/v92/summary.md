# v92: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 2/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v92 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.10 `p8`: 'goptṛ' (participle) has no matching reading in Vidyut's lexicon; its only readings are unrelated: ['√gopāya Lut Prathama Eka']
- T4.1 `words.w5.components.0.meaning`: kuvala glossed water with no dictionary sense; MW has jujube, water-lily, pearl only; water is the traditional gloss (Krishnananda 590). Human: accept or mark as traditional etymology.
- T4.2 `words.w9.components[0].sense`: vṛṣa glossed only bull; commentary and MW also give virtue/dharma. Human: which sense leads.
- T4.3 `words.w9.meaning`: Literal image (bull is dear) given; tradition reads dharma. Not a clear failure.
- T4.3 `words.w8.meaning`: bull-eyed kept; dharma-eyed / raining-eye only in alternatives.
- T4.9 `annotations.a3.body`: Says vṛṣa and vṛṣabha both link to vṛṣ to rain; only vṛṣabha is supported (MW showerer). Soften.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
