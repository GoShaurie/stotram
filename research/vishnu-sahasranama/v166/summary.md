# v166: stotram-refine run, 2026-12-07

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v166 --sources bhagavad-gita-18-78,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'śrīrvijayo' into śrīḥ + vijayaḥ; verify by hand
- T4.7 `translations.hi.bhavartha`: HI bhāvārtha 'बढ़ती समृद्धि' vs EN 'prosperity'; languages slightly uneven. (suggested: Either EN 'ever-growing prosperity' or HI 'समृद्धि'.)
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
- T1.9 `v139.p2`: 'idam' is analysed differently in v138 and v139; fine if the context differs, but say why
- T1.9 `v142.p7`: 'sahasram' is analysed differently in v138 and v142; fine if the context differs, but say why
- T1.9 `v143.p10`: 'śreyaḥ' is analysed differently in v94 and v143; fine if the context differs, but say why
- T1.9 `v143.p12`: 'anuttamam' is analysed differently in v107 and v143; fine if the context differs, but say why
- T1.9 `v144.p6`: 'tejaḥ' is analysed differently in v15 and v144; fine if the context differs, but say why
- T1.9 `v147.p6`: 'brahma' is analysed differently in v15 and v147; fine if the context differs, but say why
- T1.9 `v148.p3`: 'aśubham' is analysed differently in v139 and v148; fine if the context differs, but say why
- T1.9 `v151.p4`: 'diśaḥ' is analysed differently in v129 and v151; fine if the context differs, but say why
- T1.9 `v156.p11`: 'etat' is analysed differently in v142 and v156; fine if the context differs, but say why
- T1.9 `v157.p6`: 'bhūtāni' is analysed differently in v17 and v157; fine if the context differs, but say why
- T1.9 `v158.p11`: 'śreyaḥ' is analysed differently in v94 and v158; fine if the context differs, but say why
- T1.9 `v162.p10`: 'te' is analysed differently in v159 and v162; fine if the context differs, but say why
- T1.9 `v170.p11`: 'yat' is analysed differently in v14 and v170; fine if the context differs, but say why
- T1.9 `v170.p12`: 'yat' is analysed differently in v14 and v170; fine if the context differs, but say why
