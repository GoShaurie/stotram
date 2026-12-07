# v50: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v50 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'marīcirdamano' into marīciḥ + damanaḥ; verify by hand
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'suparṇo' into su + parṇa; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'bhujagottamaḥ' into bhujaga + uttama; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'hiraṇyanābhaḥ' into hiraṇya + nābhi; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'sutapāḥ' into su + tapas; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'padmanābhaḥ' into padma + nābhi; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'prajāpatiḥ' into prajā + pati; verify by hand
- T2.8b `compounds.c2.subtype`: bhujaga-uttama as ṣaṣṭhī tatpuruṣa 'भुजगानाम् उत्तमः' is a selection-from-group genitive (P. 2.2.10 na nirdhāraṇe); traditionally awkward though the meaning 'best of serpents' stands. Human to decide.
- T2.8b `compounds.c3.vigraha`: Vigraha 'हिरण्यं नाभिः यस्य सः' puts neuter hiraṇyam beside feminine nābhiḥ; clearer: 'हिरण्मयी नाभिः यस्य सः'. Meaning fine.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
