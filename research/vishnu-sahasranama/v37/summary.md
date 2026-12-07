# v37: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v37 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'prāṇadaḥ' into prāṇa + da; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'prajāpatiḥ' into prajā + pati; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'hiraṇyagarbho' into hiraṇya + garbhaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'bhūgarbho' into bhū + garbhaḥ; verify by hand
- T4.1 `words.w4.sources`: Sastry 1927 cited on w4/w5 but its excerpt has no text for names 65–73 (only the numbering supports the one-name count). Drop the citation or confirm the combined-name claim from the numbering.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
