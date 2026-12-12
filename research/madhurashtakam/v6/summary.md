# v6: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 13/14 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/madhurashtakam.json --verse v6 --sources bhaktibharat-madhurashtakam,gitapress-stotraratnavali,greenmesg-madhurashtakam,ku-ms-madhurashtak,sanskritdocuments-madhunew,sanskritdocuments-madhurst,shlokam-madhurashtakam,wikisource-sa-madhurashtakam --confirm "<your name>"`
- T2.10 `p7`: Vidyut's lexicon lacks the stem 'vīcī'; it reads the form only as ['vīci Pum Prathama Dvi', 'vīci Pum Dvitiya Dvi', 'vīci Pum Sambodhana Dvi']
- T2.5 `p1.morph.stem`: stem 'guñjā' equals the inflected form; check it is the prātipadika
- T2.5 `p3.morph.stem`: stem 'mālā' equals the inflected form; check it is the prātipadika
- T2.5 `p5.morph.stem`: stem 'yamunā' equals the inflected form; check it is the prātipadika
- T2.5 `p7.morph.stem`: stem 'vīcī' equals the inflected form; check it is the prātipadika
- T4.9 `words.w5.aside`: The aside's geographic/visual claims (rises in the Himālaya, joins the Gaṅgā at Prayāga, clear water beside the Gaṅgā's yellowish stream) are not supported by the evidence given; the aside has no citation.
