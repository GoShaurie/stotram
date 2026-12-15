# Text report: om-apavitrah-pavitro-va (full text = one verse, v1)

Retrieved 2026-12-15. The mantra is one anuṣṭubh śloka with a liturgical ॐ in front. In North Indian practice a पुनातु refrain is sometimes added (see below). The dataset has one verse, v1. `fulltext/text.txt` and `v1/text.txt` are identical, and both `sources/` folders hold the same excerpts. No dictionary entries were saved, because `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | ॐ | refrain |
|---|---|---|---|---|---|
| S | `shlokam-apavitra-pavitro` | translation | shlokam.org, with word meanings | yes | no |
| G | `greenmesg-om-apavitrah-pavitro-va` | translation | greenmesg.org, line by line | yes | no |
| D | `sanskritdocuments-durga-puja-sandhyopasana` | text | sanskritdocuments.org Durgā-pūjā, sandhyā mantras | yes | no |
| Gr1 | `gretil-garuda-purana-1-217` | text | Garuḍa P. 1.217.1–2 (Veṅkaṭeśvara text; GRETIL plus its Wikisource mirror, counted once) | no | no |
| Gr2 | `gretil-garuda-purana-2-47` | text | Garuḍa P. 2.47.52 (same edition) | no | no |
| C | `chaukhamba-garuda-purana` | text | Garuḍa P., Chaukhamba edition: Ācāra 209.1 and Pretakalpa 35.48 (archive.org OCR) | no | no |
| V | `gretil-visnudharma-105` | text | Viṣṇudharma 105.70, Grünendahl's critical edition | no | no |
| Vw | `wikisource-visnudharma-109` | text | Viṣṇudharma, vulgate e-text, ch. 109.70 | no | no |
| P | `wikisource-padma-purana-5-80` | text | Padma P., Pātāla 80.12 | no | no |
| B | `wikisource-brahmavaivarta-1-17` | text | Brahmavaivarta P., Brahma 17.17 | no | no |
| VM | `wikisource-viramitrodaya-shraddhaprakasha` | text | Vīramitrodaya, Śrāddhaprakāśa, quoted as from Kratu | no | no |
| H | `wikisource-haribhaktivilasa-3-47` | text | Haribhaktivilāsa 3.47 (Wikisource and wisdomlib) | no | no |
| M | `wikisource-mantramaharnava-3-2` | text | Mantramahārṇava, ritual manual | yes | no |
| Ś | `wikisource-adishankaracharya-pujavidhi` | text | Śaṅkara pūjā-vidhi, ritual manual | yes | no |
| A | `awgp-gayatri-upasana-pavitrikarana` | text | Gāyatrī Parivār pavitrīkaraṇa | yes | **yes** |
| K | `karmkandvidhi-pavitrikaran` | translation | karmakāṇḍa blog, Hindi meaning | yes | **yes** |
| Dr | `drikpanchang-holi-pavitrikarana` | translation | refrain only, ×3, with no verse | — | **yes** |
| Ve | `vedadhara-apavitrah-pavitro-va` | translation | popular page | no | no |
| Pj | `poojaaarti-pavitrikaran-mantra` | translation | popular page, corrupt | yes | no |
| — | `wikisource-vamana-purana-33` | text | Vāmana P. 33.6: a **Kurukṣetra** version of the verse | — | — |
| — | `advaita-l-apavitrah-hari-hara-versions` | commentary | leads: Śivadharma Īśāna version, Skanda parallel | — | — |

**Agreement (checked by script, ignoring spaces, daṇḍas and ॐ).** S, G, D, Gr1, B and H match the chosen text letter for letter. Ś and Ve differ only by a typo or by sandhi (see below).

## Chosen text (`text.txt`)

ॐ अपवित्रः पवित्रो वा सर्वावस्थां गतोऽपि वा ।
यः स्मरेत्पुण्डरीकाक्षं स बाह्याभ्यन्तरः शुचिः ॥

The text has two half-verse lines, with । after the first and ॥ after the second. Set `pada_count` to 2. The leading ॐ sits outside the meter, so set `meter_irregular` as for the other Om-opening texts (memory "Opening Om meter").

## Variants

**Pāda b (सर्वावस्थां गतोऽपि वा):**
- **सर्वावस्थां गतोऽपि वा**: S, G, D, Gr1, C (both places, after correcting the OCR), P, B, H, Ś, K. This is the majority reading and is **chosen**.
- **सर्वावस्थांगतोऽपि वा** or **सर्वावस्थाम्गतोऽपि**, written joined: A and Vw. It is the same words with different spacing.
- **सर्वावस्थाङ्गतोऽपि वा**, with the anusvāra turned into a nasal before ग: **no witness has it**. It is a correct sandhi spelling, but no source uses it, so it is not adopted.
- **सर्वावस्थगतो 'पि वा**, a compound meaning "gone into every state": V (Grünendahl's critical edition of the Viṣṇudharma). The meaning is the same and the meter still works. It is reported only.
- **गतोपि** (with no avagraha): Gr2 and Pj ("गतोपिवा"). It is an orthographic variant.
- **सर्वावस्था गतोऽपि**: VM. This is a print or transcription slip.

**Pāda c (यः स्मरेत्पुण्डरीकाक्षं):** Every Viṣṇu witness has पुण्डरीकाक्षं. The slips are P "पुंडीकाक्षं" (a dropped syllable), VM "पुण्डरीकाक्ष" (no anusvāra) and C's OCR "पुण्डरीकान्तं/-काक्तं". The adapted versions swap in another object: **कुरुक्षेत्रं** (Vāmana 33.6) and **देवमीशानं** (Śivadharma, according to the advaita-l post, not verified). S and G write स्मरेत्पुण्डरीकाक्षं joined. Ve, K and VM write it spaced. It is the same text either way.

**Pāda d (स बाह्याभ्यन्तरः शुचिः):**
- **स बाह्याभ्यन्तरः शुचिः**: S, G, D, Gr1, C, V, Vw, P, B, VM and H. This is **chosen**.
- **स बाह्याभ्यन्तरं शुचिः**: Gr2 only (Veṅkaṭeśvara 2.47.52). It is probably a misprint, because the Chaukhamba text of the same passage has -रः.
- **स बाह्याभ्यन्तरश्शुचिः**: Ve. This is southern sandhi, where ः before श् is written as श्श्. The words are the same.
- **सबाह्याभ्यंतरः**: M, written joined. That spelling would read as "together with outside and inside", but here it is only a spacing slip.
- **स बाह्याभ्यन्तर शुचिः** (with no visarga): A. **सः बाह्याभयन्तर शुचिः**: K. **स: बाह्यात् भ्यन्तर:**: Pj. **स बाह्याभन्तरः**: Ś. All four are popular corruptions.

**ॐ.** No purāṇa, the Viṣṇudharma, the Vīramitrodaya or the Haribhaktivilāsa has it. Ritual manuals and popular pages add it (M, Ś, D, A, K, S, G, Pj). Keep it, as the liturgical form, outside the meter.

**The refrain पुण्डरीकाक्षः पुनातु.** It is **not part of the śloka**. No ancient or digest source has it. The Sanskrit Wikisource search for "पुण्डरीकाक्षः पुनातु" found no ritual or purāṇic hit. S, G, D, M and Ś do not have it. It is a North Indian liturgical addition, attested in two forms:
- **ॐ पुनातु पुण्डरीकाक्षः पुनातु पुण्डरीकाक्षः पुनातु**: A (Gāyatrī Parivār; the page's first पुण्डरीकाक्षः is misspelled "पण्डरीकाक्षः").
- **पुण्डरीकाक्षः पुनातु । ॐ पुण्डरीकाक्षः पुनातु ॥**: K. **ॐ पुण्डरीकाक्षः पुनातु ×3**: Dr, said on its own while sprinkling.

I found no "श्री पुण्डरीकाक्ष पुनातु" form, and none in the vocative. Grammatically पुण्डरीकाक्षः पुनातु means "may Puṇḍarīkākṣa purify (me)": a nominative subject with the 3rd-person imperative of पू.

## Where the verse occurs (verified vs claimed)

**Verified from texts fetched and quoted in `sources/`:**
1. **Garuḍa Purāṇa 1.217.1–2** (Ācārakāṇḍa; Chaukhamba numbering **209.1**). Brahmā speaks: "अथ सन्ध्याविधं वक्ष्ये द्विजातीनां समासतः", and the verse follows at once, before the Gāyatrī viniyoga and nyāsa. This places it at the start of **sandhyā**. It is the strongest ritual locus.
2. **Garuḍa Purāṇa 2.47.52** (Pretakalpa; Chaukhamba **35.48**). The verse closes the Pretakalpa as a benediction, next to the Viṣṇu-maṅgala verses and "सर्वेषां मङ्गलं भूयात्…". It is the same Chaukhamba page as the Garuḍa locus of sarve-bhavantu.
3. **Padma Purāṇa, Pātālakhaṇḍa 80.12**. Śiva tells Pārvatī about the power of Hari's name in the Kali age. This is the citation in Wikipedia and wisdomlib.
4. **Brahmavaivarta Purāṇa, Brahmakhaṇḍa 17.17**. Brahmā speaks it. The next verse (17.18) says that remembering Viṣṇu at the beginning, middle or end of a rite makes the Vedic rite complete, which is the rationale for reciting it before rituals.
5. **Viṣṇudharma 105.70** (Grünendahl; ch. 109.70 in the Wikisource vulgate). Śaunaka tells Śatānīka about the Kali age. Verse 71 has the parallel "यद्यप्युपहतः पापैः… तथापि संस्मरन् विष्णुं स बाह्याभ्यन्तरः शुचिः".
6. **Vīramitrodaya, Śrāddhaprakāśa** (Mitramiśra, 17th c.). It quotes the verse as **"तथा चाह क्रतुः"**, a smṛti of the sage Kratu. Before śrāddha one performs "पुण्डरीकाक्षस्मरण" to remove impurity one is not aware of.
7. **Haribhaktivilāsa 3.47** (16th c.). It is quoted "गारुडे श्रीनारदोक्तौ, विष्णुधर्मे च पुलस्त्योक्तौ" in the purity chapter, after the teaching that the mental bath (meditating on Viṣṇu) is the highest bath. Verse 3.48 is a variant of Viṣṇudharma 105.71. Its speaker attributions (Nārada, Pulastya) do not match the e-texts above.
8. **Vāmana Purāṇa 33.6** has the same frame with **कुरुक्षेत्रं** in place of पुण्डरीकाक्षं. That makes it a tīrtha adaptation, not our verse.

**Claimed, not verified:**
- "Vāmana Purāṇa 33" for the Puṇḍarīkākṣa form: Śabdakalpadruma s.v. पीतकदली, seen only as a Wikisource search snippet. The Wikisource Vāmana has Kurukṣetra.
- Śabdakalpadruma (s.v. अन्यदा, वासिः) and Vācaspatyam (s.v. अपवित्र) cite it simply as "इति स्मृतिः". These were seen only as search snippets.
- The Śivadharma Īśāna version and the Skanda (Revā-khaṇḍa 177.13) parallel come from the advaita-l post only.
- The Bhagavad Gītā 9.30 attribution on thedivineindia.com is wrong (from a search snippet; not fetched).
- Prabhupāda's "Garuḍa Purāṇa" attribution (vedabase transcripts, from a search) is consistent with items 1–2.
- Śiva Saṃhitā 4.33 ("…खेचरी यस्य शुद्धा तु स शुद्धो…") and Bhaviṣya pañcākṣara versions ("…महापातकयुक्तो वा मन्त्रस्यास्य जपे…") reuse the first line only. They were seen as Wikisource search snippets and not saved.

**For the site (ancient-only citations).** Cite the Garuḍa Purāṇa (sandhyā chapter, 1.217 / Ācārakāṇḍa), the Padma Purāṇa (Pātāla 80.12), the Brahmavaivarta (Brahma 17.17) and the Viṣṇudharma. The Vīramitrodaya and Haribhaktivilāsa are later digests. Use them for context in the data only.

## Context of use

- **Ritual slot.** The verse opens sandhyā (Garuḍa) and comes at the start of śrāddha (Vīramitrodaya). In pūjā manuals it is the first act: water is sprinkled on oneself, the seat and the pūjā materials (प्रोक्षण / पवित्रीकरण), and then come āsana-śuddhi ("पृथ्वि त्वया धृता…") and ācamana with केशवाय नमः… (D, M, Ś, A). A and Pj give the gesture: water held in the left palm and covered with the right (A), or held in the right hand (K, Pj), then sprinkled on the head and body.
- **Puṇḍarīkākṣa.** "Lotus-eyed" is a name of Viṣṇu: पुण्डरीक is a lotus, especially a white one, and अक्ष (at the end of a compound) means eye (S, G). Gr2 has मङ्गलं पुण्डरीकाक्षो just before the verse.
- **बाह्याभ्यन्तरः.** "Outer and inner" (S). Ve glosses बाह्य as bodily or outer purity and अभ्यन्तर as purity of mind. K adds the votive sense of the refrain: "पुण्डरीकाक्ष भगवान मुझे भी पवित्र करें".

## Chandas: anuṣṭubh (śloka), all pathyā

- a अपवित्रः पवित्रो वा: L L G G | L G G G. Syllables 5–7 are L G G (pathyā). The syllables वि before त्र are heavy.
- b सर्वावस्थां गतोऽपि वा: 5–7 are L G L (pathyā).
- c यः स्मरेत्पुण्डरीकाक्षं: 5–7 are L G G (pathyā).
- d स बाह्याभ्यन्तरः शुचिः: 5–7 are L G L (pathyā).
- The opening ॐ and any refrain fall outside the meter.

## Gaps

- wisdomlib Padma 5.80.12 returned a 403. Padma was checked on Wikisource instead.
- GRETIL has no Padma, Vāmana, Brahmavaivarta or Skanda e-text at the URLs I tried (404). Those were checked on Wikisource, whose editions are not stated on the pages.
- The Chaukhamba Garuḍa is OCR. Readings are reconstructions, so check them against the scans (ch. 209, p. ३०८; Pretakalpa leaf n435).
- Ve and the AWGP excerpt came partly through the fetch tool (Ve's meaning is partly paraphrased). The AWGP Devanagari was taken from raw HTML.
- No sanskritdocuments stotra page devoted to this verse was found. D is a pūjā page.
- Śivadharma and Kratu-smṛti editions were not consulted.
