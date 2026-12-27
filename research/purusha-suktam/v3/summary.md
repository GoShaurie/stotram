# v3: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v3 --sources gretil-avs-19-6,gretil-bhagavadgita,gretil-bhagavata,gretil-chandogya,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-rv-10-90-sayana,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-3 --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'mahimāto' into mahimā + ataḥ; verify by hand
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'jyāyām̐śca' into jyāyān + ca; verify by hand
- T2.4 `p10`: irregular form 'viśvā'; generator gives ['viśvāni']. Note: Vedic neuter plural in -ā for -āni (viśvā for viśvāni). The padapāṭha reads विश्वा, and the traditional commentary glosses it 'सर्वाणि'. The generator only builds viśvāni.
- T3.1 `lines[0]`: line 1 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pādas a and b are joined (mahimāto = mahimā ato), so the line has 15 written syllables; read apart, each pāda has its 8.
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
