# v22: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v22 --sources mahabharata-anushasana-149,mbh-critical-edition-13-135,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T3.5 `translations.hi.lines.0.3.text`: Hindi सर्वसमर्थ प्रभु for prabhaviṣṇu adds all; English and MW say only mighty/powerful (same in words.w4.meaning.hi). (suggested: शक्तिमान् प्रभु को)
- T4.9 `annotations.a1.citations`: built on bhū: no cited excerpt shows the root.
- T4.9 `annotations.a3.body`: Only some manuscripts have this verse is stronger than the CE excerpt, which only shows it as a starred appendix passage under 13.135.14. (suggested: In the critical edition this verse is not in the main text; it is printed as an extra (starred) passage under the first name-verse.)
- T4.10 `annotations.a2.body`: Avatāra and demon-slaying claims in the site voice, not marked as tradition (mild).
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
