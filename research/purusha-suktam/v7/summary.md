# v7: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v7 --sources gretil-avs-19-6,gretil-bhagavata,gretil-manusmriti,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-rv-10-90-sayana,wikisource-sb-10-2-2,wikisource-sb-13-6-1,wikisource-sb-13-6-2,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-7 --confirm "<your name>"`
- T3.1 `lines[1]`: line 2 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pāda d (sādhyā ṛṣayaś ca ye) has 7 written syllables in every witness; it scans as 8 when sādhyāḥ is sounded sādhiyāḥ, as Vedic recitation allows.
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
