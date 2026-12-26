# Text report: mahishasura-mardini-stotram (full text, 21 verses)

Retrieved 2026-12-25. The hymn is the "अयि गिरिनन्दिनि" stotra with the refrain जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते. The established text is in `fulltext/text.txt`: 21 verses, four lines each, the fourth line being the refrain. Each verse folder `vN/` holds its `text.txt` (four lines, " ।" after line 2, "॥ N ॥" after line 4, the same layout as shiva-tandava-stotram), its own `text-report.md` (that verse's slice of this report, plus every witness's lines printed side by side) and per-verse excerpts in `vN/sources/`. Whole-text excerpts are in `fulltext/sources/`. No dictionary entries were saved; `checks dict` handles those. Nothing was written under `data/`.

## Text witnesses

| # | source id | kind | what it is | weight |
|---|-----------|------|------------|--------|
| A | `sanskritdocuments-bhagavati-padya-pushpanjali` | text | sanskritdocuments.org `mahisha.itx` (Hudli, Ramkumar; proofread Hattangadi, R. A. Shankar; updated 2002 and 2025-07-04). It gives the whole 30-verse **Bhagavatīpadyapuṣpāñjali** of Rāmakṛṣṇa Kavi; the hymn is its nos. 7–27, with an inner numbering 1–21. It records many variant readings in round brackets. Live site returned 403; read from the Wayback capture of 2026-01-13. | 1 vote |
| M | `sanskritdocuments-mahishasuramardini-meaning` | translation | Same site, `mahisha_mean.itx`: the same 21 verses with Preeti Bhandare's English rendering and the Durgāsaptaśatī verses she refers to. Wayback capture of 2025-12-31. | with A |
| B | `kashikananda-mahishasuramardini-vyakhya` | commentary (print) | महिषासुरमर्दिनी-स्तोत्रं व्याख्यान-सहितम्, Bhāratī-Saṃskṛta-Vidyā-Niketanam, Bombay 1991: text of 21 verses, a Sanskrit commentary and Hindi rendering by Svāmī Kāśikānanda Giri, English rendering by Usha Bhise. Read from Ambuda's proofread transcription; the seven text pages were checked by eye against the page images and the transcription is faithful. **The only printed witness and the only commentary.** It often has the better reading against the web copies, and its commentary records variants (पाठ). Its order differs in vv. 6–8. Printed pp. 38–39 are missing from the scan, so the commentary on v18 and the first part of that on v19 are lost (the verses themselves survive in the text section). | 1 vote |
| D | `stotranidhi-mahishasuramardini` | text | stotranidhi.com Devanagari page, the text of their printed *Prabhāta Stotranidhi*. A few variants in square brackets. Typos: अनुभितासि, उररि, मिलद्भकुलालि. | 1 vote |
| G | `stotrasamhita-mahishasuramardini` | text | StotraSamhita (.tex of 2014), read from the site's GitHub source. **20 verses** (no सुरललना verse). It shares D's distinctive errors (भणभणभिञ्जिमि, भिल्लिकभिल्लिक, मिलद्भकुलालि, निर्भर, उररि), so it is **the same family as D**. Colophon ascribes the hymn to Śaṅkara. | with D |
| W | `sa-wikisource-mahishasuramardini` | text | Sanskrit Wikisource, revision of 2026-12-01. 21 verses plus an unnumbered phalaśruti. User-edited, with typos; **v11 is damaged in this revision** (an earlier revision is quoted in the v11 file). It shares some D/G readings (भिल्लिकभिल्लिक, निर्भर, स शिवे, सिञ्चिनुते). | 1 vote (weak) |
| E | `greenmesg-mahishasura-mardini` | translation | greenmesg.org: text, hyphenated transliteration, line-by-line English. Errors: धुन्दुभि, दिङ्मकरे, शितकृत. | 1 vote |
| K | `drikpanchang-mahishasura-mardini` | text | drikpanchang.com. E's text letter for letter, plus its own typos (हिमलय, शुण्द, दुत, वधु, शुल, भुषण, मयुख). Saved in `fulltext/sources/` only. | with E |
| S | `shlokam-mahishasuramardini` | translation | shlokam.org: text, IAST, translation, **word meanings for every verse**. Its text is mixed (with A in v1, with E in vv. 6, 10, 12, 16, with D in vv. 18–19), so it is not independent. Kept for the word meanings. | weak vote |
| H | `hindupedia-ramachander-mahishasura-mardini` | translation | Hindupedia, P. R. Ramachander's English with a loose Roman transliteration. **20 verses** (no सुरललना verse). | no vote |
| – | `gretil-markandeya-purana-dm` | text | GRETIL Mārkaṇḍeyapurāṇa; the Devīmāhātmya passages behind the hymn's stories. | background |
| – | `wikipedia-mahishasura-mardini-stotra`, `samskrita-list-date-and-composer` | commentary | Kept only as records of what is said about authorship. In `fulltext/sources/` only. | – |

Independent votes: **A(+M), B, D(+G), W, E(+K)** = 5, with S as a weak sixth. Where the report says "sigla" it counts A, B, D, G, W, E, K, S separately; where it says "families" it counts the groups just named.

Not fetched / gaps:
- **vignanam.org** returned HTTP 403 on every attempt (direct, via the fetch tool, and no Wayback capture was found). Not used.
- **Gita Press, *Devīstotraratnākara***: a list post (saved) says it prints this hymn under the title संकटास्तुति without an author. I did not see the pages. It would be a second printed witness and is worth checking by anyone who has the book.
- **Śivarahasya, part 1, adhyāya 53, vv. 9–21**: sanskritdocuments and Wikipedia both say part of the hymn stands there. I could not fetch the text, so this is **unverified**.
- The Ambuda scan of B lacks printed pp. 38–39 (see above).
- stotrasamhita.net itself did not load; its GitHub source was used.

