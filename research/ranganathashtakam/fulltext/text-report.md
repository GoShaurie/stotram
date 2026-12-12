# Text report: ranganathashtakam (full text, 8 stanzas + 1 phalaśruti)

Retrieved 2026-12-12. The established text is in `fulltext/text.txt`, one pāda per line and four lines per stanza. Each verse folder `vN/` holds its `text.txt`, its own `text-report.md` (that verse's slice of this report) and per-verse source excerpts. Whole-text excerpts are in `fulltext/sources/`. No dictionary entries were saved.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| S | `sanskritdocuments-ranganathashtakam` | text | sanskritdocuments.org ranganAthAShTakam.itx (published 2018-06-29). Colophon "इति श्रीमच्छङ्कराचार्यविरचितं श्रीरङ्गनाथाष्टकं सम्पूर्णम्". Phalaśruti unnumbered. | 1 |
| — | `vedadhara-ranganathashtakam` | text | vedadhara.com. It prints the text twice, and both copies follow S letter for letter except 8b, where one copy has पुनर्नचाङ्गं and the other पुनर्नचाङ्कं. | with S |
| — | `bhaktibharat-ranganathashtakam` | text | bhaktibharat.com. Identical to S, including the colophon. It labels stanza 9 "॥ फला श्रुति ॥". | with S |
| F | `shlokam-ranganathashtakam` | translation | shlokam.org: Devanagari, IAST, English translation and word meanings. Its text differs from S at 2b, 3c, 7a and 8b, and it numbers the phalaśruti ९. | 1 |
| — | `greenmesg-ranganathashtakam` | translation | greenmesg.org. Its Devanagari is identical to F, and its translation is the base that F's translation edits. | with F |
| — | `templepurohit-ranganathashtakam` | text | templepurohit.com. Identical to F. | with F |
| RR | `vedadhara-srirangaraja-stotram` | text | vedadhara.com, "Sri Rangaraja Stotram". This is a related 11-stanza hymn with the same refrain pattern (श्रीरङ्ग° रमतां मनो मे). It shares stanzas 1, 2, 3, 5, 6 and 7 and has a different phalaśruti. It is used for parallel lines only and gets no vote. | no vote |

**Independence is weak.** All six aṣṭakam pages fall into two families (S and F), so there are only **two independent votes**. Where S and F disagree (four places, see below), the choice rests on grammar, rhyme, and RR as a tie-breaker, not on a majority. The **main gap is a printed edition**: a Gita Press or Vani Vilas *Stotraratnāvalī*/*Bṛhatstotraratnākara*, or a Śrīraṅgam temple publication. None was quickly reachable. The archive.org metadata search for रङ्गनाथाष्टकम् returned nothing, and its full-text API call failed.

Checked but not used:
- sa.wikisource (both titles, श्रीरङ्गनाथाष्टकम् and रङ्गनाथाष्टकम्): 404. stotranidhi.com: 404. vignanam.org: 403. These were not retried, so no readings are claimed for them.
- sanskritdocuments `ranganAthAShTakam2` is a different modern composition (by Pushpa Srivatsan, copyrighted), and `ranganAthastotram` is Parāśara Bhaṭṭa's hymn. Neither is a witness.
- mantra.tips: the page loaded but no verse text was found in it. It only has a description.
- studymind123.blogspot (a blog): not fetched.
- Note for the owner: sanskritdocuments.org's page footer forbids "automated scraping … or ingestion … for external websites, applications, or AI models … without prior written permission". One page was read here as a collation witness, as was done for madhurashtakam. The hymn itself is public domain, and the site's text is not copied anywhere as a whole beyond the evidence excerpt.

## Count, phalaśruti, meter, context, attribution

- **Count.** Every witness has **9 stanzas** in the same order: **8 aṣṭaka stanzas (1–8) plus 1 phalaśruti (9)**, "रङ्गनाथाष्टकं पुण्यं प्रातरुत्थाय यः पठेत्…". It promises fulfilment of desires and *sāyujya* (union) with Raṅganātha for whoever recites it on rising. S prints it unnumbered after ८, F numbers it ९, and bhaktibharat heads it "फला श्रुति". There is no opening dhyāna verse.
- **Refrain.** Stanzas 1–7 end "श्रीरङ्ग-X रमतां मनो मे", with X = रूपे, लीले, वासे, वन्द्ये, राजे, भद्रे, शायी. Stanza 8 has **no refrain** in any witness. It is a rhyme play on -अङ्गम् about Śrīraṅgam (no rebirth for one who gives up the body there) and on Viṣṇu's discus, the Gaṅgā, Garuḍa and the serpent bed.
- **Meter.** Stanzas 1–8 are **upajāti**: mixed indravajrā and upendravajrā pādas of 11 syllables. All 32 pādas scan regular. Per pāda:
  - v1: I I U I
  - v2: I I I I
  - v3: I I U I
  - v4: I U I I
  - v5: I I I I
  - v6: U I U I
  - v7: U I I I
  - v8: U U I I

  Here I = indravajrā and U = upendravajrā. Stanzas 2 and 5 are pure indravajrā. The phalaśruti (9) is **anuṣṭubh** (śloka) and is regular.
- **Attribution.** S and bhaktibharat close with "श्रीमच्छङ्कराचार्यविरचितं". greenmesg says "Composed by Sri Adi Shankaracharya". shlokam says Śaṅkara composed it standing before Raṅganātha at Śrīraṅgam during his travels; that is a modern introduction, not a text witness. The attribution to Ādi Śaṅkara is **traditional**. No critical evidence was found either way. It is in none of the old Śaṅkara stotra collections checked here, because none was reachable.
- **Larger work.** The aṣṭakam is free-standing, and no witness places it in a purāṇa or other larger text. It does, however, have a **close relative**: the 11-stanza "Śrīraṅgarāja-stotra" (RR), for which vedadhara.com names no composer. RR shares six of the aṣṭakam's eight stanzas, rearranged and with different readings (mapping: aṣṭakam 1 = RR 6, 2 ≈ RR 4, 3 ≈ RR 3, 5 ≈ RR 1, 6 ≈ RR 5, 7 ≈ RR 9). RR adds stanzas ending -रङ्गे, -मूर्ते and -नाथे, a mālinī stanza ending प्रीयतां श्रीमुरारिः, and a different phalaśruti. Which form came first is not settled by these sources. No primary passage needed saving.

## Variant summary (places where S and F differ)

| place | chosen | other | sense? |
|---|---|---|---|
| 2b | धृतचारुचेले (S) | धृतचारुकेले (F) | **yes**: garments vs play |
| 3c | गुणवृन्दवासे (S) | गुणबृन्दवासे (F) | no (spelling) |
| 7a | सचित्रशायी (F; RR सुचित्र°) | स चित्रशायी (S) | **slight**: "adorned, lying" vs "he, lying wondrously" |
| 8b | पुनर्न चाङ्गं (F) | पुनर्नचाङ्कं (S) | **yes**: body vs lap/mark |
| 8a, 8c, 9a | ं / ऽ / word-joining as chosen | म् / no avagraha / अष्टकम्पुण्यं | no (spelling) |

**Human to confirm 2b, 7a and 8b.**

## Per-verse variants

### v1

- No variant among S, F and their mirrors: the stanza is identical in all six pages.
- RR stanza 6 (related hymn, not adopted) has the same refrain and opening but reads **क्षितिमूर्तिरूपे** for श्रुतिमूर्तिरूपे in b ("form of the earth" for "form embodying the Veda") and **विचित्ररूपे** for शशाङ्करूपे in c ("wondrous form" for "moon form"). These are the related hymn's own readings, and no aṣṭakam witness has them.

### v2

- b: **धृतचारुचेले** S (+ vedadhara, bhaktibharat) vs **धृतचारुकेले** F (+ greenmesg, templepurohit). **This changes the sense.** चेले = "wearing lovely garments" (from *cela*, cloth); केले = "taking up lovely play" (from *keli*). The shlokam and greenmesg translations follow केले ("assuming beautiful sportive forms"). Chosen: **चेले**. It is the voting witness S, and it is regular Sanskrit: *dhṛta-cāru-cela* is an a-stem, so its form here is -चेले. *keli* is an i-stem, which would give -केलौ, so -केले is irregular, though the -ले rhyme could have drawn a scribe toward it. Two independent votes are split one to one. **Human to confirm.**
- RR stanza 4 (not adopted) has a different stanza around the same c–d: कुबेरलीले जगदेकलीले । मन्दारमालाङ्कितचारुफाले । दैत्यान्तकालेऽखिललोकमौले श्रीरङ्गलीले… It has no चेले/केले word. Its pāda c ends -लोकमौले where the aṣṭakam has -लोकलीले.

### v3

- c: **गुणवृन्दवासे** S vs **गुणबृन्दवासे** F. This is spelling only (व/ब for *vṛnda*, "multitude"). Chosen: वृन्द, the standard spelling.
- RR stanza 3 (not adopted) shares a–b and d but has **क्षीराब्धिवासे फणिभोगवासे** in c for कृपानिवासे गुणवृन्दवासे.

### v4

- No variant: all six pages are identical. RR has no parallel stanza.

### v5

- No variant among aṣṭakam witnesses.
- RR stanza 1 (not adopted): **पद्माधिराजे** for ब्रह्माधिराजे (a), **विरिञ्चराजे** for वैकुण्ठराजे (b), **अखिलराजराजे** for अखिललोकराजे (c).

### v6

- No variant among aṣṭakam witnesses.
- RR stanza 5 (not adopted) is a different stanza on the same theme: अमोघनिद्रे जगदेकनिद्रे । विदेहनिद्रे च समुद्रनिद्रे । श्रीयोगनिद्रे सुखयोगनिद्रे श्रीरङ्गनिद्रे… It ends in °निद्रे, where the aṣṭakam has °भद्रे.

### v7

- a: **स चित्रशायी** S (+ mirrors) vs **सचित्रशायी** F (+ greenmesg, templepurohit). The letters are the same. Only the word break differs, but **that slightly changes the sense**. Read as two words it is "he, who lies in wondrous ways". Read as one word it is "who lies adorned" (*sa-citra*, "with ornament"), and the F-family translations take it that way. Chosen: **सचित्रशायी**. All six other members of the stanza are compounds ending in -शायी, and RR has the compound **सुचित्रशायी** at the same place. Meter is unaffected (upendravajrā either way). Human to confirm.
- RR stanza 9 (not adopted): सुचित्रशायी **जगदेकशायी** (b-member for भुजगेन्द्रशायी) and **अम्भोधिशायी** for क्षीराब्धिशायी.
- Note for drafters: every -शायी form is a masculine nominative ("he who lies…"), while stanzas 1–6 use locatives ("in the form…"). The refrain श्रीरङ्गशायी रमतां मनो मे keeps this shift in every witness.

### v8

- a: त्यजतामिहाङ्गं F vs त्यजतामिहाङ्गम् S. Spelling only (anusvāra vs म्). Chosen: ं.
- b: **पुनर्न चाङ्गं** F (+ greenmesg, templepurohit, and the first copy on vedadhara written पुनर्नचाङ्गं) vs **पुनर्नचाङ्कं** S (+ bhaktibharat and the second copy on vedadhara). **This changes the sense.** With अङ्गं the line reads "those who give up the body here [do] not [take] a body again". With अङ्कं it reads "not again [to a mother's] lap", or "mark". Chosen: **अङ्गं**. The whole stanza is built on the rhyme -अङ्गम् (रङ्गं, अङ्गं, अङ्गमेति, रथाङ्गं, गाङ्गं, विहङ्गं, भुजङ्गम्), and the F-family translation ("will not come back again with Body") reads अङ्गं. S's own mirror vedadhara prints both forms, which shows ग/क confusion in that family. **Human to confirm.**
- c: चरणेऽम्बु F vs चरणेम्बु S. Spelling only (avagraha). Chosen: ऽ.
- c: गाङ्गं F vs गाङ्गम् S. Spelling only. Chosen: ं.
- Unlike stanzas 1–7, this stanza has no refrain. Every witness agrees on that. RR has no parallel.
- b ends in a light syllable (-मेति). That is normal at the end of a pāda, so the upendravajrā is regular.

### v9

- a: **रङ्गनाथाष्टकं पुण्यम्** S vs **रङ्गनाथाष्टकम्पुण्यं** F. This is spelling and word-joining only. Chosen: रङ्गनाथाष्टकं पुण्यं.
- Numbering: F (and greenmesg, templepurohit) numbers this stanza ९. S prints it without a number, and bhaktibharat heads it "॥ फला श्रुति ॥". It is numbered ९ here.
- d: रङ्गिसायुज्यमाप्नुयात् in all witnesses (*raṅgin*, "the one of Raṅga"). The verbs are mixed (अवाप्नोति, then आप्नुयात्) in every witness.
- RR stanza 11 (not adopted) has a different phalaśruti: रङ्गस्तोत्रमिदं पुण्यं प्रातःकाले पठेन्नरः । कोटिजन्मार्जितं पापं स्मरणेन विनश्यति ॥
