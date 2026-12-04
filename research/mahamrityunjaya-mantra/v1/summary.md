# v1: stotram-refine run, 2026-12-04

**Outcome:** `ai_verified`. Penalty 0 → 0. 7/9 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/mahamrityunjaya-mantra.json --verse v1 --sources greenmesg-tryambakam,gretil-rv-aufrecht,shiva-purana-2-2-38,shlokam-tryambakam,wikisource-rv-7-59-sayana,wikisource-sb-2-6-2,wikisource-tb-1-6-10,wikisource-ts-1-8-6-sayana,wikisource-vs-3-60-uvata-mahidhara,wisdomlib-rv-7-59-12 --confirm "<your name>"`
- T2.8 `p1`: bahuvrīhi c1 has role 'karma'; it should qualify something unless it stands alone as a name: confirm
- T3.1 `lines[0]`: line 1 has 15 syllables, not divisible into 2 pādas; recorded as irregular: Vedic: pāda a has 7 written syllables (त्र्यम्बकं); it reaches 8 when sounded tri-ambakam, as the padapāṭha splits it. Every witness has this reading.
- T3.1 `lines[1]`: line 2 has 17 syllables, not divisible into 2 pādas; recorded as irregular: Vedic: pāda c has 9 written syllables (उर्वारुकमिव); it is 8 when iva is sounded as one syllable, normal in Vedic verse. Every witness has this reading.
- T4.5 `verse.annotations.a2.body`: States the 'fragrance of goodness / good name spread' reading as the meaning and the plain 'heavenly scent' second; evidence gives both as options (Sāyaṇa TS: शोभनः शरीरगन्धः पुण्यगन्धो वा; Mahīdhara: दिव्यगन्धोपेतं; MW: fragrant). (suggested: Put the plain sense first and mark the goodness reading as tradition's ('Tradition also hears…'), same in HI.)
- T4.9 `verse.annotations.a3.body`: Closing sentences 'Not a tearing away from life, but a letting go that comes in its own time' are not in the excerpts and can be read as a 'peaceful death' reading that conflicts with sources (release from death by Tryambaka's grace: त्र्यम्बकप्रसादेन; रुद्रप्रसादान्मृत्योर्मुक्षीय). (suggested: End with: 'So may I be freed from death by the god's grace, as easily as ripe fruit leaves its stalk.' Same in HI.)
