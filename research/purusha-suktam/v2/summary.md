# v2: stotram-refine run, 2026-12-27

**Outcome:** `ai_verified`. Penalty 0 → 0. 5/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/purusha-suktam.json --verse v2 --sources gretil-avs-19-6,gretil-bhagavata,gretil-rv-aufrecht,gretil-svetasvatara,griffith-rv-10-90,lrc-rv-metrically-restored,wikisource-av-19-6,wikisource-mundaka,wikisource-rv-10-90-sayana,wikisource-ta-3-12-accented,wikisource-ta-3-12,wikisource-vs-31-uvata-mahidhara,wisdomlib-rv-10-90-2 --confirm "<your name>"`
- T2.1 `words.w8.padaccheda`: Vidyut's sandhi rules can't split 'utāmṛtatvasyeśāno' into uta + amṛtatvasya + īśānaḥ; verify by hand
- T2.5 `p3.morph.stem`: stem 'idam' equals the inflected form; check it is the prātipadika
- T3.1 `lines[0]`: line 1 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Pāda b (yad bhūtaṃ yac ca bhavyam) has 7 written syllables in every witness; it scans as 8 when bhavyam is sounded bhaviyam, as Vedic recitation allows.
- T4.3 `words.w9.meaning`: 'Since through food He rises beyond' does not say beyond what; Sāyaṇa, Mahīdhara and Wilson read it as going beyond his own causal state to become the visible world. (suggested: If a human agrees, add the sense in brackets.)
- T4.5 `translations.en.bhavartha`: The bracketed '(His own hidden state)', also in the Hindi, is Sāyaṇa's interpretation placed in the base meaning; attributed only in annotation a3. (suggested: A human should decide whether to keep it; if not, drop the bracket from both bhāvārthas.)
- T4.8 `translations.hi.lines`: 'आगे बढ़ जाते हैं' with no object can read as 'make progress' through food; the English 'He rises beyond' is similarly left hanging, although the Sanskrit is itself elliptical. (suggested: Consider 'इससे भी परे चले जाते हैं' / 'rises still further beyond', or keep both if the ellipsis is deliberate.)
- T1.9 `v2.p13`: 'yat' is analysed differently in v2 and v2; fine if the context differs, but say why
- T1.9 `v4.p1`: 'tripāt' is analysed differently in v3 and v4; fine if the context differs, but say why
