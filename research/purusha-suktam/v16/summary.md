# v16: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 14/16 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v16 --sources gretil-bhagavadgita,gretil-bhagavata,gretil-manusmriti,gretil-nirukta,gretil-rv-1-164-50,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-rv-1-164-50-sayana,wikisource-rv-10-90-sayana,wikisource-sb-10-2-2,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-16 --confirm "<your name>"`
- T2.4 `p13`: irregular form 'sacanta'; generator gives ['asacan', 'asacanta']. Note: Vedic past form without the augment: sacanta for asacanta; the padapāṭha also reads sacanta.
- T3.1 `lines[0]`: line 1 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (tāni dharmāṇi prathamāny āsan) has 10 written syllables in every witness; it scans as 11 when prathamāny āsan is sounded prathamāni āsan, as Vedic recitation allows.
- T3.1 `lines[1]`: line 2 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda d (yatra pūrve sādhyāḥ santi devāḥ) has 10 written syllables in every witness; it scans as 11 when sādhyāḥ is sounded sādhiyāḥ, as Vedic recitation allows.
- T4.9 `annotations.a1.body`: 'The Gītā says the same of every true offering' is broader than Gītā 4.24, which speaks of one absorbed in action as Brahman. (suggested: 'The Gītā says something like this of an offering made with the mind fixed on Brahman: ...')
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
- T1.9 `v11.p1`: 'yat' is analysed differently in v2 and v11; fine if the context differs, but say why
- T1.9 `v15.p6`: 'sapta' is analysed differently in v15 and v15; fine if the context differs, but say why
- T1.9 `v15.p10`: 'yat' is analysed differently in v2 and v15; fine if the context differs, but say why
