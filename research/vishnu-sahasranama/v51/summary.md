# v51: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v51 --sources gita-press-vishnu-sahasranama-hindi,mbh-critical-edition-13-135,mbh-kumbhakonam-13-254,sastry-1927-vishnu-sahasranama-shankara-bhashya,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.1 `words.w1.padaccheda`: Vidyut's sandhi rules can't split 'amṛtyuḥ' into a + mṛtyu; verify by hand
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'sarvadṛk' into sarva + dṛś; verify by hand
- T2.1 `words.w10.padaccheda`: Vidyut's sandhi rules can't split 'viśrutātmā' into viśruta + ātman; verify by hand
- T2.1 `words.w11.padaccheda`: Vidyut's sandhi rules can't split 'surārihā' into sura + ari + han; verify by hand
- T3.5 `translations.en.lines.0.4`: sandhimān rendered 'the Enjoyer of the fruits of deeds' (commentary sense, sastry-1927 202 / Krishnananda) rather than MW 'at peace' / literal 'having a joining'. Grounded; human to confirm the commentary reading belongs in the main line. Same for bhāvārtha.
- T4.1 `words.w5.meaning`: Enjoyer sense supported by sastry-1927 202, Krishnananda, Gita Press, but mw-samdhimat has no enjoyer sense (only at peace / concurrence / alliance). Human may confirm or add a note that the sense is from the commentary.
- T4.2 `words.w5.components.0.sense`: MW sense for saṃdhimat ('existing in peace') doesn't support the chosen Śaṅkara reading 'Enjoyer'; MW sense is an alternative. Human may note it.
- T4.5 `words.w5.meaning`: sandhimān headline 'Enjoyer of the fruits of deeds' is the commentary reading (sastry-1927 202), unattributed in the line and bhāvārtha; plain sense 'having a joining', MW 'at peace'. Owner to decide house reading (same MW-vs-tradition lead question as v41/v45).
- T1.9 `v9.p7`: 'kim' is analysed differently in v8 and v9; fine if the context differs, but say why
- T1.9 `v21.p7`: 'tasya' is analysed differently in v18 and v21; fine if the context differs, but say why
