# v66: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v66 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.9 `annotations.a2.body`: Says Śūra was a real man of the Yādava clan (HI वास्तविक व्यक्ति); mw-shura only names him as an epic figure. Suggest: Śūra is also the name of a Yādava, in the epic the father of Vasudeva and grandfather of Kṛṣṇa.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
