# v2: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/18 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v2 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-2 --confirm "<your name>"`
- T2.1 `words.w14.padaccheda`: Vidyut's sandhi rules can't split 'dhānyan' into ha + anyat; verify by hand
- T2.10 `p14`: Vidyut's lexicon lacks the stem 'svadhā'; it reads the form only as ['svadhāman Stri Trtiya Eka']
- T2.4 `p24`: irregular form 'āsa'; generator gives ['babhūva']. Note: Vedic perfect of as kept as āsa: in later Sanskrit as takes the form bhū here (babhūva). The traditional commentary explains it by 'छन्दस्युभयथा' (Pāṇini 3.4.117): in the Veda this ending counts as a present-type ending, so as is not replaced by bhū.
- T2.5 `p22.morph.stem`: stem 'kim' equals the inflected form; check it is the prātipadika
- T3.1 `lines[0]`: line 1 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (na rātryā ahna āsīt praketaḥ) has 10 written syllables in every witness; it scans as 11 when rātryā is sounded rātriyā, as Vedic recitation allows.
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
