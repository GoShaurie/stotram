# v7: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 20/20 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v7 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-7 --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'visṛṣṭiryata' into visṛṣṭiḥ + yataḥ; verify by hand
- T2.4 `p15`: irregular form 'vyoman'; generator gives ['vyomani', 'vyomni']. Note: Vedic locative with its ending dropped (vyoman for vyomani): the traditional commentary says 'सप्तम्या लुक्। ' न ङिसंबुद्ध्योः' इति नलोपप्रतिषेधः', so the final n also stays. The generator only builds vyomani / vyoman-i forms.
- T2.5 `p15.morph.stem`: stem 'vyoman' equals the inflected form; check it is the prātipadika
- T3.1 `lines[1]`: line 2 has 21 syllables, not divisible into 2 pādas; recorded as irregular: Pāda c (yo asyādhyakṣaḥ parame vyoman) has 10 written syllables; it scans as 11 when vyoman is sounded vi-oman, as Vedic recitation allows.
- T3.1 `lines[line 1 pāda 1]`: line 1 pāda 1: 10 syllables, triṣṭubh (Vedic) has 11 (LGLGGLLGLG); recorded as irregular: Pāda b (yadi vā dadhe yadi vā na) has only 9 syllables in every witness; the hymn's last verse leaves it short.
- T3.1 `lines[line 1 pāda 2]`: line 1 pāda 2: 10 syllables, triṣṭubh (Vedic) has 11 (LLLGLGLLGL); recorded as irregular: Pāda b (yadi vā dadhe yadi vā na) has only 9 syllables in every witness; the hymn's last verse leaves it short.
- T3.4 `padas.p10`: 'yadi vā na' (p8-p10) has no kriyā and no adhyāhāra though dadhe is understood (noted only on w9); 'yadi vā dadhe' has no supplied 'he'. Borderline; a human should decide whether to add adhyāhāra dadhe for p10.
- T4.9 `annotations.a2.body`: Last sentence says the overseer 'is set there in his own greatness, in the words of the Chāndogya Upaniṣad'. Sāyaṇa gives 'own self' as one of several glosses of vyoman and cites Chāndogya 7.24.1 for that reading; the note joins two separate readings into one picture. (suggested: Drop the 'set there' wording, or present the own-self reading separately.)
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
