# v7: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 14/14 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/madhurashtakam.json --verse v7 --sources bhaktibharat-madhurashtakam,gitapress-stotraratnavali,greenmesg-madhurashtakam,ku-ms-madhurashtak,sanskritdocuments-madhunew,sanskritdocuments-madhurst,shlokam-madhurashtakam,wikisource-sa-madhurashtakam --confirm "<your name>"`
- T2.5 `p1.morph.stem`: stem 'gopī' equals the inflected form; check it is the prātipadika
- T2.5 `p2.morph.stem`: stem 'madhurā' equals the inflected form; check it is the prātipadika
- T2.5 `p3.morph.stem`: stem 'līlā' equals the inflected form; check it is the prātipadika
- T2.5 `p4.morph.stem`: stem 'madhurā' equals the inflected form; check it is the prātipadika
