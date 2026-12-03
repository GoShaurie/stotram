# v1: stotram-refine run, 2026-12-03

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock /Users/shauryab/Documents/stotram/data/stotrams/shri-hari-stotram.json --verse v1 --sources brihat-stotra-ratnakara-bareli,brihat-stotra-ratnakara-khemraj,brihat-stotra-ratnakara-nirnayasagara-1899,brihat-stotra-ratnakara-varanasi-1975,sanskritdocuments-haristotra,shlokam-sri-hari-stotram,stotranidhi-sri-hari-stotram,stuti-manimala-1985,vicharadipaka-1922-brahmananda --confirm "<your name>"`
- T4.1 `words.w2.components[0].meaning`: kacat active = 'to sound'; 'to shine' is middle voice. No 'jingling' alternative recorded. (suggested: Add the jingling alternative.)
- T4.2 `words.w2.components[0].sense`: kacat taken as 'shining'; MW gives 'to shine' only for Ātmanepada kacate; Parasmaipada kacati = 'to sound, cry', so the active participle could mean 'sounding' (a jingling garland). Notes already discuss it; human to decide on a hedge. (suggested: Optionally add the 'jingling' reading as an alternative, or note that 'shining' extends the Ātmanepada sense.)
- T4.5 `stotram.attribution.en`: Authorship stated as fact; evidence is printed colophons. Human to decide on framing.
- T4.5 `words.w6.aside`: Aside calls māyā 'the power that makes the world appear' and 'no one can get past it'; durāvāra = hard to restrain; world-making sense is a school view. (suggested: 'Māyā is His wondrous power. Dur-āvāra says it is hard to hold back: no one can stop it.')
- T4.9 `verse.annotations.a1.citations[4].quote`: Quote 'to be restrained, invincible' drops 'd˚' (difficult), reversing the sense. (suggested: 'd˚ to be restrained, invincible'.)
