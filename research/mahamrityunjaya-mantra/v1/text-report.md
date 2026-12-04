# Text report: mahamrityunjaya-mantra v1

The whole text is this one verse, so this file is identical to `fulltext/text-report.md` apart from the heading.

Retrieved 2026-12-04. The Mahāmṛtyuñjaya mantra is a single anuṣṭubh, Ṛgveda 7.59.12, repeated in the Yajurveda saṃhitās and quoted in the brāhmaṇas. `fulltext/text.txt` and `v1/text.txt` are identical. The same source excerpts are in both `fulltext/sources/` and `v1/sources/`. No dictionary entries were saved; `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| R | `gretil-rv-aufrecht` | text | GRETIL Ṛgveda (Aufrecht-based TEI file), romanized and accented | 1 |
| W | `wikisource-rv-7-59-sayana` | commentary | sa.wikisource RV 7.59: plain and accented saṃhitā text, padapāṭha, Sāyaṇa's bhāṣya, and the sūkta header (ṛṣi, devatā, chandas) | 1 |
| L | `wisdomlib-rv-7-59-12` | translation | wisdomlib RV 7.59.12: accented and plain text, padapāṭha, Wilson's translation, Sāyaṇa in English summary | 1 (its Devanagari matches W character for character, so it may share W's digital source) |
| V | `wikisource-vs-3-60-uvata-mahidhara` | commentary | sa.wikisource Vājasaneyi Saṃhitā 3.60: plain text, accented text, Uvaṭa and Mahīdhara | 1 (VS recension) |
| T | `wikisource-ts-1-8-6-sayana` | commentary | sa.wikisource Taittirīya Saṃhitā 1.8.6: text, padapāṭha, Sāyaṇa | 1 (TS recension) |
| Ś | `wikisource-sb-2-6-2` | text | Śatapatha Brāhmaṇa 2.6.2.12 and 2.6.2.14, quoting the mantra in prose (no daṇḍa) | supporting |
| B | `wikisource-tb-1-6-10` | text | Taittirīya Brāhmaṇa 1.6.10.5, quoting pratīka and pāda d only | supporting |
| S | `shlokam-tryambakam` | translation | shlokam.org (popular recitation form, with ॐ) | popular |
| G | `greenmesg-tryambakam` | translation | greenmesg.org RV 7.59.12 page (popular form, with ॐ) | popular |

So there are five independent textual votes (R, W/L, V, T, plus Ś for the wording). All of them agree word for word.

## Chosen text (`text.txt`)

त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।
उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥

**Every witness has the same words.** The differences listed below are spelling and display choices only.

## Orthographic and display points (for the human to confirm)

1. **मामृतात् vs माऽमृतात्.** R, W, L, Ś and G print मामृतात्, as do the accented lines of V. B has मामृतादिति. With an avagraha, माऽमृतात् appears in V's plain text, in T (both the text and Sāyaṇa's pāṭha) and in S. `text.txt` follows the majority and the Ṛgveda, so it has no avagraha. The padapāṭha of every witness that gives one (W, L, T) is `मा । अमृतात्`, so the avagraha only shows that split. **Recommendation:** माऽमृतात् is a fine display choice for learners, because it shows "mā + amṛtāt". It changes no letters of the text. Owner to decide.
2. **बन्धनान्मृत्योर्मुक्षीय joined vs बन्धनान् मृत्योर्मुक्षीय.** The saṃhitā witnesses (W, L, T and V's accented text) join these words. V's plain text spaces it as `बन्धनान् मृत्योर् मुक्षीय`. S puts a space after बन्धनान्, and G breaks the line there (it lays the mantra out in four pādas). This is spacing only.
3. **ॐ.** No Vedic witness prefixes ॐ. Popular recitation does: both S and G begin with "ॐ त्र्यम्बकं". **Recommendation:** keep the Vedic text as the verse and do not put ॐ in `text.txt`. Mention in the presentation that it is usually chanted with ॐ first.
4. **Vedic accents.** R, W, L and V give svaras, and `text.txt` has none. RV (W, L): त्र्य॑म्बकं यजामहे सु॒गन्धिं॑ पुष्टि॒वर्ध॑नम् । उ॒र्वा॒रु॒कमि॑व॒ बन्ध॑नान्मृ॒त्योर्मु॑क्षीय॒ मामृता॑त्. R has the same accents in roman (trya̍mbakaṁ … su̱gandhi̍m …). VS (V) marks the first half differently, सुग॒न्धिं पु॑ष्टि॒वर्ध॑नम्, as expected for the Mādhyandina tradition. T is an unaccented (विस्वर) text.
5. **Numbering.** `text.txt` ends with a bare ॥ because there is only one verse. Add ॥ १ ॥ if the dataset format requires a number.
6. **Padapāṭha differences.** W splits त्रिऽअम्बकम् and सुऽगन्धिम्, and T does the same (त्रि-अम्बकम्, सु-गन्धिम्). L's padapāṭha leaves त्र्यम्बकम् and सुगन्धिम् unsplit. Nobody disputes the analysis tri + ambaka.

## Meter

Anuṣṭubh (W's header: "१२ अनुष्टुप्"; Sāyaṇa: "द्वादश्यनुष्टुप्"; Uvaṭa and Mahīdhara: "द्वे अनुष्टुभौ"). Counted by hand, the pādas have 7 / 8 / 9 / 8 syllables. Pāda a reaches 8 when read *tri-ambakam*, as the padapāṭha splits it. Pāda c drops to 8 when *iva* counts as one syllable (*'va*), which is common in Vedic verse. An automatic meter scan may therefore flag a and c, but these are Vedic norms and not textual problems. Vidyut was not run on the verse.

## The VS 3.60 second mantra (the maidens' version), not part of the verse

V (VS 3.60, second half) and Ś 2.6.2.14 have:
त्र्यम्बकं यजामहे सुगन्धिं पतिवेदनम् । उर्वारुकमिव बन्धनादितो मुक्षीय मामुतः ॥
This is the kumārīs' version, recited by unmarried girls. In it, पतिवेदनम् ("who finds a husband") replaces पुष्टिवर्धनम्, and इतो … मामुतः ("free from here [the father's family], not from there [the husband's]") replaces मृत्योः … मामृतात्. Ś 2.6.2.14 glosses it: "सा यदित इत्याह ज्ञातिभ्यस्तदाह मामुत इति पतिभ्यस्तदाह". Mahīdhara reads the same: इतो = मातृपितृभ्रातृवर्गात्, अमुतो मा = पत्युः. W's editorial notes also point to the Atharvan parallel "aryamaṇaṃ yajāmahe", but that text was not fetched.

## Readings of mā amṛtāt and bandhanāt in the ancient commentaries

- **mā amṛtāt = "but not from immortality."** Sāyaṇa on TS 1.8.6 (T, and quoted in his RV bhāṣya in W) reads अमृतात् चिरजीवनात् स्वर्गादेर्वा मा मुक्षीय. Uvaṭa (V) has मा कदाचित् अमृतात् मोचयतु, and Mahīdhara (V) अमृतान्मा मुक्षीय … स्वर्गरूपान्मुक्तिरूपाच्चामृतान्मा मुक्षीय. Ś 2.6.2.12 says "यो मृत्योर्मुच्यातै नामृतात्", and TB 1.6.10.5 (B) says "मृत्योर्मुक्षीय मामृतादिति वावैतदाह", meaning the point of the mantra is release from death.
- **ā-amṛtāt = "until immortality."** Sāyaṇa's RV bhāṣya (W) gives this first: "किं मर्यादीकृत्य । आमृतात् । सायुज्यतामोक्षपर्यन्तम्", that is, "release me … up to liberation". Wilson's translation in L blends the two readings ("not to/until immortality"). The padapāṭha (मा । अमृतात्) supports the reading mā = "not".
- L's automatic grammar tagging takes mā as the pronoun "me" (*mad*, accusative). This is a machine parse, not a traditional reading, and should not be used.
- **bandhanāt = "from the stalk."** Sāyaṇa (T and W) has बन्धनाद्वृन्तात् स्वयमेव मुच्यन्ते, "ripe fruits fall from the stalk by themselves". Mahīdhara: अत्यन्तपक्कं सत् बन्धनात् स्वस्य वृन्तात् प्रमुच्यते. Uvaṭa: पक्कः स्वबन्धनाद्वियुज्यते.
- **urvāruka.** Sāyaṇa in W glosses it as कर्कटीफलम्. Mahīdhara has कर्कन्ध्वादेः फलम्, and Uvaṭa फलविशेषः.
- **tryambaka.** Sāyaṇa in W reads त्रयाणां ब्रह्मविष्णुरुद्राणामम्बकं पितरम्, "father of the three". Mahīdhara (V) and Sāyaṇa on TS 1.8.6 (the अवाम्ब mantra) read it as त्रीण्यम्बकानि नेत्राणि यस्य, "three-eyed". Ś 2.6.2.9 gives the ritual name: the offering is shared with his sister Ambikā, "तस्मात्त्र्यम्बका नाम".
- **sugandhi.** Sāyaṇa (W) has प्रसारितपुण्यकीर्तिम्, "whose good fame has spread". In T he writes शोभनः शरीरगन्धः पुण्यगन्धो वा, citing TĀ 10.9 on the fragrance of good deeds. Mahīdhara: दिव्यगन्धोपेतम्.
- **puṣṭivardhana.** Sāyaṇa (W): जगद्बीजम् … उपासकस्य वर्धनम् … अणिमादिशक्तिवर्धनम्. Sāyaṇa (T): शरीरधनादिविषयां पुष्टिं वर्धयति. Uvaṭa: पोषस्य वर्धयिता. Mahīdhara: धनधान्यादिपुष्टेर्वर्धयिता.

## Attribution and ritual context

- **Ṛṣi Vasiṣṭha Maitrāvaruṇi** (W header: मैत्रावरुणिर्वसिष्ठः). Sāyaṇa: "वसिष्ठो ब्रवीति".
- **Devatā Rudra.** The anukramaṇī quoted by Sāyaṇa (W) calls the verse "अन्त्यानुष्टुब्रौद्री मृत्युविमोचनी", and the W header says "१२ रुद्रः (मृत्युविमोचनी ऋक्)". The other eleven verses of the sūkta are addressed to the Maruts.
- **Ritual.** The verse belongs to the Tryambaka offerings at the end of the Sākamedha, the third of the cāturmāsya seasonal sacrifices. The offerings are one-potsherd cakes to Rudra, one for each member of the household plus one extra (Ś 2.6.2.1–19; TS 1.8.6; TB 1.6.10). At Ś 2.6.2.12 the men walk around the fire three times, keeping it on their left and slapping their left thighs, while reciting this mantra. They then walk around it three times keeping it on their right (2.6.2.15). Mahīdhara gives the Kātyāyana Śrautasūtra rule, KŚS 5.10.15–17.
- **Ṛgvidhāna.** Sāyaṇa (W) quotes Śaunaka (ऋग्वि. २.३१४-१५) on a use of the verse for a hundred-year life: a three-night fast, a pāyasa caru and a hundred oblations.

## Purāṇic material

- **Located:** Śiva Purāṇa, Rudrasaṃhitā, Satīkhaṇḍa 2.2.38.19–38 (`shiva-purana-2-2-38`). King Kṣuva splits Dadhīca with his vajra, and Śukra restores him. Śukra then teaches him the "महामृत्युंजयं मंत्रं श्रौतमग्र्यम्" (v. 21), an expanded Tryambaka verse (vv. 22–29), and names it "मृतसंजीवनीमन्त्रो मम सर्वोत्तमः" (v. 30). A dhyāna follows (v. 34). Dadhīca recites it, pleases Śiva and receives three boons, one of them bones as hard as the vajra (v. 43). This passage is the ancient source that ties the Mṛtasañjīvanī to Śukra and to this mantra.
- **Not located:** an ancient passage tying the Ṛgvedic mantra to Mārkaṇḍeya. The Mārkaṇḍeya–Yama (Kālāntaka) story is well known, but no purāṇic chapter was found in which Mārkaṇḍeya recites *tryambakaṃ yajāmahe*. Do not cite it.

## Gaps

- No sanskritdocuments.org file for the bare mantra was found. Its search hits are kavaca, aṣṭaka and japavidhi texts, and none of them was saved.
- No printed edition was read from page images (e.g. Max Müller's RV with Sāyaṇa, or a Gita Press *Śukla Yajurveda*). All the saṃhitā witnesses are digital.
- Eggeling's Śatapatha translation (SBE 12) and Griffith's RV and VS translations were not saved, because sacred-texts.com returned 403.
- Maitrāyaṇī Saṃhitā 1.10.4 and Kāṭhaka Saṃhitā 9.7 were not fetched. W's notes list them as further occurrences.
