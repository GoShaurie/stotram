# v1: stotram-refine run, 2026-12-11

**Outcome:** `ai_verified`. Penalty 0 → 0. 12/14 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/gayatri-mantra.json --verse v1 --sources gretil-manusmrti,gretil-rv-aufrecht,shlokam-gayatri-mantra,wikipedia-gayatri-mantra,wikisource-bg-10-35,wikisource-bu-5-14,wikisource-chu-3-12,wikisource-gopatha-1-1-32-36,wikisource-mahanarayana-up-33-35,wikisource-pingala-3,wikisource-rv-3-62-sayana,wikisource-sb-11-5-4,wikisource-sb-2-1-4,wikisource-ta-2-11,wikisource-tu-1-5,wikisource-vs-3-35-uvata-mahidhara,wikisource-vs-36-3-uvata-mahidhara --confirm "<your name>"`
- T2.4 `p10`: irregular form 'dhīmahi'; generator gives ['dhyāyema']. Note: Vedic form of √dhyai: optative with the root shortened to dhī (छान्दसं संप्रसारणम्) and middle endings by Vedic licence (व्यत्ययेनात्मनेपदम्), as Sāyaṇa and Uvaṭa explain; regular grammar gives dhyāyema.
- T2.4 `p14`: irregular form 'pracodayāt'; generator gives ['pracodayāte', 'pracodayāti']. Note: Vedic subjunctive (leṭ) of pra + √cud with the causative stem codaya-: the ending -t with the inserted long ā (लेट्याडागमः), as Sāyaṇa explains (चोदयतेर्लेट्याडागमः); classical grammar has no leṭ, so the generator cannot build it.
- T3.1 `lines[line 1]`: line 1: 6 syllables, gāyatrī (Vedic) has 8 (GGGLGG); recorded as irregular: Not a pāda of the gāyatrī: Oṃ and the three vyāhṛtis (bhūr bhuvaḥ svaḥ) are formulas recited before the verse, not verse (Uvaṭa and Mahīdhara on VS 36.3 call them yajūṃṣi).
- T3.1 `lines[line 2]`: line 2: 7 syllables, gāyatrī (Vedic) has 8 (GLLGLGG); recorded as irregular: Vedic: pāda a has 7 written syllables (tat savitur vareṇyaṃ); it reaches 8 when vareṇyam is sounded vareṇiyam (Piṅgala, Chandaḥsūtra 3.2). Every witness has this reading.
