# v103: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v103 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'manojavastīrthakaro' into manas + javaḥ + tīrtha + karaḥ; verify by hand
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'vasuretā' into vasu + retāḥ; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'vasuprado' into vasu + pradaḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'vasurvasumanā' into vasuḥ + vasu + manāḥ; verify by hand
- T3.5 `translations.en.bhavartha`: Bhāvārtha "whose mind is a treasure" (HI: मन ही खज़ाना) vs line/gloss "whose mind is excellent"; no source reads treasure. Human may align.
- T4.3 `words.w1.meaning`: Tīrthakara given only as literal "Maker of fords"; contextual "teacher of the sacred lore" (Śaṅkara 691, Gita Press) only in alternatives. Human may surface it.
- T4.7 `translations.hi.lines.1.w7`: HI adds स्वयं ("the Offering itself") where the EN segment has just "and the Offering"; minor.
- T4.9 `annotations.a1.body`: Hayagrīva/Madhu-Kaiṭabha story told as fact; source (Sastry 691) introduces it with "The Pauranikas say". Lead-in "It tells a story too" only loosely attributes it; human to decide.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
