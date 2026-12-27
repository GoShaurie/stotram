# v9: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v9 --sources gretil-avs-19-6,gretil-bau,gretil-bhagavata,gretil-manusmriti,gretil-rv-aufrecht,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-mundaka,wikisource-rv-10-90-sayana,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-9 --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'sarvahuta' into sarva + hutaḥ; verify by hand
- T2.8b `compounds.c1`: The type is upapada, but the vigraha reads hut in an 'in which' sense that describes yajña, a shape that looks like a bahuvrīhi. It follows the commentators, so a human should confirm the label. (suggested: Keep 'upapada' and note it, or retype.)
- T4.9 `annotations.a2.body`: 'Gāyatrī is another, with three such parts' is standard metrics, but no cited excerpt gives the count. (suggested: Cite MW gāyatrī, or drop 'with three such parts'.)
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
- T1.9 `v6.p1`: 'yat' is analysed differently in v2 and v6; fine if the context differs, but say why
- T1.9 `v11.p1`: 'yat' is analysed differently in v2 and v11; fine if the context differs, but say why
- T1.9 `v15.p6`: 'sapta' is analysed differently in v15 and v15; fine if the context differs, but say why
- T1.9 `v15.p10`: 'yat' is analysed differently in v2 and v15; fine if the context differs, but say why
