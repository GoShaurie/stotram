# Text report: nasadiya-sukta (fulltext)

Retrieved 2026-12-09. The Nāsadīya Sūkta is Ṛgveda 10.129: seven triṣṭubh verses. The Taittirīya Brāhmaṇa repeats the whole hymn at TB 2.8.9.3–6. `text.txt` gives all seven verses, two lines per verse (each line is one half-verse of two pādas), ending । and ॥ N ॥. It has no Vedic accent marks. Each `vN/` folder has the same text for that verse alone, a per-verse report and excerpts for that verse. No dictionary entries were saved, because `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| R | `gretil-rv-aufrecht` | text | GRETIL Ṛgveda (Aufrecht-based TEI file), romanized and accented | 1 |
| W | `wikisource-rv-10-129-sayana` | commentary | sa.wikisource ऋग्वेदः सूक्तं १०.१२९: plain saṃhitā text, accented text, accented and plain padapāṭha, Sāyaṇa's full bhāṣya, header (ṛṣi, devatā, chandas), notes | 1 |
| L | `wisdomlib-rv-10-129` (per verse `wisdomlib-rv-10-129-N`) | translation | wisdomlib RV 10.129.1–7: accented, plain and romanized text, padapāṭha, Wilson's translation, Sāyaṇa in English summary, ṛṣi/devatā/chandas per verse | 1 (its Devanagari matches W character for character, apart from one space in v4, so it may share W's digital source; it is not counted as fully independent) |
| U | `lrc-rv-metrically-restored` | text | van Nooten and Holland, *Rigveda: Metrically Restored Text*, online at the UT Austin Linguistics Research Center, romanized pāda by pāda | 1 (restored for meter, so it is a witness for wording, not for spelling) |
| T | `wikisource-tb-2-8-9` | text | sa.wikisource Taittirīya Brāhmaṇa 2.8.9.3–6 (unaccented digital text) | 1 (TB recension; see variants) |
| G | `griffith-rv-10-129` | translation | Griffith's translation (en.wikisource) | meaning only |
| — | `wikisource-brhaddevata` | text | Bṛhaddevatā 8.45–46 (devatā of the hymn) and 2.119–121 (what *bhāvavṛtta* means) | attribution |
| — | `wikisource-sb-10-5-3` | text | Śatapatha Brāhmaṇa 10.5.3.1–2: quotes 1a and explains it as mind | supporting, verse 1 only |

So there are four independent textual votes: R, W(/L), U and T. On the RV wording, R, W, L and U agree word for word in all seven verses. Only T differs, in a few places (below).

## Chosen text (`text.txt`)

नासदासीन्नो सदासीत्तदानीं नासीद्रजो नो व्योमा परो यत् ।
किमावरीवः कुह कस्य शर्मन्नम्भः किमासीद्गहनं गभीरम् ॥ १ ॥

न मृत्युरासीदमृतं न तर्हि न रात्र्या अह्न आसीत्प्रकेतः ।
आनीदवातं स्वधया तदेकं तस्माद्धान्यन्न परः किं चनास ॥ २ ॥

तम आसीत्तमसा गूळ्हमग्रेऽप्रकेतं सलिलं सर्वमा इदम् ।
तुच्छ्येनाभ्वपिहितं यदासीत्तपसस्तन्महिनाजायतैकम् ॥ ३ ॥

कामस्तदग्रे समवर्तताधि मनसो रेतः प्रथमं यदासीत् ।
सतो बन्धुमसति निरविन्दन्हृदि प्रतीष्या कवयो मनीषा ॥ ४ ॥

तिरश्चीनो विततो रश्मिरेषामधः स्विदासी३दुपरि स्विदासी३त् ।
रेतोधा आसन्महिमान आसन्त्स्वधा अवस्तात्प्रयतिः परस्तात् ॥ ५ ॥

को अद्धा वेद क इह प्र वोचत्कुत आजाता कुत इयं विसृष्टिः ।
अर्वाग्देवा अस्य विसर्जनेनाथा को वेद यत आबभूव ॥ ६ ॥

इयं विसृष्टिर्यत आबभूव यदि वा दधे यदि वा न ।
यो अस्याध्यक्षः परमे व्योमन्त्सो अङ्ग वेद यदि वा न वेद ॥ ७ ॥

Ignoring spaces and dandas, this matches W's plain saṃhitā text and L's plain text letter for letter (checked by script). It also matches R's romanization word for word.

## Orthographic and display points (for the human to confirm)

1. **गूळ्हम् vs गूढम् (v3a).** W, L and R (gū̱ḻham) write the Ṛgvedic ळ्ह, and U has gūḷhám. T has गूढम्, the ordinary later spelling of the same word. `text.txt` keeps गूळ्हम् (the majority, and the Ṛgveda spelling). गूढम् is an acceptable choice for readers, and it changes no meaning.
2. **न्त्स vs न्स at a word boundary (v5c–d आसन्त्स्वधा, v7c–d व्योमन्त्सो).** W's plain text and both of L's lines have न्त्स (an optional inserted t). W's own accented line and R have न्स (आसन्स्व॒धा, व्यो॑म॒न्सो; āsan svadhā, vyoma̍n so). T ends the pāda before the next word, so it shows no sandhi. `text.txt` follows the Devanagari plain texts (न्त्स). Both spellings are correct, and the words are the same.
3. **Pluta ३ (v5b स्विदासी३दुपरि स्विदासी३त्).** Every witness has the prolonged vowel marked ३ (R: āsī3d, āsī3t), and W's plain padapāṭha drops it (आसीत्). Sāyaṇa explains it as the pluti of doubtful questioning ('विचार्यमाणानाम्' पा. ८.२.९७). `text.txt` keeps ३. **Check that the tooling (Vidyut, meter scan, word split) accepts the digit ३ inside a word.** If not, the owner may prefer a display form such as आसी३त् kept in the text and आसीत् in word lists.
4. **Joined vs spaced at pāda boundaries.** The saṃhitā joins words across pāda boundaries in शर्मन्नम्भः (1c–d), गूळ्हमग्रेऽप्रकेतं (3a–b; the अ of अप्रकेतम् is elided and shown by the avagraha), यदासीत्तपसस् (3c–d), रश्मिरेषामधः (5a–b), वोचत्कुत (6a–b), विसर्जनेनाथा (6c–d) and व्योमन्त्सो (7c–d). W's plain text puts a space in one place only, निरविन्दन् हृदि (4c–d), and the accented W and L join it (निरविन्दन्हृदि). `text.txt` follows the joined majority. This is spacing only.
5. **Spaced particles.** W, L and R print किं चनास (2d) and प्र वोचत् (6a) with a space. T prints प्रवोचत्. `text.txt` keeps the spaces.
6. **Vedic accents.** R, W, L and U give svaras, and `text.txt` has none, following the Mahāmṛtyuñjaya precedent.
7. **No ॐ** in any witness.

## Variants in the Taittirīya Brāhmaṇa digital text (T)

T is an unaccented digital text with some visible keying noise, such as stray spaces inside words (नासीद्र जो, चन्द्र मसा elsewhere on the page). No printed TB or Sāyaṇa's TB commentary was checked. The items below may therefore be real recensional variants or transcription slips. None of them is adopted.

| verse | RV (R, W, L, U) | T | effect on sense |
|---|---|---|---|
| 1b | व्योमा परो यत् | व्योमापरो यत् | none (spacing only) |
| 2a | न मृत्युरासीदमृतं न तर्हि | न मृत्युरमृतं तर्हि | small: "neither death nor immortality then". The pāda then has only 8 syllables, so this is probably a dropped आसीद्…न and not a real reading. Unverified. |
| 2b | रात्र्या | रात्रिया | none. T writes out the metrically restored form (U also reads rā́triyā). |
| 2c–d | आनीदवातं … तस्माद्धान्यन्न | आनीदवातꣳ … तस्माद्धान्यं न | none (Taittirīya anusvāra sign ꣳ; anusvāra for न्) |
| 3a–b | गूळ्हमग्रेऽप्रकेतं सलिलं | गूढमग्रे प्रकेतम् । सलिलꣳ | none: गूढ = गूळ्ह, and the avagraha is simply not printed (the padapāṭha of the RV has अप्रऽकेतम्). |
| 3c | तुच्छ्येन | तुच्छेन | slight: *tuccha* vs *tucchya*, both "empty, void". |
| 3d | तपसस्तन्महिना | तमसस्तन्महिना | **real if genuine**: "by the power of *tapas* (heat, brooding)" becomes "from darkness". Every RV witness and Sāyaṇa (who explains तपस् as the Lord's reflection on what is to be made, citing Muṇḍaka 1.1.9) read तपसः. Unverified, possibly a keying error. |
| 5c–d | आसन्त्स्वधा | आसन् । स्वधा | none (T ends the pāda) |
| 6a | प्र वोचत् | प्रवोचत् | none |
| 6c | विसर्जनेन | विसर्जनाय | small: "on this side of / after its creation" becomes "for its creation". Unverified. |
| 7 | — | identical | — |

## Padapāṭha (word splits, from W's plain padapāṭha; L agrees except where noted)

- v1: न । असत् । आसीत् । नो इति । सत् । आसीत् । तदानीम् । न । आसीत् । रजः । नो इति । विऽओम । परः । यत् । किम् । आ । अवरीवरिति । कुह । कस्य । शर्मन् । अम्भः । किम् । आसीत् । गहनम् । गभीरम् ॥
- v2: न । मृत्युः । आसीत् । अमृतम् । न । तर्हि । न । रात्र्याः । अह्नः । आसीत् । प्रऽकेतः । आनीत् । अवातम् । स्वधया । तत् । एकम् । तस्मात् । ह । अन्यत् । न । परः । किम् । चन । आस ॥
- v3: तमः । आसीत् । तमसा । गूळ्हम् । अग्रे । अप्रऽकेतम् । सलिलम् । सर्वम् । आः । इदम् । तुच्छ्येन । आभु । अपिऽहितम् । यत् । आसीत् । तपसः । तत् । महिना । अजायत । एकम् ॥
- v4: कामः । तत् । अग्रे । सम् । अवर्तत । अधि । मनसः । रेतः । प्रथमम् । यत् । आसीत् । सतः । बन्धुम् । असति । निः । अविन्दन् । हृदि । प्रतिऽइष्य । कवयः । मनीषा ॥ (L has प्रतीष्या, unsplit)
- v5: तिरश्चीनः । विऽततः । रश्मिः । एषाम् । अधः । स्वित् । आसी३त् । उपरि । स्वित् । आसी३त् । रेतःऽधाः । आसन् । महिमानः । आसन् । स्वधा । अवस्तात् । प्रऽयतिः । परस्तात् ॥ (W's plain padapāṭha drops ३, and its accented padapāṭha keeps it)
- v6: कः । अद्धा । वेद । कः । इह । प्र । वोचत् । कुतः । आऽजाता । कुतः । इयम् । विऽसृष्टिः । अर्वाक् । देवाः । अस्य । विऽसर्जनेन । अथ । कः । वेद । यतः । आऽबभूव ॥
- v7: इयम् । विऽसृष्टिः । यतः । आऽबभूव । यदि । वा । दधे । यदि । वा । न । यः । अस्य । अधिऽअक्षः । परमे । विऽओमन् । सः । अङ्ग । वेद । यदि । वा । न । वेद ॥

Splits worth knowing for word segmentation:
- **नो = न + उ.** The padapāṭha marks it नो इति (a pragṛhya vowel).
- **The saṃhitā lengthens some final vowels.** व्योमा is padapāṭha व्योम (1b). अथा is अथ (6d). प्रतीष्या is प्रतीष्य, and Sāyaṇa says the lengthening is "सांहितिको दीर्घः".
- **Hidden words in the sandhi.**
  - तस्माद्धान्यन्न is तस्मात् ह अन्यत् न (2d).
  - सर्वमा इदम् has **आः** = "was" (imperfect of अस्; Sāyaṇa: "आः आसीत्"), not the preverb आ (3b).
  - तुच्छ्येनाभ्वपिहितं is तुच्छ्येन आभु अपिहितम् (3c).
  - रात्र्या is the genitive रात्र्याः (2b).
  - किमावरीवः is किम् आ अवरीवः (1c); Sāyaṇa explains it as a frequentative imperfect of वृ, "covered over".

## Meter

The hymn is triṣṭubh, 4 × 11 syllables (W header "त्रिष्टुप्"; Sāyaṇa "सप्तर्चं … त्रैष्टुभम्"). L gives a chandas label for each verse. The counts below are hand counts of `text.txt` as written; the ३ pluta counts as one syllable.

| v | L's label | a / b / c / d as written | needs Vedic restoration to reach 11 | mark meter_irregular? |
|---|---|---|---|---|
| 1 | nicṛt triṣṭup | 11 / **10** / 11 / 11 | 1b व्योमा read **vi-omā** (padapāṭha विऽओम; U víomā) | yes, 1b |
| 2 | nicṛt triṣṭup | 11 / **10** / 11 / 11 | 2b रात्र्या read **rātriyā** (U rā́triyā; T writes रात्रिया) | yes, 2b |
| 3 | nicṛt triṣṭup | 11 / 11 / **10** / 11 | 3c तुच्छ्येनाभ्वपिहितं read with hiatus **tucchyenābhu apihitaṃ** (U tuchyénābhú ápihitaṃ). 3b has 11 as written; U restores the elided a- (apraketáṃ), which makes 12. | yes, 3c (3b fine as written) |
| 4 | triṣṭup | 11 / 11 / 11 / 11 | — | no |
| 5 | triṣṭup | 11 / 11 / 11 / 11 | — (pluta counted once) | no, but check that the tooling handles ३ |
| 6 | triṣṭup | 11 / **12** / 11 / 11 | 6b कुत आजाता कुत इयं विसृष्टिः has 12 as written and in U, so it is hypermetric. No restoration shortens it. L still labels the verse plain triṣṭup. | yes, 6b (one syllable over) |
| 7 | pādanicṛt triṣṭup ("deficient in a pāda") | 11 / **9** / **10** / 11 | 7c व्योमन् read **vi-oman** (padapāṭha विऽओमन्; U víoman). 7b यदि वा दधे यदि वा न has only 9 in every witness, and no restoration reaches 11. | yes, 7b (defective) and 7c |

## Seer, devatā and chandas

- **Ṛṣi: प्रजापतिः परमेष्ठी (Prajāpati Parameṣṭhin).** W header: "author = प्रजापतिः परमेष्ठी।". Sāyaṇa: "परमेष्ठी नाम प्रजापतिर्ऋषिः". L: "prajāpatiḥ parameṣṭhī".
- **Devatā: भाववृत्तम् (Bhāvavṛtta).** W header: "दे. भाववृत्तम्।". L: "bhāvavṛttam". The anukramaṇī as quoted by Sāyaṇa: **"नासत्सप्त प्रजापतिः, परमेष्ठी भाववृत्तं तु"**. Sāyaṇa explains that the subject is the creation, preservation and dissolution of space and the other elements, so the deity is their maker, the Supreme Self: "वियदादिभावानां सृष्टिस्थितिप्रलयादीनामत्र प्रतिपाद्यत्वात् तेषां कर्ता परमात्मा देवता". The Bṛhaddevatā agrees: "नासद्यत्परमेष्ठिनः ।। वदन्ति भाववृत्तं तद्" (8.45–46). It also defines the term at 2.120: "यथेदमग्रे नैवासीद् असदप्यथवापि सत् । जज्ञे यथेदं सर्वं तद् भाववृत्तं वदन्ति तु", meaning bhāvavṛtta is the account of how all this came to be, when in the beginning there was neither non-being nor being.
- **Chandas: त्रिष्टुभ्.** W header and Sāyaṇa, as above.
- The Sarvānukramaṇī itself was not fetched. The anukramaṇī wording above is Sāyaṇa's quotation of it.

## Ancient context (for annotations)

- **TB 2.8.9**, headed "काम्यपशूनां याज्यानुवाक्याः": the hymn is used as offering verses for optional animal sacrifices. In TB the next verses are "किꣳ स्विद्वनं क उ स वृक्ष आसीत् … ब्रह्म वनं ब्रह्म स वृक्ष आसीत्" (`wikisource-tb-2-8-9`).
- **ŚB 10.5.3.1–2** says that in the beginning this was "as it were neither non-existent nor existent", that this was mind, and that this is why the seer said "नासदासीन्नो सदासीत्तदानीम्": "नेव हि सन्मनो नेवासत्" (`wikisource-sb-10-5-3`).
- **Sāyaṇa's bhāṣya** (W) gives these readings:
  - असत् and सत् both denied, i.e. the cause was indescribable (अनिर्वाच्य) (v1).
  - अम्भः denied, with TS 7.1.5.1 explained as being about a lesser dissolution (v1).
  - स्वधा = माया (v2).
  - तमस् = ignorance in positive form; he quotes Manu 1.5 "आसीदिदं तमोभूतम्…" (v3).
  - तपस् = reflection on what is to be created; Muṇḍaka 1.1.9 (v3).
  - काम = the Lord's wish to create; TĀ 8.6 "सोऽकामयत बहु स्यां प्रजायेयेति" (v4).
  - The ray stands for the speed of creation; TĀ 8.1 (v5).
  - व्योमन् = the self-luminous Supreme; Chāndogya 7.24.1 "स भगवः कस्मिन् प्रतिष्ठित इति स्वे महिम्नि" (v7).
- **Bṛhaddevatā** on single verses (W notes): on v2, "न मृत्युरासीदित्येताम् आचिख्यासां प्रचक्षते …"; on v5, "संशयोऽधः स्विदासीच्च …". These are quoted as W prints them and were not checked against a Bṛhaddevatā edition.

## Gaps

- **sanskritdocuments.org** (`doc_veda/naasadiiya.html`): returned 406 to the client. A second fetch was blocked, and the fetch tool would not reproduce the page. Not used.
- **sacred-texts.com** (Griffith and the Sanskrit RV page): returned 403. Griffith was taken from en.wikisource instead. The Wayback route was not used.
- **Jamison–Brereton** (2014) is not freely available online and was not saved. Wilson (via L) and Griffith (G) are the translations on file.
- **No printed TB edition** or Sāyaṇa's TB commentary was checked, so the TB variants above are unverified. No printed RV (Max Müller and others) was read from page images; all RV witnesses are digital.
- Nirukta, Mahābhārata 12.343.8 and the Ṛgvidhāna 4.9.3 references (listed in W's notes) were not fetched.
