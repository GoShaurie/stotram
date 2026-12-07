# v5: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v5 --sources mahabharata-anushasana-149,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T3.5 `translations.en.bhavartha`: Bhāvārtha adds reflective framing no pada states ("Everything around me changes", "What never changes is what I can hold on to"; HI same). Acceptable as paraphrase; human to decide.
- T4.5 `annotations.a1.body`: "He is not one of the things nature produces. He is what all of them change around." is a Sāṃkhya-style claim stated as plain sense; dictionary only gives "unchangeable". Consider attributing.
