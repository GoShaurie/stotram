# v121: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v121 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'niyantā'niyamo'yamaḥ' into niyantā + aniyamaḥ + ayamaḥ; verify by hand
- T2.10 `p10`: Vidyut's lexicon lacks the stem 'ayama'; it reads the form only as ['√yam Lan Madhyama Eka']
- T3.1 `lines[1]`: line 2 has 17 syllables, not divisible into 2 pādas; recorded as irregular: Epic: pāda c (अपराजितः सर्वसहो) has 9 syllables, so this half-verse has 17. Every witness has this reading (MBh critical edition 13.135.105c, Kumbhakonam 13.254.107, Wikisource, Krishnananda, Śaṅkara's text); a hypermetric pāda of the epic, kept as found.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
