# Text report: mahalakshmi-ashtakam (full text, 8 verses + 3 phalaśruti)

Retrieved 2026-12-17. The hymn has eight verses with the refrain महालक्ष्मि नमोऽस्तु ते (v1–v8) and three phalaśruti stanzas (v9–v11). The established text is in `fulltext/text.txt`. Each verse folder `vN/` holds its `text.txt` (one half-verse per line, " ।" after the first half, "॥ N ॥" at the end, the same layout as the other anuṣṭubh texts), its own `text-report.md` (that verse's slice of this report) and per-verse excerpts in `vN/sources/`. Whole-text excerpts are in `fulltext/sources/`. No dictionary entries were saved; `checks dict` handles those.

## Text witnesses

| # | source id | kind | what it is | weight |
|---|-----------|------|------------|--------|
| A | `sanskritdocuments-mahalakshmyashtakam` | translation | sanskritdocuments.org `mahaalakshmyashhTakaM.itx`, encoded by Aikya Param, last updated 1998-11-29, with an English rendering. The live site returned 403, so it was read from the Wayback capture of 2025-12-20. The file holds the text **twice**: a bilingual section (verse + English) and a clean section (verses only). The two copies differ in small ways (see v6, v7, v9, v11), and the clean section is taken as A's reading. After v4 it notes the variant `mantrapUte`. | 1 vote |
| B | `nirnayasagar-brihat-stotra-ratnakar` | text (print) | *Bṛhatstotraratnākara*, Nirṇaya Sāgara Press, no. 75. The main text is the 1932 Pandurang Javji printing (p. 172). It was checked against the 1899 Tukaram Javaji printing (p. 168). Both were transcribed by eye from archive.org page images. They differ only in v1 (नमोऽस्तुते/नमोऽस्तु ते) and v10 (एककालं in 1932, एककाले in 1899). This is the oldest dated witness. | 1 vote |
| K | `khemraj-brihat-stotra-ratnakar` | text (print) | *Bṛhatstotraratnākara*, Khemraj (Veṅkaṭeśvara Press), देवीस्तोत्राणि no. 3. The scan is undated. It was transcribed by eye. Its readings and colophon are the same as B's (1932) in every place that matters, so it is **the same text family as B**. It counts with B. | with B |
| C | `gitapress-devi-stotra-ratnakar` | translation (print) | Gita Press *Devīstotraratnākara*, no. 31, pp. 142–144, with a Hindi translation. Transcribed by eye from the archive.org page images. | 1 vote |
| D | `stotranidhi-mahalakshmi-ashtakam` | text | stotranidhi.com, Devanagari page. It says the text is the one printed in their book *Prabhāta Stotranidhi*. Its own variant note in square brackets: [योगज्ञे] at v5. | 1 vote |
| E | `greenmesg-mahalakshmi-ashtakam` | translation | greenmesg.org, with an English line-by-line meaning. Subtitle: "from Padma Purana". drikpanchang.com reuses this translation ("Translation Courtesy of - Greenmesg.Org"); it was seen but not saved. | 1 vote |
| S | `shlokam-mahalakshmi-ashtakam` | translation | shlokam.org: text, IAST, translation and word meanings. **Its Devanagari is the same as E's character for character**, including E's महालक्ष्मिर् in v11. It counts with E and is kept for its word meanings. Its English for vv. 9–11 follows A's rendering. | with E |
| F | `vignanam-mahalakshmi-ashtakam` | text | vignanam.org Samskritam page. The spaces inside compounds are reading aids. It has typos: जगस्थिते (v8) and महालक्ष्मष्टकं (v9). | 1 vote |
| G | `stotrasamhita-mahalakshmyashtakam` | text | StotraSamhita (typeset from a .tex file on GitHub, added 2014). It is the only witness whose colophon names the Padma Purāṇa. | 1 vote |
| H | `hindupedia-ramachander-mahalakshmi-ashtakam` | translation | Hindupedia, English translation by P. R. Ramachander, with a loose Roman transliteration. It gives vv. 1–9 only (one phalaśruti verse). | no vote (translation only) |

Independent votes: **A, B(+K), C, D, E(+S), F, G = 7.**

Checked but not saved:
- bhaktibharat.com "श्री महालक्ष्मी अष्टक" is a popular devotional page with many spelling errors (नमस्तेस्तू, सूरपुजिते, सिद्धीबुद्धूी, जगन्मार्त…). Its colophon is ॥ इतिंद्रकृत श्रीमहालक्ष्म्यष्टकस्तवः संपूर्णः ॥, the same as B/K. The page says the hymn is "पद्म पुराण मे समायोजित". It gives no translation. It was not used as a vote.
- drikpanchang.com repeats greenmesg's text and translation (see E).
- sa.wikisource.org has no page for this hymn (both titles tried returned 404). vignanam.org/sanskrit/… returned 403; the vignanam.org/samskritam/… page (F) loaded.
- stotranidhi.com/sri-mahalakshmi-ashtakam/ is the Tamil-script page. The Devanagari page (D) was used instead.

## Count, phalaśruti, colophon, attribution, meter

- **Verse count.** All seven votes have **8 verses + 3 phalaśruti = 11 stanzas**. B, K, C, D and E number them 1–11, and A's clean section does too. F and G number only 1–8 and leave the phalaśruti unnumbered. A's bilingual section heads vv. 9–11 "phalashruti". H gives only v9. No witness has more stanzas. After v11, A's bilingual section adds a stray line `mahAlakShmi namo.astu te .` (a refrain tag, not a stanza). Do not count it.
- **Phalaśruti.** v9 (महालक्ष्म्यष्टकं स्तोत्रं…), v10 (एककाले पठेन्नित्यं…), v11 (त्रिकालं यः पठेन्नित्यं…). They are in the same meter and have no refrain.
- **Colophon. It is not a verse; leave it out.** Each witness words it differently:
  - B, K: इतीन्द्रकृतः श्रीमहालक्ष्म्यष्टकस्तवः संपूर्णः (B prints इतींद्र°)
  - C: इति इन्द्रकृतं महालक्ष्म्यष्टकं सम्पूर्णम्
  - A: इतीन्द्रकृतं श्रीमहालक्ष्मीस्तवम् (clean section) / इतीन्द्रकृतं महालक्ष्म्यष्टकं सम्पूर्णम् (bilingual section)
  - F: इति श्री इन्द्रकृतं महालक्ष्म्यष्टकस्तोत्रं सम्पूर्णम्
  - G: इति श्रीमत्पद्मपुराणे श्री-महालक्ष्म्यष्टकं सम्पूर्णम्
  - D: इति श्री महालक्ष्म्यष्टकम्
  - The heading line इन्द्र उवाच (A, B, K, C, D, F, G) is a speaker tag, not part of v1.
- **Attribution.** Every witness that has a heading or colophon makes **Indra** the speaker (इन्द्र उवाच; °इन्द्रकृत°). The **Padma Purāṇa** placement rests only on G's colophon, E's subtitle "from Padma Purana", the page notes of S and bhaktibharat, and A's category tag "vyAsa". **None of the printed editions (B 1899/1932, K, C) names the Padma Purāṇa**, and no adhyāya or verse locus is given anywhere. I could not find the passage in any Padma Purāṇa text, so **the purāṇa locus is unverified**. On the site, treat it as "traditionally said to be from the Padma Purāṇa". Do not cite a chapter. The Kolāsura of v2 is the demon of the Kolhāpur (Karavīra) Mahālakṣmī legend. I did not save a primary text for that legend.
- **Meter.** **Anuṣṭubh** (śloka) throughout. All 44 pādas were scanned with Vidyut. Every pāda has 8 syllables. Every even pāda has the pathyā cadence ⏑–⏑ at syllables 5–7. Every odd pāda has ⏑–– at 5–7 except **3a** सर्वज्ञे सर्ववरदे (– – – – ⏑ ⏑ ⏑ –), which is a *na-vipulā* (⏑⏑⏑ at 5–7). That is a permitted variation and is found in every witness. No witness has a hypermetric line.

## Variants (verse by verse)

Sense-changing variants are marked **[sense]**. Spelling-only differences are listed once in Conventions below and not repeated.

- **v1.** No variants. नमोऽस्तु ते (B-1899, K, C, D, F, G) vs नमोऽस्तुते (B-1932, A, E/S) is word division only.
- **v2.** No variants.
- **v3.** No variants.
- **v4c.** मन्त्रमूर्ते (A, B, K, D, E/S, F, G = 6 votes) vs **मन्त्रपूते** (C, and A's marginal note `mantrapUte`). **[sense]** मन्त्रमूर्ते "O you whose form is mantra / embodiment of mantra" vs मन्त्रपूते "O you purified (sanctified) by mantra". C's Hindi follows its reading ("हे मन्त्रपूत भगवति"). Chosen: **मन्त्रमूर्ते**. Both scan the same way.
- **v5b.** आद्यशक्तिमहेश्वरि (A, C, E/S, G) / आद्यशक्ति महेश्वरि (B, K, D) / आदिशक्ति महेश्वरि (F). The letters are the same except in F. The bare stem आद्यशक्ति cannot stand on its own as a vocative (that would be आद्यशक्ते, which is what C's Hindi says: "आदिशक्ते! हे महेश्वरि!"), so the text is written as a compound. आदि° (F only) means the same as आद्य°. Chosen: **आद्यशक्तिमहेश्वरि**. Not sense-changing.
- **v5c.** योगजे (A, B, K, C, E/S, G; D's main text) vs **योगज्ञे** (F; D's bracketed note). **[sense]** योगजे "O you born of yoga" vs योगज्ञे "O knower of yoga". With योगज्ञे the 2nd syllable (ग before ज्ञ) becomes heavy, but syllable 2 of an odd pāda is free, so the meter does not decide. Chosen: **योगजे** (majority and every print).
- **v6b.** महाशक्तिमहोदरे (A clean, C, E/S) / महाशक्ति महोदरे (A bilingual, B, K, F, G) / **महाशक्ते महोदरे** (D). The same point as v5b applies: the spaced form is the compound written with a space. D normalises it to two vocatives. The sense is nearly the same ("great power" + "great-bellied one / who holds all in her womb"). C's Hindi reads them as two epithets ("महाशक्ति हो, महोदरा हो"). Chosen: **महाशक्तिमहोदरे**. It is minor: the case of महाशक्ति differs, but the meaning does not.
- **v7c.** जगन्मातर्महालक्ष्मि (all, including A's clean section) vs जगन्मातः महालक्ष्मि (F, the same words written without sandhi). A's bilingual section has `jaganmAtA mahAlakShmi` (nominative, a slip). H translates "jagan matha". No vote. Chosen: **जगन्मातर्महालक्ष्मि**.
- **v8a/c.** No real variants. F's जगस्थिते is a typo for जगत्स्थिते.
- **v9a.** महालक्ष्म्यष्टकं स्तोत्रं (A clean, C, D, E/S, G; F as महालक्ष्मष्टकं, a typo) vs महालक्ष्म्यष्टकस्तोत्रं (B, K, A bilingual `mahAlakShmyaShTakastotra.n`). Two words or one compound, with the same meaning and meter. Chosen: **महालक्ष्म्यष्टकं स्तोत्रं** (5 votes vs B/K). पठेद्भक्तिमान्नरः vs पठेद् भक्तिमान् नरः (F, G) is spacing only.
- **v10a.** एककाले (A, C, E/S, F, G, B-1899) vs एककालं (D, K, B-1932). "At one time [daily]" vs "once [daily]" (adverbial). There is no real difference in sense, and एककालं matches the next line's द्विकालं. Chosen: **एककाले** (majority). Note for drafters: महापापविनाशनम् is a neuter action noun ("[it is] the destruction of great sin"). The sentence is elliptical and every translation supplies "brings / gains". The same holds in v11a.
- **v11c.** महालक्ष्मीर्भवेन्नित्यं (A, B, K, C, D, F, G) vs महालक्ष्मिर्भवेन्नित्यं (E/S). E/S's short i is an error: the nominative is महालक्ष्मीः. A's bilingual section has `prasanna` (short a) for प्रसन्ना, which is also a slip. Chosen: **महालक्ष्मीर्भवेन्नित्यं प्रसन्ना**.

**Sense-changing variants overall: two.** v4c मन्त्रमूर्ते/मन्त्रपूते (Gita Press) and v5c योगजे/योगज्ञे (vignanam, stotranidhi's note). Both are minority readings and were not chosen.

## Conventions

- NFC Devanagari, one half-verse (two pādas) per line, " ।" after the first half, "॥ N ॥" at the end.
- Class nasals are written as conjuncts (शङ्ख, भयङ्करि, आद्यन्त, सम्भूते, श्वेताम्बर, नानालङ्कार), following C, D, E and G. B, K and F use anusvāra (शंख, भयंकरि, आद्यंत, संभूते, श्वेतांबर, नानालंकार). This is spelling only.
- The refrain is written महालक्ष्मि नमोऽस्तु ते (separated, following C, D, F and G). B and K print the refrain in full only in v1 and abbreviate it महालक्ष्मि० after that.
- In the sandhi before महालक्ष्मि, जगन्मातर् is joined: जगन्मातर्महालक्ष्मि (v7, v8).
