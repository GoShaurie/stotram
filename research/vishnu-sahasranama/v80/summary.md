# v80: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/5 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v80 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.5 `p1.morph.stem`: stem 'dharmagup' equals the inflected form; check it is the prātipadika
- T2.5 `p2.morph.stem`: stem 'dharmakṛt' equals the inflected form; check it is the prātipadika
- T2.5 `p4.morph.stem`: stem 'sat' equals the inflected form; check it is the prātipadika
- T2.5 `p5.morph.stem`: stem 'asat' equals the inflected form; check it is the prātipadika
- T4.5 `annotations.a2.body`: "the Gītā's two persons are here…" and "Above both stands the Highest Person" follow an attributed Advaita sentence but are stated plainly; human to decide whether to frame them as the tradition's reading.
- T4.8 `translations.hi.lines[1][0]`: Hindi "जो ज्ञाता नहीं ... हैं" reads stilted (dangling relative); EN "the One who is no knower" slightly awkward. Human may smooth, e.g. EN "the Non-knower".
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
