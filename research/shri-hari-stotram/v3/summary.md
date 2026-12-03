# v3: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/shri-hari-stotram.json --verse v3 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T4.1 `words.w2.components[1].meaning.en`: vrāta glossed EN 'all' but HI 'समूह'; MW gives only 'a multitude, flock, assemblage…'. Loose; human to decide. (suggested: EN component meaning 'multitude' to match HI.)
- T4.3 `words.w1.meaning`: ramākaṇṭhahāra is a metaphor; meaning gives only the literal picture and never says what it means (He is the ornament Lakṣmī holds closest). No source states the intended sense; human to decide. (suggested: en '(Him, i.e. Hari) whom Ramā, i.e. Lakṣmī, holds close like the necklace at her throat'.)
