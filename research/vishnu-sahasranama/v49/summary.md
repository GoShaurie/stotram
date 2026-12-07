# v49: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v49 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'maheṣvāso' into mahā + iṣvāsaḥ; verify by hand
- T2.1 `words.w7.padaccheda`: Vidyut's sandhi rules can't split 'surānando' into sura + ānandaḥ; verify by hand
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'govindo' into go + vindaḥ; verify by hand
- T4.9 `annotations.a2.body`: Aniruddha as one of the four forms rests only on a link to #verse-44 (should be #v44-a3); no excerpt in this pack.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
