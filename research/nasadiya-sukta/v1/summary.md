# v1: stotram-refine run, 2026-12-09

**Outcome:** `ai_draft`. Penalty 0 → 10. 10/13 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v1 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-brhaddevata,wikisource-rv-10-129-sayana,wikisource-sb-10-5-3,wikisource-tb-2-8-9,wisdomlib-rv-10-129-1 --confirm "<your name>"`
- **FAIL T3.4** `adhyahara.x2.head`: x2 (tat, the correlative of yat) is made kartā of x1 'asti', but p14 yat is already kartā of x1 (yat paraḥ asti = 'what lies beyond'). Two kartās on one verb is wrong. tat is what the main negated verb governs: 'nor the sky, nor that which lies beyond' (Sāyaṇa carries nāsīt over). The earlier judge round wanted the opposite (head x1); a human should decide.
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'nāsīdrajo' into na + āsīt + rajaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'kimāvarīvaḥ' into kim + ā + avarīvaḥ; verify by hand
- T2.4 `p16`: irregular form 'āvarīvaḥ'; generator gives ['āvevrīyata']. Note: Vedic intensive without the -ya- syllable (yaṅ-luk), past tense: the traditional commentary says 'वृणोतेर्यङ्लुगन्ताच्छान्दसे लङि तिपि रूपमैतत्'. The generator only builds the -ya- intensive (āvevrīyata).
- T2.4 `p19`: irregular form 'śarman'; generator gives ['śarmaṇi']. Note: Vedic locative with the ending dropped (śarman for śarmaṇi); the padapāṭha reads शर्मन् and the traditional commentary explains it by 'सुपां सुलुक्'.
- T2.5 `p2.morph.stem`: stem 'asat' equals the inflected form; check it is the prātipadika
- T2.5 `p5.morph.stem`: stem 'sat' equals the inflected form; check it is the prātipadika
- T2.5 `p15.morph.stem`: stem 'kim' equals the inflected form; check it is the prātipadika
- T2.5 `p19.morph.stem`: stem 'śarman' equals the inflected form; check it is the prātipadika
- T3.1 `lines[0]`: line 1 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (nāsīd rajo no vyomā) has 10 written syllables in every witness; it scans as 11 when vyomā is sounded vi-omā, as Vedic recitation allows.
- T4.2 `words.w8.components.1.sense`: The sense recorded for prefix ā is MW 'near, near to, towards', but the meaning given is 'over' / 'पूरी तरह'. For ā + √vṛ 'cover over' the sense is plausible, but recorded sense and meaning do not match; a human should decide. (suggested: Make the sense gloss and meaning agree.)
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
