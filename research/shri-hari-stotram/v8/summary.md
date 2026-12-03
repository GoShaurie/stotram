# v8: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 9/11 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock /Users/shauryab/Documents/stotram/data/stotrams/shri-hari-stotram.json --verse v8 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T3.4 `padas.p9.role`: guṇaughaiḥ tagged karaṇa with head atītam; nothing is done by means of the guṇas. Better kartā (passive atīta) or 'with respect to'. (suggested: Change role and add a short note on the instrumental with atīta.)
- T3.5 `translations.en.bhavartha`: 'Praised with so much, He is held by none of it.' goes past guṇaughair atītam (hi: 'इतनी स्तुति पाकर भी वे किसी गुण में बँधे नहीं।'). The guide allows one short line of spiritual sense; human to decide. (suggested: 'Sung and surrounded as He is, He stays beyond every quality.')
- T4.2 `words.w4.components[0].sense`: gata glossed 'directed towards' (MW example has gata last); first in a bahuvrīhi it usually means 'gone' (gata-spṛha). 'From whom both arāga and rāga have gone' (arāga-rāga as a pair) is a strong alternative, maybe the main reading. (suggested: Spell out the 'departed' reading; consider making it main.)
- T4.9 `verse.annotations.a1.body`: 'This is Śeṣa' — verse says only nāga; no a1 citation names this serpent as Śeṣa (shlokam does). Guide says don't hedge plain identifications; consider adding the shlokam citation. (suggested: Add citation shlokam-sri-hari-stotram v8 'the serpent Adishesha rests'.)
