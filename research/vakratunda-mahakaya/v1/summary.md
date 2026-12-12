# v1: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vakratunda-mahakaya.json --verse v1 --sources agni-purana-71,bhagavadgita-11-12,bhaktibharat-vakratunda,brihatstotraratnakara-vedapadastava,ganesha-purana-1-45,ganesha-purana-1-91,ganesha-purana-2-78,garuda-purana-1-129,garuda-purana-1-231,greenmesg-vakratunda-mahakaya,lakshminarayana-samhita-2-144,mahanarayana-upanishad-gayatris,mudgala-purana-1-32,mudgala-purana-1-34,mudgala-purana-1-38,mudgala-purana-2-5,samskararatnamala-ganapati-puja,shlokam-vakratunda-mahakaya,wikisource-adi-shankaracharya-pujavidhi,wikisource-pratahsmaranam,yajnavalkya-smriti-1-271 --confirm "<your name>"`
- T2.1 `words.w2.padaccheda`: Vidyut's sandhi rules can't split 'mahākāya' into mahat + kāya; verify by hand
