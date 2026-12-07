# v2: stotram-refine run, 2026-12-05

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/10 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/vishnu-sahasranama.json --verse v2 --sources stotranidhi-vishnu-sahasranama,swami-krishnananda-vishnu-sahasranama,wikisource-vishnu-sahasranama-stotram --confirm "<your name>"`
- T2.8 `p9`: bahuvrīhi c2 has role 'karma'; it should qualify something unless it stands alone as a name: confirm
- T4.2 `words.w9.meaning`: Viṣvaksena glossed as 'Viṣṇu's attendant' (also shapes w1, w3). mw-vishvaksena lists the name first as Viṣṇu-Kṛṣṇa himself (MBh.), later as an attendant of Viṣṇu (Pur.). In a Viṣṇu stotra the verse is commonly read as refuge in Viṣṇu under this name. Human to decide, or record both senses.
