# v1: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 13/14 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/madhurashtakam.json --verse v1 --sources advaita-l-madhuradhipate,bhaktibharat-madhurashtakam,gitapress-stotraratnavali,greenmesg-madhurashtakam,ku-ms-madhurashtak,sanskritdocuments-madhunew,sanskritdocuments-madhurst,shlokam-madhurashtakam,wikisource-sa-madhurashtakam --confirm "<your name>"`
- T3.4 `adhyahara.x2.head`: x2 'tasya' (His) is attached only to p1 (adharam), but the sense covers every item in the list. Grammatical but narrower than the meaning; a human should decide whether to keep p1 or record the wider scope in a note.
