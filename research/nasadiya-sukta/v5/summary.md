# v5: stotram-refine run, 2026-12-09

**Outcome:** `ai_verified`. Penalty 0 → 0. 11/13 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/nasadiya-sukta.json --verse v5 --sources gretil-rv-aufrecht,griffith-rv-10-129,lrc-rv-metrically-restored,wikisource-rv-10-129-sayana,wikisource-tb-2-8-9,wisdomlib-rv-10-129-5 --confirm "<your name>"`
- T2.10 `p15`: Vidyut's lexicon lacks the stem 'svadhā'; it reads the form only as ['svadhāman Stri Prathama Eka']
- T2.4 `p7`: irregular form 'āsī3t'; generator gives ['āsīd', 'āsīt']. Note: āsīt with its ī prolonged to three beats (pluta, written ३) for a question weighing alternatives; the traditional commentary cites 'विचार्यमाणानाम्' (Pā. 8.2.97). The generator builds only plain āsīt.
- T2.4 `p10`: irregular form 'āsī3t'; generator gives ['āsīd', 'āsīt']. Note: āsīt with its ī prolonged to three beats (pluta, written ३) for a question weighing alternatives; the traditional commentary cites 'विचार्यमाणानाम्' (Pā. 8.2.97) and 'उपरि स्विदासीदिति च' (Pā. 8.2.102). The generator builds only plain āsīt.
- T2.5 `p15.morph.stem`: stem 'svadhā' equals the inflected form; check it is the prātipadika
- T3.5 `translations.en.bhavartha`: 'at the very start' / 'इस आरम्भ में भी' and 'something had begun' are in no pada; a human should decide. (suggested: 'Even here nothing is certain. There were those who place the seed, and there were great powers.' Same in HI.)
- T3.5 `translations.hi.lines[1].segment[w12]`: HI 'देने का वेग' adds 'वेग'; MW prayati gives 'offering, gift; intention, will, effort'. (suggested: 'देने का भाव' or 'अर्पण / प्रयत्न'.)
- T1.9 `v1.p21`: 'kim' is analysed differently in v1 and v1; fine if the context differs, but say why
- T1.9 `v4.p2`: 'tat' is analysed differently in v2 and v4; fine if the context differs, but say why
