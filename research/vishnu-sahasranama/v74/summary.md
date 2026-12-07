# v74: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v74 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T4.4 `words.w1.meaning`: ṛtu gets only a bare gloss (the Season); Śaṅkara (sastry-1927 416) reads it as His aspect as Time, given only in alternatives. Human: consider a one-line aside.
- T4.9 `annotations.a1.body`: Gītā paraphrase (He is the Time by which all is counted) is looser than the only evidence, Sastry 418 quoting Bh.G. I am the time of counting; the Gītā is reached only through the commentary.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
