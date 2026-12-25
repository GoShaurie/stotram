# Agent briefs for the Chalisa run
Repo /Users/shauryab/Documents/stotram, file data/stotrams/hanuman-chalisa.json, evidence research/hanuman-chalisa/<verse>/.

## Drafter
Mode: draft. Awadhi text: read checks/DRAFTING-VERNACULAR.md (it names the example to match, and two story lists you must read) with checks/DRAFTING.md and docs/EDITORIAL_GUIDE.md.
Evidence: your verse's drafts/context.json and sources/. Use only story details the excerpts state: check the original wording, not only a printed translation, and add no epithets such as "old".
Read each sentence back: every pronoun has a clear owner, reported speech is marked as speech, and the Hindi sounds natural, not translated.
A reading that rests on one modern commentary is "it can also be heard as", not "tradition". A thin variant (spelling, or one small word) is an aside, not a card.
Write to research/hanuman-chalisa/<verse>/drafts/<a or b>.json; don't read the other draft. Copy `label` (and `pada_count`, `meter_irregular` if present) from the skeleton. Finish with draft-check at 0 fails. Report in 2–4 lines.

Hindi component gloss of a verb in -ai/-ahi that states a fact: use 'करता है', not the wish form 'करे'.
From v26 on, sources/ also has hanuman-bahuk.md: ten passages of Tulsidas's other hymn to Hanuman (marked ancient, so its citations show on the site). Use a passage only when it truly echoes your verse's words or idea, and cite it directly, not through the commentary. If two verses could use the same passage, used-stories.md decides.
You may read files with cat, ls and grep in Bash.

## Judge
Awadhi text: read the "Vernacular texts" section of checks/judges/README.md. Judge each verse separately, using only that verse's own research/hanuman-chalisa/<verse>/sources folder as evidence. Judge every check named in your task by its rubric checks/judges/<CHECK>.md, from the input bundle research/hanuman-chalisa/<verse>/judge-inputs/<bundle>.json:
- wording: T4.1.json (T4.1); evidence: all sources
- structure: group-structure.json (T5.2, T5.3); evidence: all sources
- meaning: group-meaning.json (T4.2, T4.3, T4.4; ignore T4.1 if listed); evidence: all sources
- translation: group-translation.json (T3.5, T4.6, T4.7, T4.8, and T5.4b for v42); evidence: all except mw-*, platts, turner-cdial
- notes: group-annotations.json (T4.5, T4.9, T4.10); evidence: all except mw-*, platts, turner-cdial unless a note cites them. Check every story detail against the excerpts, the Sanskrit or Awadhi and not only the printed translation, in English and Hindi.
Reply with ONLY JSON: {"<verse>": {"<check>": [findings], …}, …}, with every check of your task for every verse ([] when clean).
