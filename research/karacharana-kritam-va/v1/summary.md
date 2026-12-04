# v1: stotram-refine run, 2026-12-04

**Outcome:** `ai_verified`. Penalty 0 → 0. 17/17 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/karacharana-kritam-va.json --verse v1 --sources bhaktibharat-karacharana,divyananda-stotraratnavali,drikpanchang-shiva-manasa-puja,gitapress-stotraratnavali,greenmesg-kara-carana-kritam,gretil-bhagavata-11-2-36,gretil-manusmrti-11-44-12-3-11,sanskritdocuments-shivaaparaadha,shlokam-karacharana,shlokam-shiva-aparadha,vanivilas-works-sankara-vol17,wikisource-brihat-stotra-ratnakara,wikisource-gita-18-15,wikisource-shivamanasapuja --confirm "<your name>"`
- T4.8 ``: Outside T4.8, for a human: the Hindi notes for w1 and w9 use the grammar term विशेषण (adjective); the plain-language rule may want it reworded as what the word does.
- T4.9 `annotations.a1.body`: "The old law-books sort every act the same way" generalises from one law-book (Manu 12.3); Bhāgavata is a purāṇa; Manu gives three channels while the verse lists six. Minor; human to decide whether to narrow. (suggested: en: "Manu's law-book sorts every act along the same lines: karma is born of mind, speech and body (Manu 12.3) …"; hi: "मनुस्मृति भी कर्म को इसी तरह बाँटती है: …")
