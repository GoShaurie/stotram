# v112: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v112 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'durāvāso' into dur + āvāsaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'durārihā' into dur + ari + han; verify by hand
- T3.5 `translations.hi.lines.0.1`: HI w1 samāvarta "सबको घुमाने वाले" adds the object (from commentary: saṃsāra-wheel); EN "the Turner" leaves it out. Human: drop सबको or name the wheel.
- T4.5 `translations.hi.lines.0.1`: w1 samāvarta: HI "सबको घुमाने वाले" and both bhāvārthas ("sets things turning") state the commentators object (wheel of saṃsāra) unattributed; card attributes it. Human: keep or soften to "the Turner".
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
