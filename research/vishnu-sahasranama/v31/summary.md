# v31: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/12 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v31 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-critical-edition-bhagavad-gita,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w10.padaccheda`: Vidyut's sandhi rules can't split 'kṣetrajño'kṣara' into kṣetrajñaḥ + akṣaraḥ; verify by hand
- T4.1 `words.w11.meaning`: "indeed, also": MW eva gives indeed/just/only but not "also" (only as expletive in eva ca). (suggested: indeed, only (emphatic))
- T4.8 `translations.hi.lines.1`: Hindi keeps अक्षर bare; in modern Hindi it usually means letter. Human to decide on a gloss like अक्षर (अविनाशी).
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
