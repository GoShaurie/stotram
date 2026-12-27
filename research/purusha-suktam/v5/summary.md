# v5: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v5 --sources gretil-avs-19-6,gretil-bau,gretil-bhagavata,gretil-manusmriti,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-rv-10-90-sayana,wikisource-sb-13-6-1,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-5 --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'virāḻajāyata' into virāṭ + ajāyata; verify by hand
- T2.4 `p9`: irregular form 'atyaricyata'; generator gives ['atyariṅkta', 'atyariṇag', 'atyariṇak']. Note: Past of the middle present ricyate (class 4, same shape as the passive) with active sense, not the regular class 7 form; the Dhātupāṭha has no class 4 √ric, so the root is given under class 7. Padapāṭha: अति । अरिच्यत.
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
