# Text report: om-dyauh-shanti (full text = one mantra, v1)

Retrieved 2026-12-12. The Śānti mantra "द्यौः शान्तिः…" is Vājasaneyi (Mādhyandina) Saṃhitā 36.17. The chapter is the Śānti chapter recited at the start and end of the Pravargya. The dataset has one verse, v1. `fulltext/text.txt` and `v1/text.txt` are identical, and both `sources/` folders hold the same excerpts. No dictionary entries were saved, because `checks dict` handles those. Vedic accents are left out, following the Mahāmṛtyuñjaya, Gāyatrī and Nāsadīya precedent.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| W | `wikisource-vs-36-17-uvata-mahidhara` | commentary | sa.wikisource VS ch. 36: plain saṃhitā text (words split at sandhi, e.g. `शान्तिर् अन्तरिक्षꣳ`), accented text, Uvaṭa's and Mahīdhara's bhāṣyas, and the chapter introduction (ṛṣi, purpose) | 1 |
| T | `titus-vs-36-17` | text | TITUS VS (Mādhyandina), keyed from Weber 1849, romanized and accented | 1 (independent keying of Weber, the same edition W's commentary text ultimately goes back to) |
| G | `greenmesg-om-dyauha-shanti` | translation | greenmesg.org, recited form with ॐ and the closing line, English meaning line by line | 1 (popular) |
| S | `shlokam-dyauh-shaantir` | translation | shlokam.org, word meanings and translation | 0.5: its Devanagari is identical to G line for line, and its English translation is identical to B's, so the popular pages share material |
| B | `bhaktibharat-shanti-path` | translation | bhaktibharat.com Hindi and English pages, recited form with ँ | 1 (popular; a different spelling tradition from G/S) |
| H | `wikipedia-hi-svastivachan` | translation | Hindi Wikipedia: "स्वस्तिवाचन" (text as in B, plus a Hindi meaning) and "शान्ति मंत्र" (text as in G, plus a Hindi gloss) | Hindi wording only |
| R | `griffith-vs-36-17` | translation | Griffith, *Texts of the White Yajurveda* (1899), Book XXXVI.17 with notes (archive.org OCR) | meaning only |
| — | `wikisource-av-19-9` | text | Atharvaveda (Śaunaka) 19.9.14: a related, longer śānti formula | parallel |
| — | `wikisource-ta-4-42` | text | Taittirīya Āraṇyaka 4.42.28 (Pravargya śānti, a different and longer formula); 4.42.37 ends with "ॐ शान्तिः शान्तिः शान्तिः" | parallel, and evidence for the closing line |
| — | `wikisource-ms-4-9-27` | text | Maitrāyaṇī Saṃhitā 4.9.27 (Pravargya śānti, closely related wording) | parallel |

**Wording.** W, T, G, S and H ("शान्ति मंत्र") agree word for word. B and H ("स्वस्तिवाचन") read पृथ्वी for पृथिवी. Ignoring spaces, dandas and ॐ, the chosen text matches W's plain text letter for letter, apart from W's sandhi-split spacing (`शान्तिर् अन्तरिक्षꣳ` = शान्तिरन्तरिक्ष-) and its ꣳ for ं. It matches G letter for letter, apart from विश्वे देवाः being spaced. Both comparisons were checked by script.

## Chosen text (`text.txt`)

ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः
पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ।
वनस्पतयः शान्तिर्विश्वे देवाः शान्तिर्ब्रह्म शान्तिः
सर्वं शान्तिः शान्तिरेव शान्तिः सा मा शान्तिरेधि ॥
ॐ शान्तिः शान्तिः शान्तिः ॥

## Line split (proposal)

There are five display lines. Lines 1–4 hold the mantra, and line 5 is the recited close.
- **It follows the saṃhitā's own break.** W and T divide the mantra into two halves, the first ending at `ओषधयः शान्तिः ।` (T: Sentence a / b). Lines 1–2 are the first half: the three worlds (sky, mid-air, earth), then the waters and plants. Lines 3–4 are the second half: trees, the gods and brahman, then "everything", peace itself, and the prayer "सा मा शान्तिरेधि".
- **It is the layout every popular witness uses.** G, S, B and H all use exactly these four lines plus the ॐ शान्तिः line, and they put । after line 2 and ॥ after line 4. No witness has a daṇḍa after lines 1 or 3 (B and H put a comma there), so those lines end with no daṇḍa, as in the Gāyatrī precedent.
- **Syllables per line:** 10 (with ॐ) / 15 / 17 / 16 / 7.

## Orthographic and display points (for the human to confirm)

1. **ॐ at the start.** It is not in the Saṃhitā: W (plain and accented) and T start with द्यौः. ॐ comes only in the popular recited form (G, S, B, H). It is kept because the dataset id and the orchestrator chose the recited form, as for the Gāyatrī. It is written as the single character ॐ (U+0950).
2. **Closing ॐ शान्तिः शान्तिः शान्तिः.** This is not part of VS 36.17 either: W and T end at शान्तिरेधि ॥, and 36.18 follows. It is a liturgical addition found in all popular witnesses (B's English page ends "Om Shantih Shantih Shantih Om"). It does, however, appear word for word in an ancient text: TĀ 4.42.37 closes the Taittirīya Pravargya mantras with "ब्रह्म प्रावादिष्म तन्नो मा हासीत् । ॐ शान्तिः शान्तिः शान्तिः". AV 19.9.14 has "शान्तिः शान्तिः शान्तिः शान्तिभिः" inside its formula, which is a different use. On the site, mark line 5 as the recited close, not as Saṃhitā text.
3. **Anusvāra in अन्तरिक्षं / सर्वं.** Before ś and s, the Vājasaneyi tradition writes a special nasal: W's plain text has ꣳ (अन्तरिक्षꣳ, सर्वꣳ), W's accented text has ᳪं᳭, and T has m̐ (antárikṣam̐, sárvam̐). B and H (स्वस्तिवाचन) write ँ (अन्तरिक्षँ, सर्वँ), and B's romanization "-Gwam" shows the recited "gṃ". G, S and H (शान्ति मंत्र) write ं. `text.txt` uses the plain anusvāra ं, as G, S and H do and as earlier datasets did (the Gāyatrī has वरेण्यं). This needs no special font and is safe for the tooling. **Owner to choose** whether to show ँ to signal the Yajurvedic pronunciation. The words do not change.
4. **विश्वे देवाः (spaced) vs विश्वेदेवाः (joined).** W and T have two words, and T accents both (víśve devā́ḥ). B and H (स्वस्तिवाचन) agree. G, S and H (शान्ति मंत्र) join them, and so do Uvaṭa and Mahīdhara in their glosses ("विश्वेदेवाः"). `text.txt` follows the Saṃhitā with spaced विश्वे देवाः ("all the gods"). This is spacing only.
5. **पृथिवी vs पृथ्वी.** W, T, G, S and H (शान्ति मंत्र) read पृथिवी. B and H (स्वस्तिवाचन) read पृथ्वी. That is a popular simplification: it has one syllable fewer, and the meaning is the same. `text.txt` keeps पृथिवी.
6. **Visarga.** B and H type the visarga as an ASCII colon (द्यौ:, शान्ति:), and so does W's accented text. It is normalized to ः.
7. **Commas.** B and H put commas after शान्ति: at the ends of lines 1 and 3 and inside line 4. They are not adopted.
8. **Padapāṭha.** No VS padapāṭha was found online (sa.wikisource and TITUS carry only the saṃhitā). W's plain text splits the vowel sandhis, which gives the words directly: द्यौः । शान्तिः । अन्तरिक्षम् । शान्तिः । पृथिवी । शान्तिः । आपः । शान्तिः । ओषधयः । शान्तिः । वनस्पतयः । शान्तिः । विश्वे । देवाः । शान्तिः । ब्रह्म । शान्तिः । सर्वम् । शान्तिः । शान्तिः । एव । शान्तिः । सा । मा । शान्तिः । एधि. This is reconstructed, not quoted. There are no compounds to split.

## Popular corruptions seen, not adopted

A recitation page (mahakatha.pages.dev, not saved: an app/marketing page) reads औषधयः for ओषधयः, विश्वदेवः for विश्वे देवाः, and स मा for सा मा. All three are errors. सा (feminine) must agree with शान्तिः, and ओषधि is not औषध. Griffith (R), in this OCR text, has no "Waters" in his translation. That is a gap in the translation, not a variant.

## Chandas: a yajus with a syllable-count label

- **Class: yajus (prose formula), not a metrical ṛc.** Mahīdhara on 36.17: "यजूंषि संदृशि जीव्यासमित्यन्तानि (क. १९)", meaning the mantras from here up to "…संदृशि जीव्यासम्" (kaṇḍikā 19) are yajūṃṣi. Uvaṭa calls 36.18 and 36.19 "यजुः" too. There are no pādas.
- **Label: "एकाधिका शक्वरी"** (Mahīdhara, same comment). Śakvarī is the 56-syllable measure, and the mantra counts **57** syllables (24 in the first half, 33 in the second; counted by script on the text without ॐ), so this is "śakvarī with one syllable over". This is the anukramaṇī's way of labelling a prose formula by its length. The common term for "one over" is *bhurik*, but no fetched source says "भुरिक् शक्वरी", so do not print that.
- **For the tooling:** expect no meter match. Set the verse as yajus/prose (no pada_count meter scan), or mark it meter_irregular, whichever the schema supports.

## Ṛṣi, devatā, context

- **Ṛṣi: Dadhyaṅ Ātharvaṇa.** Uvaṭa (on 36.1): "परिशिष्टं दध्यङ्ङाथर्वणोऽपश्यत्", that is, apart from the Āgnika and Āśvamedhika mantras inserted here. Mahīdhara (on 36.1): "पञ्चाध्यायी आथर्वणेन दधीचा दृष्टा", meaning chapters 36–40 were seen by Dadhīca Ātharvaṇa, with the exceptions noted. Both cite ŚB 14.1.1.20 "दध्यङ् ह वा आथर्वणः…". 36.17 is not among the exceptions.
- **Devatā.** Neither commentator names a devatā for 36.17 in a header. Both read the request as addressed to the Pravargya's Mahāvīra vessel. Mahīdhara: "महावीरप्रसादात्सर्वं शान्तिरूपं मां प्रत्यस्त्वित्यर्थः", and Uvaṭa: "त्वत्प्रसादादित्यपेक्षा". The subject of the mantra is Śānti itself (AV 19.9 is headed "दे. शान्तिः"). A search snippet of vedicscriptures.in (the Dayānanda tradition) gives "ऋषि दध्यङ्ङाथर्वण, देवता ईश्वर". The page could not be fetched (DNS failure, then 404), so this is unverified and modern.
- **Chapter context.** W's heading reads "प्रवर्ग्याग्निकाश्वमेधोपनिषत्संबद्धा मन्त्राः". Uvaṭa: "प्रवर्ग्यस्यादावन्ते च शान्तिकरणोऽध्यायः". Mahīdhara: "(का० अनुक्रमण्याम्) शान्तिकरणमाद्यन्तयोः। ऋचं वाचमित्यध्यायेन शान्तिकरणं कार्यम्", meaning the Kātyāyana Anukramaṇī says this chapter is used for appeasement at the beginning and end of the Pravargya. Griffith's note says the same: these are "preliminary formulas … of the Pravargya ceremony".

## Readings in the ancient commentaries (meaning material)

- **Uvaṭa.** Each item is a form of peace. "या द्युलोकरूपा शान्तिः या चान्तरिक्षरूपा शान्तिः", and so on. ब्रह्म = "त्रयीलक्षणं परं वा", the Veda (the threefold knowledge) or the supreme. शान्तिरेव शान्तिः = "स्वरूपत एवं शान्तिः", peace that is peace by its own nature. "सा। मा मां शान्तिः एधि". एधि (second person, "be!") stands for अस्तु ("let it be"); he calls this "पुरुषव्यत्ययः" (a change of person).
- **Mahīdhara, first reading.** It follows Uvaṭa item by item: पृथिवी = "भूलोकरूपा", आपः = "जलरूपा", ओषधयः = "ओषधिरूपा", वनस्पतयः = "वृक्षरूपा", विश्वेदेवाः = "सर्वदेवरूपा", सर्वं = "सर्वजगद्रूपा". "सा शान्तिः मा मां प्रति एधि अस्तु".
- **Mahīdhara, alternative reading (sense-relevant).** "यद्वा … विभक्तिव्यत्ययः सप्तम्यर्थे प्रथमा। दिव्यन्तरिक्षे पृथिव्यामप्स्वोषधिषु … सर्वस्मिंश्च या शान्तिः सा मां प्रत्यस्तु": the nominatives stand for "in". This is the ancient basis for the popular "Peace is in the sky…" (G) and "द्युलोक में शांति हो" (H). The first reading ("the sky is peace", "द्युलोक शान्तिदायक हों", H) is equally ancient.
- **English translations:** G (line by line, "Peace is in Sky…"; for line 4 "Peace alone (which is outside) is in Peace (which is inside); May you be (established in) that Peace"), S (word meanings; मा "to us", एधि "may it grow"), B/S (free translation) and R (Griffith, "Sky alleviation…, may that alleviation come to me!").
- **Hindi:** H (two renderings).
- **Points where the popular glosses go wrong** (for drafters). मा is "me" (माम्, as both commentators say), not "us" (S, B). एधि is "be" (from अस्), not "may it grow" (S), although H's "वह सदा बढ़ती ही रहे" follows the same popular idea. G's "May you be established in that Peace" takes एधि as addressed to the hearer. The commentators take it as "let that peace come to me".

## Other places the mantra (or a relative) appears

- AV (Śaunaka) 19.9.14 (`wikisource-av-19-9`): "पृथिवी शान्तिरन्तरिक्षं शान्तिर्द्यौः शान्तिरापः शान्तिरोषधयः शान्तिर्वनस्पतयः शान्तिर्विश्वे मे देवाः शान्तिः सर्वे मे देवाः शान्तिः शान्तिः शान्तिः शान्तिभिः ।". Griffith cites it as "the nearly similar verse".
- TĀ 4.42.28 (`wikisource-ta-4-42`): a longer Taittirīya Pravargya śānti that starts from पृथिवी and includes "शान्तिरेव शान्तिः शान्तिर्मे अस्तु शान्तिः".
- MS 4.9.27 (`wikisource-ms-4-9-27`): the Maitrāyaṇī Pravargya śānti, with the same sequence आपः–ओषधयः–वनस्पतयः–विश्वे देवाः–ब्रह्म.
- So the VS form, from sky down to earth and ending "सा मा शान्तिरेधि", is specific to the Vājasaneyi. The other Pravargya traditions have related formulas. Nothing was found in the Taittirīya Saṃhitā. The Kāṇva recension of the VS was not checked (no online text found).

## Gaps

- **Kātyāyana's Śukla-Yajur Sarvānukrama** was not consulted directly, because only scanned lithographs and manuscripts are on archive.org. The chandas, ṛṣi and usage come from Uvaṭa and Mahīdhara, who quote it ("का० अनुक्रमण्याम्").
- **No VS padapāṭha** was found. The word split above is reconstructed from W's sandhi-split plain text.
- vedicscriptures.in (Dayānanda's Hindi bhāṣya with padārtha) could not be fetched.
- greenmesg's per-word popup meanings were not fetched.
- Griffith is OCR text, copied with its typos.
- Neither the Kāṇva Saṃhitā nor a printed (Gita Press or Nirnaya Sagar) edition was checked.
