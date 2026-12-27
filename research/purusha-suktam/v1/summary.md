# v1: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 6/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v1 --sources gretil-avs-19-6,gretil-bhagavadgita,gretil-bhagavata,gretil-rv-aufrecht,gretil-svetasvatara,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-rv-10-90-sayana,wikisource-sb-13-6-2,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-1 --confirm "<your name>"`
- T3.1 `lines[1]`: line 2 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pādas c and d are joined (vṛtvāty = vṛtvā aty), so the line has 15 written syllables; read apart, each pāda has its 8.
- T4.3 `words.w9.meaning`: Only the measure is given (by ten fingers breadth), but Sāyaṇa and Mahīdhara call daśāṅgulam an indication that he extends beyond the whole universe on all sides; other readings exist, so a human should decide. (suggested: Keep the literal measure and add a short aside on w9. (Card a3 on w9 already says this.))
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
