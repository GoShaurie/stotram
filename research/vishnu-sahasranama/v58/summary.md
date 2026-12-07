# v58: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 0/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v58 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'subhujo' into su + bhuja; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'mahendro' into mahat + indra; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'vasudo' into vasu + da; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'naikarūpo' into naika + rūpa; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'bṛhadrūpaḥ' into bṛhat + rūpa; verify by hand
- T2.1 `words.w9.padaccheda`: Vidyut's sandhi rules can't split 'śipiviṣṭaḥ' into śipi + viṣṭa; verify by hand
- T2.8b `compounds.c2.vigraha`: Vigraha 'महान् चासौ इन्द्रः च' has a stray final च (cosmetic). (suggested: महान् चासौ इन्द्रः)
- T4.9 `annotations.a3.body`: 'from the Ṛg Veda, given there to Viṣṇu and to Rudra' is slightly stronger than mw-shipivishta (applied to Rudra-Śiva and Viṣṇu, RV.; rays sense per Sāyaṇa). Also: w5 aside 'same name used for Kubera' not shown by evidence (Sastry 269 Vya. only 'equal to Kubera in charity').
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
