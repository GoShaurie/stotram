# v57: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v57 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.8b `compounds.c3.vigraha`: Vigraha 'वृषम् उदरं यस्य सः' is non-standard; usual 'वृषस्य इव उदरं यस्य सः'. Meaning unaffected. (suggested: वृषस्य इव उदरं यस्य सः)
- T2.8b `compounds.c1.type`: vṛṣa-aha typed karmadhāraya ('वृषः एव अहः') but meaning 'the rite of dharma' reads as ṣaṣṭhī tatpuruṣa. Both defensible; human to decide.
- T4.2 `words.w2.meaning`: vṛṣabha leads with MW 'the Bull, the best of all'; Śaṅkara 257, Gita Press, Krishnananda (and Sāyaṇa in MW) read 'showerer of desired things on devotees'. MW-vs-tradition lead: human to decide.
- T4.3 `words.w4.meaning`: vṛṣodara meaning is only the literal 'bull-bellied'; sources' contextual senses (womb pouring out beings, Śaṅkara 260; belly holding dharma, Gita Press 260) only in alternatives.
- T4.4 `words.w4.notes`: Note doesn't say what vṛṣodara means for Viṣṇu; expand with the traditional explanation.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