## Recension, verse count, order

- **21 verses** in A (inner numbering), B, D, W, E, K, S. **20 verses** in G and H, which leave out no. 9 (सुरललना…); A prints that verse in a different form (see v9). The 21-verse form is the majority and the one usually recited; it is adopted.
- **Order.** A, D, G, W, E, K, S, H agree. B alone has धूम्रविलोचन (our 7) as its 6, धनुरनुसङ्ग (our 8) as its 7, and शरणागत (our 6) as its 8. The majority order is adopted.
- **The hymn inside a larger work.** In A the 21 verses are nos. 7–27 of the *Bhagavatīpadyapuṣpāñjali*: six opening verses in other meters (nos. 1–6), the word छन्दः, the 21 verses, then a phalaśruti (no. 28, स्तुतिमितस्तिमितः सुसमाधिना… पठेत्, in drutavilambita), the author's signature verse (no. 29) and a closing verse (no. 30). B's commentator also calls the hymn "तत्पुष्पाञ्जलिम्" in his opening verse. W prints the phalaśruti (as स्तुतिमिमां स्तिमितः…) as an unnumbered tail. **None of this frame is part of the recited hymn** and it is left out of the text; A's full text is saved in `fulltext/sources/`.
- **Refrain.** Line d of every verse: जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ("Victory, victory to you, slayer of the demon Mahiṣa, you of the lovely braided hair, daughter of the mountain"). It is identical in all witnesses.
- **Phalaśruti-like verses.** There is no separate phalaśruti inside the 21. Verses **18–21** differ from 1–17: they are plain sentences, not chains of vocative epithets. v18 (पदकमलं करुणानिलये…) says that one who worships her feet becomes an abode of Lakṣmī; v19 (कनकलसत्कल…) that one who bathes her image enjoys Indra's pleasures; v20 (तव विमलेन्दुकुलं…) that one who contemplates her face is not turned away by heaven's women, and that her grace does everything; v21 (अयि मयि दीनदयालुतया…) is the closing personal prayer. B's commentary says so itself: "स्तुतिपूजादि फलं प्रदर्शयन् स्तौति त्रिभिः" before v18 and "प्रार्थनामाह" before v21. All four keep the refrain and the meter and are counted as verses of the hymn.

## Verse inventory and numbering

| our # | opening | A (inner / Puṣpāñjali) | B | D | G | W | E, K | S | H |
|---|---|---|---|---|---|---|---|---|---|
| 1 | अयि गिरिनन्दिनि नन्दितमेदिनि… | 1 / 7 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | सुरवरवर्षिणि दुर्धरधर्षिणि द… | 2 / 8 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| 3 | अयि जगदम्ब मदम्ब कदम्बवनप्रि… | 3 / 9 | 3 | 3 | 3 | 3 | 3 | 3 | 3 |
| 4 | अयि शतखण्डविखण्डितरुण्डवितुण… | 4 / 10 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| 5 | अयि रणदुर्मदशत्रुवधोदितदुर्ध… | 5 / 11 | 5 | 5 | 5 | 5 | 5 | 5 | 5 |
| 6 | अयि शरणागतवैरिवधूवरवीरवराभयद… | 6 / 12 | 8 | 6 | 6 | 6 | 6 | 6 | 6 |
| 7 | अयि निजहुङ्कृतिमात्रनिराकृतध… | 7 / 13 | 6 | 7 | 7 | 7 | 7 | 7 | 7 |
| 8 | धनुरनुषङ्गरणक्षणसङ्गपरिस्फुर… | 8 / 14 | 7 | 8 | 8 | 8 | 8 | 8 | 8 |
| 9 | सुरललनाततथेयितथेयिकृताभिनयोद… | 9 / 15 | 9 | 9 | — | 9 | 9 | 9 | — |
| 10 | जय जय जप्यजये जयशब्दपरस्तुति… | 10 / 16 | 10 | 10 | 9 | 10 | 10 | 10 | 9 |
| 11 | अयि सुमनःसुमनःसुमनःसुमनःसुमन… | 11 / 17 | 11 | 11 | 10 | 11 | 11 | 11 | 10 |
| 12 | सहितमहाहवमल्लमतल्लिकमल्लितरल… | 12 / 18 | 12 | 12 | 11 | 12 | 12 | 12 | 11 |
| 13 | अविरलगण्डगलन्मदमेदुरमत्तमतङ्… | 13 / 19 | 13 | 13 | 12 | 13 | 13 | 13 | 12 |
| 14 | कमलदलामलकोमलकान्तिकलाकलितामल… | 14 / 20 | 14 | 14 | 13 | 14 | 14 | 14 | 13 |
| 15 | करमुरलीरववीजितकूजितलज्जितकोक… | 15 / 21 | 15 | 15 | 14 | 15 | 15 | 15 | 14 |
| 16 | कटितटपीतदुकूलविचित्रमयूखतिरस… | 16 / 22 | 16 | 16 | 15 | 16 | 16 | 16 | 15 |
| 17 | विजितसहस्रकरैकसहस्रकरैकसहस्र… | 17 / 23 | 17 | 17 | 16 | 17 | 17 | 17 | 16 |
| 18 | पदकमलं करुणानिलये वरिवस्यति … | 18 / 24 | 18 | 18 | 17 | 18 | 18 | 18 | 17 |
| 19 | कनकलसत्कलसिन्धुजलैरनुषिञ्चति… | 19 / 25 | 19 | 19 | 18 | 19 | 19 | 19 | 18 |
| 20 | तव विमलेन्दुकुलं वदनेन्दुमलं… | 20 / 26 | 20 | 20 | 19 | 20 | 20 | 20 | 19 |
| 21 | अयि मयि दीनदयालुतया कृपयैव त… | 21 / 27 | 21 | 21 | 20 | 21 | 21 | 21 | 20 |

## Meter

