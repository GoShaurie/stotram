# v3: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v3 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-3 --confirm "<your name>"`
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'sarvamā' into sarvam + āḥ; verify by hand
- T2.4 `p4`: could not generate from the stated analysis: gU|a must be an SLP1 string.
- T2.4 `p9`: irregular form 'āḥ'; generator gives ['āsīd', 'āsīt']. Note: Vedic past form of as 'to be' without the -ī- (āḥ for āsīt). The padapāṭha reads आः, and the traditional commentary explains it: 'बहुलं छन्दसि' इतीडभावे ... 'तिप्यनस्तेः' (Pāṇini 8.2.73). The generator only builds āsīt.
- T2.4 `p18`: irregular form 'mahinā'; generator gives ['mahimnā']. Note: Vedic short form of mahimnā, 'by the might' (MW: mahimnā or mahinā, RV). The padapāṭha reads महिना and the traditional commentary glosses it माहात्म्येन. The generator only builds mahimnā.
- T2.5 `p10.morph.stem`: stem 'idam' equals the inflected form; check it is the prātipadika
- T3.1 `lines[1]`: line 2 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda c (tucchyenābhv apihitaṃ yad āsīt) has 10 written syllables in every witness; it scans as 11 when ābhv is sounded ābhu, as the padapāṭha gives it.
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
