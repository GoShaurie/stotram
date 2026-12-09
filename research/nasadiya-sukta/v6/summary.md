# v6: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 19/20 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v6 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-6 --confirm "<your name>"`
- T2.1 `words.w16.padaccheda`: Vidyut's sandhi rules can't split 'visarjanenāthā' into visarjanena + atha; verify by hand
- T2.4 `p6`: irregular form 'pravocat'; generator gives ['prāvocad', 'prāvocat']. Note: Vedic past-stem form of vac without the past-marking a- (vocat for avocat), used here for 'could declare'; Pāṇini 6.4.75 'bahulaṃ chandasy amāṅyoge 'pi' lets the Veda drop the a-, and the traditional commentary glosses it 'प्रब्रूयात्'. The preverb pra stands apart from the verb (प्र वोचत्), as the padapāṭha also shows. The generator only builds prāvocat.
- T3.1 `lines[0]`: line 1 has 23 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (kuta ājātā kuta iyaṃ visṛṣṭiḥ) has 12 written syllables in every witness, one over the triṣṭubh count; no Vedic restoration removes it.
- T3.1 `lines[1]`: line 2 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda d (athā ko veda yata ābabhūva) has 10 written syllables: the a- of atha has merged into visarjanena before it; read apart (visarjanena athā) the pāda has its 11.
- T3.4 `padas.p15`: visarjanena is attached to x2 (santi) as karaṇa; the RV construction is arvāk with the instrumental (MW: 'with instr. RV x, 129, 6'; Sāyaṇa), so p15 might point to p12 instead. A human should decide.
- T3.5 `translations.en.bhavartha`: Closing sentence 'Even the deepest questions end in honest wonder.' (HI same) is a summing-up line no pada says; the guide allows one short line of spiritual sense, a human should decide. (suggested: Cut it, or end on 'So who knows where it all came from?'.)
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
