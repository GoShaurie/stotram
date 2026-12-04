# v1: stotram-refine run, 2026-12-04

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/manojavam-hanuman-shloka.json --verse v1 --sources buhnemann-1983-ramaraksha,drikpanchang-ramaraksha,greenmesg-manojavam,sanskritdocuments-ramaraksha-sartha,shlokam-manojavam,valmiki-ramayana-4-3,valmiki-ramayana-4-44,valmiki-ramayana-4-66,valmiki-ramayana-5-1,valmiki-ramayana-5-11,valmiki-ramayana-5-36,wikisource-anandaramayana-ramaraksha,wikisource-ramanama-sankirtanam,wikisource-ramaraksha-stotram-alt,wikisource-ramaraksha-stotram --confirm "<your name>"`
- T4.9 `verse.annotations.a5.citations[0]`: Citation source ramaraksha-stotra has no excerpt file in sources/; claim is supported by the other a5 witnesses. (suggested: Add sources/ramaraksha-stotra.md excerpt of v. 33 (and v. 32 last pada).)
