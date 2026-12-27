# v10: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v10 --sources gretil-avs-19-6,gretil-bau,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-mundaka,wikisource-rv-10-90-sayana,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-10 --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'tasmādaśvā' into tasmāt + aśvāḥ; verify by hand
- T3.1 `lines[0]`: line 1 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (ye ke cobhayādataḥ) has 7 written syllables in every witness; it scans as 8 when cobhayādataḥ is read apart as ca ubhayādataḥ, as Vedic recitation allows.
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
- T1.9 `v11.p1`: 'yat' is analysed differently in v2 and v11; fine if the context differs, but say why
- T1.9 `v15.p6`: 'sapta' is analysed differently in v15 and v15; fine if the context differs, but say why
- T1.9 `v15.p10`: 'yat' is analysed differently in v2 and v15; fine if the context differs, but say why
