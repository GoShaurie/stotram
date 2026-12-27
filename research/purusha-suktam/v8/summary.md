# v8: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v8 --sources gretil-avs-19-6,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-mundaka,wikisource-rv-10-90-sayana,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-8 --confirm "<your name>"`
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'paśūntām̐ścakre' into paśūn + tān + cakre; verify by hand
- T3.1 `lines[0]`: line 1 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (sambhṛtaṃ pṛṣadājyam) has 7 written syllables in every witness; it scans as 8 when -ājyam is sounded -ājiyam, as Vedic recitation allows.
- T3.1 `lines[1]`: line 2 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pāda d (āraṇyān grāmyāś ca ye) has 7 written syllables in every witness; it scans as 8 when grāmyāḥ is sounded grāmiyāḥ, as Vedic recitation allows.
- T2.8b `compounds.c1.type`: The vigraha 'सर्वं हूयते यस्मिन् सः' is relative, which normally signals a bahuvrīhi, while the type is upapada. Mahīdhara gives exactly this vigraha for the root-noun compound; a human should confirm the label. (suggested: Keep, and note the locative sense following Mahīdhara.)
- T4.8 `annotations.a3.body`: The card asks 'Why do they belong to the wind?' without first saying that the mantra calls these animals Vāyu's. (suggested: Introduce it first: 'The mantra also calls them Vāyu's, creatures of the wind. Why the wind?')
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
- T1.9 `v11.p1`: 'yat' is analysed differently in v2 and v11; fine if the context differs, but say why
- T1.9 `v15.p6`: 'sapta' is analysed differently in v15 and v15; fine if the context differs, but say why
- T1.9 `v15.p10`: 'yat' is analysed differently in v2 and v15; fine if the context differs, but say why
