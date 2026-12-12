# v8: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/madhurashtakam.json --verse v8 --sources bhaktibharat-madhurashtakam,gitapress-stotraratnavali,greenmesg-madhurashtakam,ku-ms-madhurashtak,sanskritdocuments-madhunew,sanskritdocuments-madhurst,shlokam-madhurashtakam,wikisource-sa-madhurashtakam --confirm "<your name>"`
- T3.5 `translations.en.lines.1`: 'herding stick' / 'गायें हाँकने की लाठी' adds 'herding' to yaṣṭi (MW: 'a staff, stick, wand'; Gita Press लकुटी). Plausible from context; a human can decide whether to keep it. (suggested: Use 'stick' / 'लाठी' in the segment and keep 'herding' in the bhāvārtha only.)
- T1.9 `v8.p4`: 'madhurāḥ' is analysed differently in v8 and v8; fine if the context differs, but say why
