# v30: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 8/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v30 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'vaṣaṭkāro' into vaṣaṭ + kāraḥ; verify by hand
- T2.5 `p5.morph.stem`: stem 'bhūtakṛt' equals the inflected form; check it is the prātipadika
- T2.5 `p6.morph.stem`: stem 'bhūtabhṛt' equals the inflected form; check it is the prātipadika
- T2.8b `compounds.c1.subtype`: vaṣaṭ-kāra typed tatpuruṣa subtype gati; gati label doubtful (MW gives only the exclamation vaṣaṭ). Human to drop or relabel the subtype.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