- **Shape.** Every line has the same pattern: 23 syllables, four light, then heavy-light-light six times, then a final heavy.
  `⏑ ⏑ ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | –` (30 mātrās).
  In gaṇas of three this is **na, ja ×6, la, ga** (⏑⏑⏑ | ⏑–⏑ ×6 | ⏑ –). Heard as rhythm, it is two light syllables followed by seven anapaests (⏑⏑ | ⏑⏑– ×7), which is why the hymn gallops.
- **Scanned example (1a).**
  अ-यि-गि-रि | नन्-दि-नि | नन्-दि-त | मे-दि-नि | विश्-व-वि | नो-दि-नि | नन्-द-नु | ते
  ⏑ ⏑ ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | – ⏑ ⏑ | –
  The refrain scans the same way: ज-य-ज-य | हे-म-हि | षा-सु-र | मर्-दि-नि | रम्-य-क | पर्-दि-नि | शै-ल-सु | ते.
- **Check.** All 84 lines of the chosen text were scanned by script. 81 fit the pattern exactly. The three exceptions: **2c** and **14c** have 24 syllables, because दितिसुत and कुवलय put four light syllables where the pattern has heavy-light-light (the 30 mātrās are kept, so the beat is unbroken; every witness reads so). **21a** in the popular reading कृपयैव त्वया does not fit (31 mātrās, heavy syllable in the wrong place); B reads करुणापरया, which fits, and says the other reading breaks the meter.
- **Name.** Not settled by the sources. G's metadata calls it **Śravaṇābharaṇa** (श्रवणाभरणम्); A only heads the section "छन्दः"; B does not name it. It is not in the Vidyut meter table and not in `data/meters.json` (a new entry will be needed, and long-meter verses need `pada_count` set by hand). I did not find the name in a prosody treatise, so on the site it is safer to describe the rhythm than to lean on the name.
- The inner rhyme is part of the design: most lines fall into three rhyming limbs plus a closing word (गिरिनन्दिनि / नन्दितमेदिनि / विश्वविनोदिनि + नन्दनुते), and lines a–c of a verse usually end alike (…नुते / …नुते / …कृते).

## Attribution

- **Rāmakṛṣṇa Kavi.** A gives the hymn as the core of the *Bhagavatīpadyapuṣpāñjali* and its no. 29 names the poet: …रामकृष्णः कवीनाम् । अकृत… स्तवनम्… प्रीतये विश्वमातुः ("Rāmakṛṣṇa… made this hymn… to please the Mother of the world"). The site's file header gives "Author: raamakRiShNa kavii", and its note says: "The stotra is incorrectly attributed to Shankaracharya as is evident from its absense from his complete works". H is headed "By Ramakrishna Kavi" but adds that nothing is known of the author and that the identification with Tenāli Rāma is a supposition without references. Nothing in the sources dates this Rāmakṛṣṇa.
- **Ādi Śaṅkarācārya.** The popular attribution: G's colophon (श्रीमच्छङ्करभगवतः कृतौ), Wikipedia's infobox, E's subtitle ("attributed to Sri Ramakrishna Kavi as well as Sri Adi Shankaracharya"). No witness gives evidence for it.
- **Anonymous.** B's commentator says only "कश्चित् कविः" (some poet). D, K, W give no author. The Gita Press book is reported to give none.
- **How firm.** The only internal evidence is the signature verse of the Puṣpāñjali, and it stands outside the 21 recited verses; whether the 21 verses were composed for that work or taken into it cannot be decided from these sources. The Śaṅkara attribution is devotional tradition without textual support. Safe wording for the site: "traditionally attributed to Ādi Śaṅkarācārya; the fuller text in which it is transmitted, the Bhagavatī-padya-puṣpāñjali, names a poet Rāmakṛṣṇa as its author."

## Story background (Devīmāhātmya), with locators

