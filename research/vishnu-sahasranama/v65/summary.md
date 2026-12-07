# v65: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v65 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'skandadharo' into skanda + dharaḥ; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'varado' into vara + daḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'purandaraḥ' into puram + daraḥ; verify by hand
- T4.2 `words.w2.meaning`: Main meaning Upholder of Skanda (Kārttikeya) is a valid dictionary sense; Śaṅkara (sastry-1927 328) reads skanda-dhara as supporter of the path of virtue, recorded only as an alternative. Human: which should lead.
- T4.8 `translations.hi.lines.0.2.text`: भार का जुआ उठानेवाले is not idiomatic; suggest जुए का भार उठानेवाले. (suggested: जुए का भार उठानेवाले)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
