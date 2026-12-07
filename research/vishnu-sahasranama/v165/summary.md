# v165: stotram-refine run, 2026-12-07

**Outcome:** `ai_verified`. Penalty 0 → 0. 3/8 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v165 --sources mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'sahasrapādākṣiśirorubāhave' into sahasra + pāda + akṣi + śiras + ūru + bāhave; verify by hand
- T2.10 `p8`: Vidyut's lexicon lacks the stem 'śāśvat'; it reads the form only as ['śāśvata Napumsaka Saptami Eka', 'śāśvata Napumsaka Sambodhana Dvi', 'śāśvata Pum Saptami Eka']
- T3.1 `lines[line 2 pāda 2]`: line 2 pāda 2: syllable(s) [5] break vaṃśastha (got LGLGLLLGLGLG); recorded as irregular: Pāda d: the common reading सहस्रकोटि has a light 5th syllable; vaṃśastha needs it heavy (only the critical edition's appendix reads कोटी). Kept by majority of witnesses.
- T4.9 `annotations.a1.body`: 'not in the main text of the epic; only in some manuscripts' is true of the critical edition (appendix *635) but Kumbhakonam prints them as 13.254.148. Name the edition (EN+HI).
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
- T1.9 `v107.p6`: 'yat' is analysed differently in v14 and v107; fine if the context differs, but say why
- T1.9 `v139.p2`: 'idam' is analysed differently in v138 and v139; fine if the context differs, but say why
- T1.9 `v142.p7`: 'sahasram' is analysed differently in v138 and v142; fine if the context differs, but say why
- T1.9 `v143.p10`: 'śreyaḥ' is analysed differently in v94 and v143; fine if the context differs, but say why
- T1.9 `v143.p12`: 'anuttamam' is analysed differently in v107 and v143; fine if the context differs, but say why
- T1.9 `v144.p6`: 'tejaḥ' is analysed differently in v15 and v144; fine if the context differs, but say why
- T1.9 `v147.p6`: 'brahma' is analysed differently in v15 and v147; fine if the context differs, but say why
- T1.9 `v148.p3`: 'aśubham' is analysed differently in v139 and v148; fine if the context differs, but say why
- T1.9 `v151.p4`: 'diśaḥ' is analysed differently in v129 and v151; fine if the context differs, but say why
- T1.9 `v156.p11`: 'etat' is analysed differently in v142 and v156; fine if the context differs, but say why
- T1.9 `v157.p6`: 'bhūtāni' is analysed differently in v17 and v157; fine if the context differs, but say why
- T1.9 `v158.p11`: 'śreyaḥ' is analysed differently in v94 and v158; fine if the context differs, but say why
- T1.9 `v162.p10`: 'te' is analysed differently in v159 and v162; fine if the context differs, but say why