The hymn draws its stories from the Devīmāhātmya (Mārkaṇḍeyapurāṇa adhy. 81–93 in GRETIL's numbering; Devīmāhātmya chapter N = adhyāya 80+N; the 700-verse recitation books number the verses differently). The passages are saved in `fulltext/sources/gretil-markandeya-purana-dm.md`, and the relevant ones again in each verse folder.

| story | where in the hymn | GRETIL locator | DM chapter |
|---|---|---|---|
| Madhu and Kaiṭabha | v3 मधुकैटभगञ्जिनि | markp_81.49-52, 81.75-77 | 1 |
| Mahiṣa defeats the gods; the goddess is formed from their radiance; Himavat gives the lion | refrain, v1, v4 | markp_82.1-3, 82.8-13, 82.29 | 2 |
| Durdhara and Durmukha killed | v2 दुर्धरधर्षिणि दुर्मुखमर्षिणि | markp_83.19 | 3 |
| Mahiṣa as elephant (trunk cut), her drink and laugh, his death | v2–v4, v6, refrain | markp_83.30-41 | 3 |
| Gods praise, gandharvas sing, apsarases dance | v9, v10 | markp_83.42-44; 90.26-27 | 3, 10 |
| Śumbha sends Sugrīva as messenger | v5 दानवदूत | markp_85.57 | 5 |
| Dhūmralocana burnt by her "huṃ" | v7 | markp_86.5-9 | 6 |
| Caṇḍa and Muṇḍa | v4 (B's reading चण्ड… मुण्ड) | markp_87.19-26 | 7 |
| Śiva sent as her messenger (Śivadūtī); Raktabīja | v5, v7 | markp_88.22-27; 88.39-44, 88.52-61 | 8 |
| Niśumbha and Śumbha killed | v7 | markp_89.30-35; 90.21-27 | 9, 10 |
| Born in Nanda's house, dwelling on the Vindhya; the Bhrāmarī form | v1, v11 | markp_91.38-39; 91.49-50 | 11 |
| Suratha and Samādhi | v17 | markp_93.9-17 | 13 |

Not from the Devīmāhātmya: the Lakṣmī epithets (सिन्धुसुते v2, पयोनिधिराजसुते v13, कमले v18), Sahasrārjuna and Kārttikeya/Tāraka in v17, the flute and Śabarī women of v15. No primary text was saved for those.

## Sense-changing variants (summary)

Full detail is in the verse-by-verse list below. "Chosen" is the reading in `text.txt`.

| verse | chosen | other reading | who has the other | what changes |
|---|---|---|---|---|
| 1a | नन्दनुते | नन्दिनुते | D, G, E, K | praised by Nanda / by Nandin |
| 4b | शुण्ड | शौण्ड | B, A's note | 'trunk' (hard to construe) / 'famed for' (better sense) |
| 4c | निपातितखण्डविपातितमुण्ड | निपातितचण्डनिपाटितमुण्ड | B, notes in A and D | 'pieces' / the demon Caṇḍa |
| 6c | मुखरीकृततिग्मकरे | मुखरीकृतदिङ्निकरे (दिङ्मकरे E, K, S) | B, A's note | the sun / all the quarters made to resound |
| 9 | popular form of the whole verse | A's form (different b line, different drum syllables); verse absent in G, H | A | see v9 |
| 14c | कुवलयमण्डल | कुन्तलमण्डल | A's note only | water-lilies / hair (and the meter) |
| 15b | मिलितपुलिन्द | मिलितमिलिन्द | A, B | tribesmen / bees |
| 16c | निर्भरकुञ्जर | निर्जरकुञ्जर | A, B | 'full' / the elephant of the gods |
| 19a | **अनुषिञ्चति ते** (B, E, K) | अनुसिञ्चिनुते | A, D, G, W, S | a real verb / a non-word. **The one place where the minority reading was chosen.** |
| 20a | विमलेन्दुकुलं | विमलेऽन्दुकलं | B | family of spotless moons / 'O spotless one… that binds' |
| 21a | कृपयैव त्वया | करुणापरया | B | small change of sense; the chosen reading breaks the meter |
| 21c | अपाकुरुते | अपाकुरु मे | B, A's note | 'removes' / 'remove my…' (imperative; better grammar) |

Minor sense differences (chosen first): 2b घोषरते / घोररते (D); 5b महाशिव / महाशय (B); 7c पिशाचरते / पिशाचपते (B); 9a अभिनयोदर / अभिनयोत्तर (A); 10c नाटितनाट्यसुगानरते / नाटकनाटितनाट्यरते (B); 12a सहित / महित (B); 14a भाललते / भालतले (B); 15a मञ्जुमते / मञ्जुरुते (B); 15c निजगुण / निजगण (E, K), केलितले / केलितते (B); 16c मौलिपदोर्जित / मौलिमदोर्जित (B, E, K, S); 18a स शिवे / सुशिवे (A, E, K) / नु शिवे (B); 21b रते / रमे (B).

**Verses where the witnesses disagree badly:** v9 (absent in two witnesses, a different form in A, and every recitation spells the drum syllables its own way); v4, v15, v16, v19, v21 (the printed edition B, often with A, reads differently from the web copies in ways that change the sense); v11 (same letters everywhere, but the yamaka can be cut into words in several ways, and W is damaged).

## Variants, verse by verse

### v1

- a: **नन्दनुते** (A, B, W, S; H 'nandanuthe') vs **नन्दिनुते** (D, G, E, K; A records it in brackets). **[sense]** नन्दनुते = 'praised by Nanda' (B's commentary: born in Nanda's house, praised by Nanda; H: 'daughter of Nanda', S: 'praised by Nanda'); नन्दिनुते = 'praised by Nandin' (E: 'Praised by Nandi'). Both scan. Sigla split 4:4; chosen **नन्दनुते** because it is the main text of both A and the printed edition B, and D/G are one family.
- b: शिरोऽधिनिवासिनि (B, E, K, with avagraha) vs शिरोधिनिवासिनि (A, D, G, W, S, no avagraha). Same letters. The word is शिरस् + अधिनिवासिनि ('dwelling on the summit'; B glosses शिरसि शिखरेऽधिनिवस्तुं शीलं यस्याः), so the avagraha spelling is used. S's gloss takes 'śirodhi' as a word for 'summit'; that is a mis-division (शिरोधि means 'neck', cf. v6).
- c: no variants. B's commentary records a reading **भूतकृते** for भूरिकृते ('क्वचित्पाठः'); no witness prints it.
- Refrain (d): identical in all witnesses. W writes रम्य कपर्दिनि with a space; G/E hyphenate. Written here as three vocatives: महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते.

### v2

- b: **किल्बिषमोषिणि** (A, G, W, E, K, S; H) vs **कल्मषमोषिणि** (B, D; D notes [किल्बिष-]). Synonyms ('sin/stain'); same scansion. Chosen किल्बिष°. Not sense-changing.
- b: **घोषरते** (all except D) vs **घोररते** (D main text, which notes [घोष-]). **[sense, minor]** 'delighting in the (battle-)cry / sound' vs 'delighting in the terrible'. Chosen घोषरते (7 to 1).
- a: W has दुर्मुखमर्षिणी (long ī), a slip; the vocative is °मर्षिणि.
- E and K print no danda after line b (omission).
- Meter: line c has 24 syllables. दितिसुत (four light syllables) stands where the pattern has heavy-light-light; the line still has 30 mātrās. All witnesses read it so.

### v3

- No variants in the letters. K has हिमलय for हिमालय (typo).
- Word division differs only in spacing/hyphens: कदम्बवनप्रियवासिनि (A, B, D, W) vs कदम्ब वनप्रियवासिनि (K) vs 'Kadamba-Vana-Priya-Vaasini' (E). G hyphenates जगदम्ब-मदम्ब-कदम्ब-वनप्रिय-वासिनि; the first two are separate vocatives (जगदम्ब, मदम्ब), not part of the compound.
- Interpretation note (not a variant): B's commentary takes कैटभभञ्जिनि in c as a locative of कैटभभञ्जिन् (Viṣṇu) going with रासरते ('delighting in the rāsa of the slayer of Kaiṭabha'); E, S, M take it as a vocative of the goddess.

### v4

- b: **°पराक्रमशुण्ड मृगाधिपते** (A, D, G, W, E, K, S) vs **°पराक्रमशौण्डमृगाधिपते** (B; A records 'क्रमशौण्ड' in brackets). **[sense]** शौण्ड = 'skilled, famed' ('whose lion is famed for fierce valour in tearing the temples of enemy elephants', B: चण्डपराक्रमेण शौण्डो विख्यातः); शुण्ड = 'elephant's trunk', which is hard to construe here and looks like an echo of शुण्ड in line a. Both scan. Chosen **शुण्ड** by count (7 sigla to 1); the better sense is with शौण्ड, so translators should gloss it that way or the owner may prefer to adopt शौण्ड.
- c: **निपातितखण्डविपातितमुण्ड°** (A, D, G, W, E, K, S; H) vs **निपातितचण्डनिपाटितमुण्ड°** (B). A notes 'निपातितचण्ड', D notes [चण्ड]. **[sense]** खण्ड = 'pieces' vs चण्ड = the demon Caṇḍa (paired with Muṇḍa); विपातित 'struck down' vs निपाटित 'split open'. Chosen खण्ड / विपातित (majority).
- a: no variants (K typo शुण्द). B's commentary takes रुण्ड as a kind of horse-mule (citing the Yādava lexicon) and शुण्ड as the elephants' trunks.
- Word division: A, D, G write शुण्ड मृगाधिपते / शुण्ड-मृगाधिपते; here the half-line is written as one compound (as in W and B).

### v5

- a: **वधोदित** (all) vs वधोद्यत (W only). 'arisen for the killing' vs 'ready for the killing'; minor. Chosen वधोदित.
- b: **महाशिवदूतकृत°** (A, D, G, W, E, K, S) vs **महाशयदूतकृत°** (B). **[sense, minor]** 'who made great Śiva her messenger' vs 'who made the noble-minded lord of the Pramathas her messenger'. Same story (Śivadūtī, Devīmāhātmya 8). Chosen महाशिव.
- c: no variants (K typo दुत).
- Word division: the vocatives are शक्तिभृते (a), प्रमथाधिपते (b: 'you who made the lord of the Pramathas, Śiva, a messenger'), कृतान्तमते (c). D spaces these as loose words; they are single compounds.

### v6

- Order: this verse is no. 8 in B (B's order is धूम्र 6, धनुर् 7, शरणागत 8); no. 6 in every other witness.
- a: **°अभयदायकरे** (A, D, G, E, K, S) vs °अभयदायिकरे (B; A notes it) vs °अभयदानकरे (W). All mean 'whose hand gives the boon of fearlessness'. Chosen दायकरे. K typo वधु.
- c: **दुन्दुभिनाद** (A, B, D, G, W) vs धुन्दुभिनाद (E, K, S), a misspelling of दुन्दुभि.
- c: **°मुखरीकृततिग्मकरे** (A, D, G, W; H) vs **°मुखरीकृतदिङ्निकरे** (B; A notes 'मुहुर्मुखरीकृतदिङ्निकरे') vs °दिङ्मकरे (E, K, S). **[sense]** तिग्मकर is ordinarily 'the hot-rayed one', the sun ('who made the very sun resound with the dumi-dumi of the gods' drums'; M renders 'one who is fiery'; B, explaining this variant, takes कर as 'hands': hands beating a sharp rhythm); दिङ्निकर = 'the multitude of the quarters' ('who made all the directions resound'). दिङ्मकर is not a word and is best taken as a corruption of दिङ्निकर (E translates it as 'the directions'). B's commentary knows तिग्मकरे as a variant. Chosen **तिग्मकरे** (4 to 1 to E-family).
- c: A also notes धिमिधिमितामर for दुमिदुमितामर, and मुहुर् for महो.
- b: शिरोधिकृतामलशूलकरे in all. शिरोधि = 'neck' (B hyphenates विरोधि-शिरोधि-कृताऽमल-शूल-करे).

### v7

- Order: no. 6 in B; no. 7 elsewhere.
- a: हुङ्कृति (all); A spells हुँकृति, B हुंकृति. Spelling only.
- c: **°भूतपिशाचरते** (A, D, G, W, E, K, S) vs **°भूतपिशाचपते** (B). **[sense, minor]** 'delighting in the ghosts and piśācas (sated in the battle)' vs 'mistress of the ghosts and piśācas'. Chosen °रते.
- b: बीजलते in all; A notes '(बीजत ते)', which is obscure.
- Word division in c: शिव शिव is an exclamation (D spaces it; A 'शिवशिव शुम्भ…'; B hyphenates शिव-शिव-शुम्भनिशुम्भ…). Written here शिव शिव followed by the compound.

### v8

- Order: no. 7 in B; no. 8 elsewhere.
- a: **धनुरनुषङ्ग°** (A, E, K, S) vs धनुरनुसङ्ग° (B, D, G, W). अनुषङ्ग is the regular form (the स of सञ्ज् becomes ष after अनु); अनुसङ्ग is the same word in a looser spelling. Chosen अनुषङ्ग. B hyphenates धनुरनुसङ्गरण-क्षण-सङ्ग. Not sense-changing.
- b: **हतावटुके** (A, B, D, G, S) vs हताबटुके (W, E, K). व/ब spelling; E divides 'Hata-Abattuke'. Chosen हतावटुके.
- c: रटद्बटुके in all.
- This verse is hard and the translations differ widely (see sources): B's English takes कटके as 'bangles', शृङ्गहतावटुके as 'who struck at the necks (avaṭu) of soldiers', बटुके as 'striplings'.

### v9

- **This is the verse on which the witnesses disagree most.** G and H omit it altogether (their texts have 20 verses). A prints a different form of it.
- Popular form (B, D, W, E, K, S; chosen): सुरललनाततथेयितथेयिकृताभिनयोदरनृत्यरते / कृतकुकुथःकुकुथोगडदादिकतालकुतूहलगानरते / धुधुकुटधुक्कुटधिन्धिमितध्वनिधीरमृदङ्गनिनादरते.
- A's form: a सुरललनाततथेयितथेयि**तथाभिनयोत्तर**नृत्यरते (bracket: कृताभिन); b **हासविलासहुलासमयि प्रणतार्तजनेऽमितप्रेमभरे**, with the popular b line given after it in brackets; c **धिमिकिटधिक्कटधिकटधिमि**ध्वनिधीरमृदङ्गनिनादरते. A's line b does not fit the meter (it opens with a heavy syllable and has a different rhythm), so it is not adopted.
- a: कृताभिनयोदर° (popular) vs °अभिनयोत्तर° (A; B's commentary also records कृताभिनयोत्तरनृत्यरते as a variant). **[sense, minor]** उदर 'within / in the midst of the acting' vs उत्तर 'surpassing in acting'.
- The syllables ततथेयि तथेयि, कुकुथः कुकुथो गडदा, धुधुकुट धुक्कुट धिन्धिमित are dance and drum syllables (bols) and are spelled differently in almost every recitation; the spelling here is that of B, D, E, K, S, which agree letter for letter. W spells धिंधिमित.

### v10

- Numbering: no. 9 in G and H (they omit the previous verse).
- b: **झणझणझिञ्झिमिझिङ्कृत°** (B, E, K, W) vs झणझणझिञ्झिमिझङ्कृत° (A) vs झणझणझिञ्जिमिझिङ्कृत° (S) vs **भणभणभिञ्जिमिभिङ्कृत°** (D, G; D notes [झ-, झिं-]). These are anklet-sound syllables; the भ forms are a misreading of झ. Chosen झणझणझिञ्झिमिझिङ्कृत.
- b: **शिञ्जित** (B, E, K, S) vs सिञ्जित (A, D, G, W). Same word ('tinkling'); शिञ्जित is the standard spelling. Sigla split 4:4; chosen शिञ्जित.
- c: **नाटितनाट्यसुगानरते** (A, D, G, W, E, K, S) vs **नाटकनाटितनाट्यरते** (B). **[sense, minor]** B drops 'song' (सुगान): 'delighting in the dance staged in the play' vs 'delighting in the acted dance and fine song'. Chosen the majority.
- a: जय जय जप्यजये जयशब्द° in all. Divisions differ: जप्य जये (D), जप्य-जयेजय-शब्द (G, W), जप्यजये (A, B, E). B: 'जय-जय- जप्यजये'. The first जय जय is taken here as the exclamation and जप्यजये as a vocative.

### v11

- Numbering: no. 10 in G and H.
- b: **वक्त्रवृते** (A, D, G, E, K, S) vs **वक्त्रयुते** (B). 'surrounded/covered' vs 'endowed with'; minor.
- W: the current Wikisource revision (2026-12-01) is damaged in this verse (line a is replaced by 'अयि वहंंं [[वहंं]] नीरज नीरज…'). The earlier revision 415552 (2026-03-26) reads with the majority: अयि सुमनः सुमनः सुमनः सुमनः सुमनोहरकांतियुते / श्रितरजनी-रजनीरजनी-रजनीरजनीकर-वक्त्रवृते / सुनयनविभ्रमर-भ्रमरभ्रमर-भ्रमरभ्रमराधिपते.
- **Word division is the real question here** (the lines are yamakas, the same syllables cut in different ways). a: सुमनः ×4 + सुमनोहरकान्तियुते (all). b: A, D, E, S print रजनी-रजनी-रजनी-रजनी-रजनीकर; B divides **श्रितरजनीरज-नीरज-नीरजनी-रजनीकर-वक्त्रयुते** (रजनी-रज, नीरज, नीरजनी, रजनीकर) and M's translation likewise finds रजनीरज, नीरज, नीर, ज, रजनीकर. c: A, D, E print विभ्रमर-भ्रमर-भ्रमर-भ्रमर-भ्रमराधिपते; B divides **सुनयनविभ्रम-रभ्र-मर-भ्रमर-भ्रम-रभ्रमराधिपते**. The letters are the same in every witness; the text is therefore written without breaks.

### v12

- Numbering: no. 11 in G and H.
- a: **सहितमहाहव°** (A, D, G, W, E, K, S; H) vs **महितमहाहव°** (B; A notes 'महितमहा'). **[sense, minor]** सहित 'accompanied by / together with' vs महित 'honoured, celebrated'. Chosen सहित. A also notes तल्लिकवल्लित for तल्लिकमल्लित.
- b: **झिल्लिकभिल्लिक** (A, B, E, K, S) vs भिल्लिकभिल्लिक (D, G, W). The repeated भिल्लिक is a slip (झ read as भ, as in v10). Chosen झिल्लिकभिल्लिक.
- c: **सितकृतफुल्ल°** (A, B, D, G) vs शितकृतफुल्ल° (E, K, S) vs सित्कृत्पुल्ल° (W, corrupt). सित 'white' vs शित 'sharp'; chosen सित. A notes पल्लववल्ललिते for पल्लवसल्ललिते.
- A hard verse; the translations differ widely. B's commentary takes मतल्लिका as a word of praise (मल्लमतल्लिका = the best of wrestlers), रल्लक as the eyelashes/brow, मल्लिक as red-billed swans, भिल्लिक as lodhra trees, and पल्लव as पद् + लव; see the source.

### v13

- Numbering: no. 12 in G and H.
- No variants in the letters (W typos मत्तंगज, त्रिभिवन; K भुषण).
- a: B's commentary records a variant **मत्तमतङ्गजराजगते** ('whose gait is that of a lordly rutting elephant') for °राजपते; no witness prints it.
- c: सुदतीजन (all). G's hyphenation सुद-तीजन is a mis-division.

### v14

- Numbering: no. 13 in G and H.
- a: **भाललते** (A, D, G, W, E, K, S) vs **भालतले** (B; A notes it). **[sense, minor]** 'forehead-creeper (slender forehead)' vs 'surface of the forehead'. Chosen भाललते.
- c: **मिलद्बकुलालिकुले** (A, B, W, E, K, S) vs मिलद्भकुलालिकुले (D, G), a slip. B writes मौलिमिलद्बकुलाऽऽलिकुले (बकुल + आलि).
- c: A notes **कुन्तलमण्डल** for कुवलयमण्डल. **[sense]** कुन्तल = 'hair' vs कुवलय = 'blue water-lily'. No witness has कुन्तल in its text, but it is the metrically regular reading: with कुवलय the line has 24 syllables (four light syllables कु-व-ल-य where the pattern has heavy-light-light; 30 mātrās are kept). Chosen कुवलयमण्डल (all witnesses).

### v15

- Numbering: no. 14 in G and H.
- a: **मञ्जुमते** (A, D, G, W, E, K, S) vs **मञ्जुरुते** (B, whose commentary records मञ्जुमते as a variant). **[sense, minor]** 'of sweet mind' vs 'of sweet voice' (the cuckoo is shamed by her flute, so रुते fits closely). Chosen मञ्जुमते.
- b: **मिलितपुलिन्द°** (D, G, W, E, K, S; H) vs **मिलितमिलिन्द°** (A, B; each records the other as a variant). **[sense]** पुलिन्द = forest tribesmen ('the bowers made lovely by the sweet humming of the gathered Pulindas'; B: Śiva came in Pulinda form) vs मिलिन्द = bees ('…by the sweet humming of swarming bees'). गुञ्जित 'humming' suits bees better, and the two most careful witnesses read मिलिन्द; the count favours पुलिन्द (4 families to 2). Chosen **पुलिन्द** by count.
- c: **निजगुणभूत°** (A, B, D, G, W, S) vs निजगणभूत° (E, K; A notes it). 'who are her own qualities' vs 'who are her own retinue'; minor. Chosen निजगुण.
- c: **केलितले** (A, D, G, W, E, K, S) vs केलितते (B: 'a line/series of sports'). A also gives a whole alternative line: निजगणभूतमहाशबरीगणरङ्गणसम्भृतकेलिरते.

### v16

- Numbering: no. 15 in G and H.
- a: चन्द्ररुचे in all. A and B's commentary record **चण्डरुचे** ('the fierce-rayed one', the sun) as a variant for the first चन्द्ररुचे.
- c: **मौलिपदोर्जित** (A, D, G, W) vs **मौलिमदोर्जित** (B, E, K, S; A notes 'मदोर्जित'; B's commentary gives पद as the other reading). **[sense, minor]** पद: 'surpassing the peak of the golden mountain'; मद: 'mighty with rut', said of the elephant. Sigla split 4:4; chosen पद (A's main text).
- c: **निर्भरकुञ्जर** (D, G, W, E, K, S; H) vs **निर्जरकुञ्जर** (A, B). **[sense]** निर्जर-कुञ्जर = 'the elephant of the gods' (Airāvata), whose frontal globes (कुम्भ) her breasts surpass; निर्भर = 'full, excessive'. निर्जर gives the clearer sense; the count favours निर्भर (4 families to 2). Chosen **निर्भर** by count.
- b: स्फुरदंशुलसन्नखचन्द्ररुचे in all (B divides मणिस्फुरदंशु-लसन्-नखचन्द्र-रुचे).

### v17

- Numbering: no. 16 in G and H.
- No variants in the letters (W typo सुनूसुते).
- Word division (from B's hyphenation and commentary): a विजित-सहस्रकरैक-सहस्रकरैक-सहस्रकरैकनुते; b कृत-सुरतारक-सङ्गर-तारक-सङ्गर-तारकसूनु-सुते; c सुरथ-समाधि-समान-समाधि-समाधि-समाधि-सुजात-रते. These are yamakas: सहस्रकर is the sun (thousand-rayed) or a thousand-armed one; तारक is the demon Tāraka or 'one who saves'; समाधि is the merchant Samādhi of the Devīmāhātmya or 'concentration'. M reads Sahasrārjuna, Kārttikeya (Tāraka's foe), Suratha and Samādhi.

### v18

- Numbering: no. 17 in G and H.
- a: **स शिवे** (D, G, W, S; H 'sa shive') vs **सुशिवे** (A, E, K) vs **नु शिवे** (B). 'he (who worships)… O Śivā' vs 'O most auspicious one' vs 'indeed, O Śivā'. Minor. Chosen स शिवे (3 families).
- c: **परम्पदमित्यनुशीलयतो** (B, D, G, W, E, K, S; A's bracket) vs परम्पदमेवनुशीलयतो (A's main text, unmetrical). Chosen इत्य°.
- This and the next three verses (18–21) are in the same meter, with the refrain, but are plain sentences of prayer and not strings of epithets. B's commentary introduces them so: स्तुतिपूजादि फलं प्रदर्शयन् स्तौति त्रिभिः, तत्र वरिवस्याफलं… ('showing the fruit of praise, worship and the like, he praises with three verses; first the fruit of worship'), i.e. vv. 18–20 state fruits and v. 21 is the prayer (प्रार्थनामाह).
- B's commentary on this verse is missing from the scan (printed pp. 38–39 are absent on Ambuda); only its introductory line and the verse in the text section survive.

### v19

- Numbering: no. 18 in G and H.
- a: **अनुषिञ्चति ते** (B, E, K; A's bracket 'षिञ्चति ते') vs **अनुसिञ्चिनुते** (A, D, G, W, S). **[sense / grammar]** अनुषिञ्चति ते गुणरङ्गभुवम् = '(he who) sprinkles your court of virtues (with waters shining like gold…)', a finite verb that the sentence needs (…स किं न भजति 'does he not enjoy…'). सिञ्चिनुते is not a Sanskrit form; it is a corruption that has spread through the web copies. **This is the one place where the chosen text departs from the raw count (3 sigla against 5)**: chosen **अनुषिञ्चति ते**, the reading of the printed edition with commentary. If the owner prefers the popular letters, the line would read कनकलसत्कलसिन्धुजलैरनुसिञ्चिनुते गुणरङ्गभुवं.
- c: तव चरणं शरणं करवाणि नतामरवाणि निवासि शिवं in all. A gives a variant ending **मृडानि सदा मयि देहि शिवं**, and B's commentary records 'मयि धेहि शिवम्'. B's text section prints करचाणि, a misprint: its own commentary reads करवाणि. B's commentary paraphrases the verb in a as योऽनुसिञ्चति ('he who sprinkles'), and takes नतामरवाणि and निवासि as vocatives.
- Final nasals: °भुवं / शिवं (A, B, D, G) vs °भुवम् / शिवम् (E, K, S, W). Spelling only; anusvāra is used before the consonant that opens the next line.
- Word division in c: नतामरवाणि निवासि (B, D, G) vs नतामरवाणिनिवासि (A).

### v20

- Numbering: no. 19 in G and H.
- a: **विमलेन्दुकुलं** (A, D, G, W, E, K, S) vs **विमलेऽन्दुकलं** (B, printed तव-विमलेऽन्दुकलं). **[sense]** The majority reading is taken as 'the whole family (कुल) of spotless moons'. B's commentary divides हे विमले + अन्दुकलम् ('O spotless one… [your moon-face] that takes on a fetter', अन्दुकं बन्धनं लातीति, i.e. binds the beholder to itself) and takes सकलं as 'with its digits'. Chosen °कुलं (7 to 1). A notes **कलयन्ननुकूलयते** for सकलं ननु कूलयते, and B's commentary gives the same as a पाठान्तर.
- c: किमुत क्रियते in all; A notes **किमु न क्रियते**. भवती कृपया (D, G, W, E, K, S) vs भवतीकृपया (A, B): spacing only.
- B prints no danda after line b.

### v21

- Numbering: no. 20 in G and H.
- a: **कृपयैव त्वया** (A, D, G, W, E, K, S; H) vs **करुणापरया** (B). B's commentary says outright that करुणापरया must be read, 'कृपयैव त्वयेति पाठे छन्दोभङ्गात्' (the other reading breaks the meter), and the scan confirms it: कृ-प-यै-व-त्व-या has the fourth syllable heavy where the pattern needs light-light-heavy twice. **[sense, minor]** 'you must be (kind) to me by grace alone' vs 'you must be intent on compassion for me'. Chosen **कृपयैव त्वया** (the universal recited reading, 7 to 1); the line is metrically irregular.
- b: **रते** (A, D, G, W, E, K, S) vs **रमे** (B; A's bracket). **[sense, minor]** 'O Rati / O delighted one' vs 'O Ramā (Lakṣmī)'. B's commentary knows रते and calls रमे 'easy'. Chosen रते. D has अनुभितासि (typo for अनुमितासि). E divides the words differently ('Tathanu-mita-Asira-Te') and translates 'arrows'; that division is not followed by any other witness.
- c: **अपाकुरुते** (A, D, G, W, E, K, S) vs **अपाकुरु मे** (B; A's bracket). **[sense / grammar]** अपाकुरु मे = 'remove my great distress' (imperative); अपाकुरुते is a present ('removes'), and B's commentary calls the reading 'अपाकुरु ते' doubtful (चिन्त्यः), construing उररीकुरुतात्… अपाकुरुतात्. Chosen **अपाकुरुते** (majority). D, G have उररि (short) for उररी.
- After this verse A (the full Bhagavatīpadyapuṣpāñjali) continues with a phalaśruti in another meter (स्तुतिमितस्तिमितः… पठेत्, A no. 28) and two closing verses; W prints the phalaśruti as an unnumbered tail. It is not part of the 21-verse hymn and is not in B, D, G, E, K, S, H.

## Conventions

- NFC Devanagari. One line of the stanza per line, " ।" after line 2, "॥ N ॥" after the refrain; verses separated by a blank line in `fulltext/text.txt`.
- **Compounds are written solid**, as in A and W: each line of vv. 1–17 is one or a few long vocative compounds. D, E, K, S break the compounds with spaces and B, G with hyphens as reading aids; those breaks differ from witness to witness and are recorded line by line in each verse's `text-report.md`. Spaces are kept only between separate words (अयि, जय जय, हे, भगवति, शिव शिव, separate vocatives such as नन्दनुते, हर्षरते).
- Class nasals are written as conjuncts (शङ्कर, कुटुम्बिनि, गञ्जिनि, खण्ड), following A, B, D, E. Final म् before a consonant-initial word in the same half-verse is anusvāra (पदकमलं करुणानिलये, भुवं / भजति).
- Avagraha is written where a word-initial अ is elided or merged and the reader needs it: शिरोऽधिनिवासिनि (1b), योऽनुदिनं (18a), तथाऽनुमितासि (21b). शिरोधिकृतामलशूलकरे (6b) has no avagraha: the word there is शिरोधि 'neck'.
- Zero-width characters in the sources were removed. Source excerpts keep each source's own spelling.
