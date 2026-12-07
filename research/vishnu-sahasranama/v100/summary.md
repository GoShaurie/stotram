# v100: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v100 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w9.padaccheda`: Vidyut's sandhi rules can't split 'brahmajño' into brahma + jñaḥ; verify by hand
- T2.5 `p2.morph.stem`: stem 'brahmakṛt' equals the inflected form; check it is the prātipadika
- T4.8 `translations.hi.lines.0.1`: HI "सब पवित्र के हितैषी" (w1) reads stilted; bhāvārtha wording "जो कुछ पवित्र है, उसके हितैषी" is natural. Human may smooth.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
