# v86: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 1/7 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v86 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'maharṣiḥ' into mahā + ṛṣi; verify by hand
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'kapilācāryaḥ' into kapila + ācārya; verify by hand
- T2.1 `words.w3.padaccheda`: Vidyut's sandhi rules can't split 'kṛtajño' into kṛta + jña; verify by hand
- T2.1 `words.w4.padaccheda`: Vidyut's sandhi rules can't split 'medinīpatiḥ' into medinī + pati; verify by hand
- T2.1 `words.w5.padaccheda`: Vidyut's sandhi rules can't split 'tripadastridaśādhyakṣo' into tripadaḥ + tridaśa + adhyakṣaḥ; verify by hand
- T2.1 `words.w6.padaccheda`: Vidyut's sandhi rules can't split 'mahāśṛṅgaḥ' into mahā + śṛṅga; verify by hand
- T2.5 `p8.morph.stem`: stem 'kṛtāntakṛt' equals the inflected form; check it is the prātipadika
- T4.10 `annotations.a3.body`: Matsya story told in narrator voice without "in the tradition's telling"; supported by Sastry 536 and Gita Press. Mythological narration, not a claim; human may add light attribution.
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
- T1.9 `v75.p5`: 'avyayam' is analysed differently in v11 and v75; fine if the context differs, but say why
