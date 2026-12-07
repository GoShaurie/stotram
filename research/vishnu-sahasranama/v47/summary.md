# v47: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 4/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v47 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'atīndriyo' into ati + indriyaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'mahāmāyo' into mahā + māyaḥ; verify by hand
- T2.1 `words.w9.padaccheda`: Vidyut's sandhi rules can't split 'mahotsāho' into mahā + utsāhaḥ; verify by hand
- T4.10a `annotations.a1.body.en`: 'heal': allowed only when quoting the phalaśruti and attributed to it
- T4.7 `translations.hi.bhavartha`: HI bhāvārtha "सब जाननेवाले वैद्य" vs EN "the Healer who knows" (सब only in Hindi).
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
