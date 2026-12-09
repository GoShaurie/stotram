# v4: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/14 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v4 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-4 --confirm "<your name>"`
- T2.5 `p18.morph.stem`: stem 'manīṣā' equals the inflected form; check it is the prātipadika
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
