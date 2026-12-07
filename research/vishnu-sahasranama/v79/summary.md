# v79: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v79 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'svavaśo' into sva + vaśa; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'naikātmā' into naika + ātman; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'naikakarmakṛt' into naika + karman + kṛt; verify by hand
- T2.1 `words.w9.padaccheda`: Vidyut's sandhi rules can't split 'ratnagarbho' into ratna + garbha; verify by hand
- T2.1 `words.w10.padaccheda`: Vidyut's sandhi rules can't split 'dhaneśvaraḥ' into dhana + īśvara; verify by hand
- T2.5 `p5.morph.stem`: stem 'naikakarmakṛt' equals the inflected form; check it is the prātipadika
- T4.9 `annotations.a2.body`: Kṛṣṇa as a boy minding calves in Vṛndāvana: Gita Press 472 says only वृन्दावन में बछड़ों का पालन; Kṛṣṇa not named (framed as tradition). First Gita Press locator should be name ४७१.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
