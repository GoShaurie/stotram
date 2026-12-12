# v4: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 10/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/ranganathashtakam.json --verse v4 --sources bhaktibharat-ranganathashtakam,greenmesg-ranganathashtakam,sanskritdocuments-ranganathashtakam,shlokam-ranganathashtakam,templepurohit-ranganathashtakam,vedadhara-ranganathashtakam --confirm "<your name>"`
- T4.4 `words.w3.components.0.meaning`: Mukunda glossed only as a name of Viṣṇu; neither component nor c3 note explains what the name means. Borderline under T4.4; human to decide.
- T4.5 `annotations.a2.body`: The note presents 'God bowing to His own form at Śrīraṅgam' and 'Mukunda and the Lord of Śrīraṅgam are one god' as the plain sense. Reading Mukunda as Raṅganātha's own form is a Vaiṣṇava theological reading, not stated in the verse. The note records the alternative reading mukunda-vandya, so flag not fail. (suggested: Attribute the identification: 'Vaiṣṇava tradition holds that Mukunda and Raṅganātha are the same Viṣṇu, so the line can be read as God bowing to His own form.')
- T4.9 `annotations.a2.citations`: No excerpt names Raṅganātha as Viṣṇu; mw-shriranga quote omits the 'accord. to some of Śiva' qualifier; 'Mukunda and the Lord of Śrīraṅgam are one god' is stronger than any cited source. (suggested: Soften/attribute, and quote the MW entry in full.)
- T1.9 `v8.p10`: 'aṅgam' is analysed differently in v8 and v8; fine if the context differs, but say why
