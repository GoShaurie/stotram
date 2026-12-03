# v9: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 13/16 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock /Users/shauryab/Documents/stotram/data/stotrams/shri-hari-stotram.json --verse v9 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T2.5 `p1.morph.stem`: stem 'idam' equals the inflected form; check it is the prātipadika
- T3.5 `translations.en.bhavartha`: 'keeping it close like a necklace at the throat' adds an action no pada states; kaṇṭhahāram only renames the aṣṭaka. (suggested: '…this eight-verse hymn of Murāri, a necklace for the throat, …')
- T4.8 `translations.hi.lines`: Lines 1–2 read 'इस मुरारि के कण्ठहार-रूपी अष्टक' — ambiguous ('of this Murāri'). (suggested: Place 'इस' before 'कण्ठहार-रूपी'.)
