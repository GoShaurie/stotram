# Viṣṇu Sahasranāma: whole-text report

Research pass of 2026-12-05. Chosen text: `fulltext/text.txt`; one folder per verse `v1`–`v170` (text.txt + text-report.md); per-verse source excerpts for batch 1 (`v1`–`v39`). Witness texts are in `fulltext/sources/`.

## 1. Witnesses and sigla

| siglum | source id | what it is | how read |
|---|---|---|---|
| W | wikisource-vishnu-sahasranama-stotram | Sanskrit Wikisource stotra page, converted from the sanskritdocuments.org ITRANS file: the popular South Indian recitation (invocations, MBh 1–13, ṛṣi verses, prose nyāsa, 7 dhyāna, 107 ślokas + वनमाली, phalaśruti, closing verses) | full text |
| SK | swami-krishnananda-vishnu-sahasranama | swami-krishnananda.org, 6 pages, Devanagari + IAST + English, name-by-name meanings numbered 1–1000 | full text |
| N | stotranidhi-vishnu-sahasranama | Stotra Nidhi Telugu PDF (archive.org) | archive.org OCR, transliterated with Vidyut; checked at every variant point and for batch 1 line by line |
| G | gita-press-vishnu-sahasranama-hindi | Gita Press booklet with Hindi translation and Hindi name meanings (Śaṅkara's division). Text: P6, D5, MBh 1–142 only | pp. 3–17 (to MBh 26) on the page images; the rest at variant points through OCR |
| A | sastry-1927-vishnu-sahasranama-shankara-bhashya | R. A. Sastry 1927, English translation of Śaṅkara's bhāṣya, with Sanskrit appendix (MBh 1–142 with running name counts; dhyāna D1–D3) | Ambuda transcription, full |
| C | mbh-critical-edition-13-135 | BORI critical edition 13.135 (GRETIL), with star passages *631–*640 | full |
| K | mbh-kumbhakonam-13-254 | Kumbhakonam edition (Southern recension) 13.254 on sa.wikisource, with footnotes | full |
| GB | gita-press-vishnu-sahasranama-shankara-bhashya | Gita Press Śāṅkarabhāṣya with Hindi | OCR, only for the bhāṣya's lemmas at MBh 26, 100, 115, 142 |

W, SK and N are three independent web/print editions of the same popular (South Indian) form; G and A are the North Indian / Śaṅkara line; C and K are the epic itself. Independence: W and sanskritdocuments are one witness (W is a conversion of it), so sanskritdocuments is not counted separately.

## 2. Not fetched / not used

- sanskritdocuments.org: the page forbids copying and AI ingestion; WebFetch refused it and curl got a mod_security block. Covered by W, which is a conversion of the same file.
- vignanam.org and stotranidhi.com web pages: JavaScript challenge. N is read from the archived PDF's OCR instead.
- krishnakosh (Gita Press Mahābhārata, ch. 149): HTTP 522. The vulgate numbering 13.149.n is taken from G/A, which print the same 142 verses.
- GRETIL Upaniṣad and Ṛgveda directories: HTTP 403, so Śaṅkara's Upaniṣad citations (e.g. Muṇḍaka, Puruṣasūkta) are not saved as primary passages. Bhagavad Gītā citations are saved from GRETIL mbh_06 (BhG = MBh 6.23–40 CE).
- G's Hindi translation was not transcribed into the per-verse excerpts (page images only); the English of SK and A serves as the modern word-by-word translation.
- Project Gutenberg #9000 (amateur transliteration) used only as an aside, not as a witness.

## 3. Numbering decision and recommendations

One continuous numbering v1–v170, in recitation order:

| keys | v | count | kind | content |
|---|---|---|---|---|
| P1–P6 | v1–v6 | 6 | verse | invocations (शुक्लाम्बरधरं … यस्य स्मरणमात्रेण) |
| M1–M13 | v7–v19 | 13 | verse | MBh frame: Vaiśampāyana, Yudhiṣṭhira's six questions, Bhīṣma's reply |
| R1–R3 | v20–v22 | 3 | verse | ṛṣi/viniyoga verses (ऋषिर्नाम्नां, अमृतांशूद्भवो, विष्णुं जिष्णुं); CE *632, *633 |
| D1–D7 | v23–v29 | 7 | dhyana | dhyāna verses (क्षीरोदन्वत्, भूः पादौ, शान्ताकारं, मेघश्यामं, नमः समस्त, सशङ्खचक्रं, छायायां) |
| M14–M120 | v30–v136 | 107 | verse | the 1000 names |
| X1 | v137 | 1 | verse | वनमाली गदी शार्ङ्गी … (popular South Indian addition; not in MBh, G, A) |
| M121–M142 | v138–v159 | 22 | phalashruti | MBh phalaśruti |
| U1–U11 | v160–v170 | 11 | phalashruti | closing verses (Arjuna/Bhagavān/Vyāsa/Pārvatī–Īśvara dialogue, नमोऽस्त्वनन्ताय, etc.) |

Totals: **verse 130, dhyana 7, phalashruti 33 = 170.**

- **Prose nyāsa left out.** The pūrvanyāsa (अस्य श्रीविष्णोर्दिव्यसहस्रनामस्तोत्रमहामन्त्रस्य …), aṅganyāsa/karanyāsa and the dig-bandha are prose (no meter), absent from MBh (C, K), G and A. Recommendation: omit from the verse list; mention in the About text.
- Also left out of verse text: the prose line ॐ नमो विष्णवे प्रभविष्णवे after P6, the line ॥ हरिः ॐ ॥ / ॐ before M14, and the per-śloka refrain "ॐ नम इति" except at the end of the names: v136 keeps a third line **सर्वप्रहरणायुध ॐ नम इति ॥** (G, W, SK print it; it closes the thousand).
- R1–R3, X1, U1–U11 are kept because they are part of the commonly recited text, but they are marked as not MBh (vulgate). R1–R2 are K 13.254.14–15 and CE appendix *632; U1–U3, U6 are K 145–148; U3, U5 appear in CE appendix *636/*637.
- Speaker lines (वैशम्पायन उवाच, युधिष्ठिर उवाच, भीष्म उवाच, अर्जुन उवाच, श्रीभगवानुवाच, व्यास उवाच, पार्वत्युवाच, ईश्वर उवाच) are not in text.txt; they are noted in each verse report.
- D7 (छायायां पारिजातस्य …) is two anuṣṭubh ślokas printed as one dhyāna verse: 4 half-lines, needs `pada_count` handling.
- Mapping: the vulgate 13.149.n = CE 13.135.n for all 142 verses; Kumbhakonam 13.254 = n for 1–13, n+2 for 14–142 (R1, R2 are K 14–15).

## 5. Meter

- Anuṣṭubh (śloka) for P1–P6, M1–M142, R1–R3, D5, D7, X1, U1–U5, U7–U9. 276 half-lines are pathyā; the rest are permitted vipulā forms (na-, bha-, ma-, ra-vipulā). Two hypermetric half-lines (9-syllable odd pāda): **M67 (v83)** and **M105 (v121)**, both as transmitted in all witnesses (names cannot be altered).
- **Non-anuṣṭubh dhyāna verses:** D1 (v23) and D2 (v24) **sragdharā**; D3 (v25) **mandākrāntā**; D4 (v26) **śālinī**; D6 (v28) **vaṃśastha**.
- Closing verses: U6 (v165) vaṃśastha (pāda d with कोटि is one syllable short of a clean scan; C's कोटी scans); U10 (v169) and U11 (v170) upajāti (indravajrā/upendravajrā).

## 6. Attribution and phalaśruti

- Composed by **Vyāsa** (W/SK/N R1 ऋषिर्नाम्नां सहस्रस्य वेदव्यासो महामुनिः; MBh 141 व्यासेन कीर्तितम्). Spoken by **Bhīṣma to Yudhiṣṭhira** on the bed of arrows; frame narrator **Vaiśampāyana** (to Janamejaya). Mahābhārata, Anuśāsanaparvan, Dānadharma: vulgate 13.149, CE 13.135.
- Phalaśruti: **v138–v159** (MBh 121–142, Bhīṣma's) and **v160–v170** (U1–U11, later closing verses: Arjuna/Bhagavān v160–161, Vyāsa v162, Pārvatī–Īśvara v163–164, then v165–v170).

## 7. Sense-changing variants (chosen reading first)

| v | MBh | chosen | variant (witnesses) | effect |
|---|---|---|---|---|
| v24 | D2 | वास्तेयमब्धिः (W A N) | वासो यमब्धिः (SK) | "whose abdomen is the ocean" vs "whose garment is the ocean" |
| v25 | D3 | योगिभिर्ध्यानगम्यं (W SK N) | योगिहृद्ध्यानगम्यं (A); A also notes विश्वाकारं for विश्वाधारं | reached by yogins' meditation vs by meditation in yogins' hearts |
| v28 | D6 | कौस्तुभश्रियं (W N) | शोभिकौस्तुभं (SK) | slight wording of the Kaustubha phrase |
| v42 | 26 | शाश्वतस्थाणुः (SK G N; GB; A's count) | शाश्वतः स्थाणुः (W C K, A's printed text) | name division (1 vs 2 names); chosen for Śaṅkara against 4–3 |
| v61 | 45 | पावनोऽनलः (W SK A K G N) | पावनोऽनिलः (C) | fire vs wind |
| v71 | 55 | परमस्पष्टः (W SK A K G N) | परमः स्पष्टः (C) | name division |
| v75 | 59 | स्थावरस्थाणुः (W SK A G N) | स्थावरः स्थाणुः (C K) | name division |
| v96 | 80 | शाश्वतस्थिरः (W SK A G N) | शाश्वतः स्थिरः (C K) | name division |
| v98 | 82 | शौरिः शूरजनेश्वरः (W SK A K G) | शूरः शौरिर्जनेश्वरः (C) | name division/order |
| v116 | 100 | पावनोऽनिलः (W SK G N); अमृताशः (SK G, GB lemma, A's English) | पवनोऽनिलः (A C K); अमृतांशः (W C K N, A's printed text) | "drinker of nectar" vs "nectar-rayed (moon)"; chosen for Śaṅkara against 4–3 |
| v124 | 108 | नैकजः (W SK G N; A's English) | नैकदः (C K, A's printed text) | "born in many forms" vs "giver of many" |
| v131 | 115 | आधारनिलयोऽधाता (W SK G N; Śaṅkara) | आधारनिलयो धाता (C K, A's printed text) | "having no supporter/creator" vs "the supporter" |
| v132 | 116 | प्राणभृत् (W SK A K G N) | प्राणकृत् (C) | sustainer vs maker of breath |
| v143 | 126 | ज्ञातिप्राधान्यम् (W SK C K G) | याति प्राधान्यम् (A; a K footnote) | pre-eminence among kin vs "goes to pre-eminence" |
| v159 | 142 | प्रभवाप्ययम् (G A C K; GB) | प्रभुमव्ययम् (W SK N) | origin and dissolution of the world vs imperishable lord |
| v162 | U3 | वासितं भुवनत्रयम् (W SK N) | वासितं ते जगत्त्रयम् (C K) | "the three worlds" vs "your three worlds"; speaker Vyāsa (W SK N) vs Arjuna (C) |
| v169 | U10 | भवन्तु (W N) | भवन्ति (SK) | wish vs statement |

Full detail with witnesses per verse: section 8 and each `v<n>/text-report.md`.


## 4. Numbering table (all 170 verses)

| v | key | kind | section / traditional no. | Mahābhārata | Śaṅkara names | meter |
|---|---|---|---|---|---|---|
| v1 | P1 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 1 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v2 | P2 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 2 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v3 | P3 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 3 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v4 | P4 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 4 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v5 | P5 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 5 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v6 | P6 | verse | pūrvabhāga, invocatory verse; pūrvabhāga 6 (W/SK/N numbering) | not in the Mahābhārata (later invocatory verse) |  | anuṣṭubh |
| v7 | M1 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 7 (W/SK/N); 1 (G, A, MBh) | 13.149.1; CE 13.135.1; Kumbhakonam 13.254.1 |  | anuṣṭubh |
| v8 | M2 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 8 (W/SK/N); 2 (G, A, MBh) | 13.149.2; CE 13.135.2; Kumbhakonam 13.254.2 |  | anuṣṭubh |
| v9 | M3 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 9 (W/SK/N); 3 (G, A, MBh) | 13.149.3; CE 13.135.3; Kumbhakonam 13.254.3 |  | anuṣṭubh |
| v10 | M4 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 10 (W/SK/N); 4 (G, A, MBh) | 13.149.4; CE 13.135.4; Kumbhakonam 13.254.4 |  | anuṣṭubh |
| v11 | M5 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 11 (W/SK/N); 5 (G, A, MBh) | 13.149.5; CE 13.135.5; Kumbhakonam 13.254.5 |  | anuṣṭubh |
| v12 | M6 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 12 (W/SK/N); 6 (G, A, MBh) | 13.149.6; CE 13.135.6; Kumbhakonam 13.254.6 |  | anuṣṭubh |
| v13 | M7 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 13 (W/SK/N); 7 (G, A, MBh) | 13.149.7; CE 13.135.7; Kumbhakonam 13.254.7 |  | anuṣṭubh |
| v14 | M8 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 14 (W/SK/N); 8 (G, A, MBh) | 13.149.8; CE 13.135.8; Kumbhakonam 13.254.8 |  | anuṣṭubh |
| v15 | M9 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 15 (W/SK/N); 9 (G, A, MBh) | 13.149.9; CE 13.135.9; Kumbhakonam 13.254.9 |  | anuṣṭubh |
| v16 | M10 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 16 (W/SK/N); 10 (G, A, MBh) | 13.149.10; CE 13.135.10; Kumbhakonam 13.254.10 |  | anuṣṭubh |
| v17 | M11 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 17 (W/SK/N); 11 (G, A, MBh) | 13.149.11; CE 13.135.11; Kumbhakonam 13.254.11 |  | anuṣṭubh |
| v18 | M12 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 18 (W/SK/N); 12 (G, A, MBh) | 13.149.12; CE 13.135.12; Kumbhakonam 13.254.12 |  | anuṣṭubh |
| v19 | M13 | verse | pūrvabhāga, Mahābhārata frame (questions and Bhīṣma's reply); pūrvabhāga 19 (W/SK/N); 13 (G, A, MBh) | 13.149.13; CE 13.135.13; Kumbhakonam 13.254.13 |  | anuṣṭubh |
| v20 | R1 | verse | pūrvabhāga, ṛṣi-chandas-devatā verses (viniyoga in verse); pūrvabhāga 20 (W/SK/N) | CE 13.135 appendix passage *632 lines 1–2 (inserted after 13.135.13 in some manuscripts); Kumbhakonam 13.254.14; not in the vulgate text of G and A |  | anuṣṭubh |
| v21 | R2 | verse | pūrvabhāga, ṛṣi-chandas-devatā verses (viniyoga in verse); pūrvabhāga 21 (W/SK/N) | CE 13.135 appendix passage *632 lines 3–4; Kumbhakonam 13.254.15; not in the vulgate text of G and A |  | anuṣṭubh |
| v22 | R3 | verse | pūrvabhāga, ṛṣi-chandas-devatā verses (viniyoga in verse); pūrvabhāga 22 (W/SK/N) | CE 13.135 appendix passage *633; not in Kumbhakonam; not in the vulgate text of G and A |  | anuṣṭubh |
| v23 | D1 | dhyana | dhyāna; dhyāna 1 (W/SK/N order) | not in the Mahābhārata |  | sragdharā |
| v24 | D2 | dhyana | dhyāna; dhyāna 2 (W/SK/N order) | not in the Mahābhārata |  | sragdharā |
| v25 | D3 | dhyana | dhyāna; dhyāna 3 (W/SK/N order) | not in the Mahābhārata |  | mandākrāntā |
| v26 | D4 | dhyana | dhyāna; dhyāna 4 (W/SK/N order) | not in the Mahābhārata |  | śālinī |
| v27 | D5 | dhyana | dhyāna; dhyāna 5 (W/SK/N order) | not in the Mahābhārata |  | anuṣṭubh |
| v28 | D6 | dhyana | dhyāna; dhyāna 6 (W/SK/N order) | not in the Mahābhārata |  | vaṃśastha |
| v29 | D7 | dhyana | dhyāna; dhyāna 7 (W/SK/N order) | not in the Mahābhārata |  | anuṣṭubh |
| v30 | M14 | verse | the thousand names; name-śloka 1 (W/SK/N); 14 (G, A, MBh) | 13.149.14; CE 13.135.14; Kumbhakonam 13.254.16 | 1–9 (9) | anuṣṭubh |
| v31 | M15 | verse | the thousand names; name-śloka 2 (W/SK/N); 15 (G, A, MBh) | 13.149.15; CE 13.135.15; Kumbhakonam 13.254.17 | 10–17 (8) | anuṣṭubh |
| v32 | M16 | verse | the thousand names; name-śloka 3 (W/SK/N); 16 (G, A, MBh) | 13.149.16; CE 13.135.16; Kumbhakonam 13.254.18 | 18–24 (7) | anuṣṭubh |
| v33 | M17 | verse | the thousand names; name-śloka 4 (W/SK/N); 17 (G, A, MBh) | 13.149.17; CE 13.135.17; Kumbhakonam 13.254.19 | 25–37 (13) | anuṣṭubh |
| v34 | M18 | verse | the thousand names; name-śloka 5 (W/SK/N); 18 (G, A, MBh) | 13.149.18; CE 13.135.18; Kumbhakonam 13.254.20 | 38–46 (9) | anuṣṭubh |
| v35 | M19 | verse | the thousand names; name-śloka 6 (W/SK/N); 19 (G, A, MBh) | 13.149.19; CE 13.135.19; Kumbhakonam 13.254.21 | 47–55 (9) | anuṣṭubh |
| v36 | M20 | verse | the thousand names; name-śloka 7 (W/SK/N); 20 (G, A, MBh) | 13.149.20; CE 13.135.20; Kumbhakonam 13.254.22 | 56–64 (9) | anuṣṭubh |
| v37 | M21 | verse | the thousand names; name-śloka 8 (W/SK/N); 21 (G, A, MBh) | 13.149.21; CE 13.135.21; Kumbhakonam 13.254.23 | 65–73 (9) | anuṣṭubh |
| v38 | M22 | verse | the thousand names; name-śloka 9 (W/SK/N); 22 (G, A, MBh) | 13.149.22; CE 13.135.22; Kumbhakonam 13.254.24 | 74–84 (11) | anuṣṭubh |
| v39 | M23 | verse | the thousand names; name-śloka 10 (W/SK/N); 23 (G, A, MBh) | 13.149.23; CE 13.135.23; Kumbhakonam 13.254.25 | 85–94 (10) | anuṣṭubh |
| v40 | M24 | verse | the thousand names; name-śloka 11 (W/SK/N); 24 (G, A, MBh) | 13.149.24; CE 13.135.24; Kumbhakonam 13.254.26 | 95–103 (9) | anuṣṭubh |
| v41 | M25 | verse | the thousand names; name-śloka 12 (W/SK/N); 25 (G, A, MBh) | 13.149.25; CE 13.135.25; Kumbhakonam 13.254.27 | 104–113 (10) | anuṣṭubh |
| v42 | M26 | verse | the thousand names; name-śloka 13 (W/SK/N); 26 (G, A, MBh) | 13.149.26; CE 13.135.26; Kumbhakonam 13.254.28 | 114–122 (9) | anuṣṭubh |
| v43 | M27 | verse | the thousand names; name-śloka 14 (W/SK/N); 27 (G, A, MBh) | 13.149.27; CE 13.135.27; Kumbhakonam 13.254.29 | 123–132 (10) | anuṣṭubh |
| v44 | M28 | verse | the thousand names; name-śloka 15 (W/SK/N); 28 (G, A, MBh) | 13.149.28; CE 13.135.28; Kumbhakonam 13.254.30 | 133–140 (8) | anuṣṭubh |
| v45 | M29 | verse | the thousand names; name-śloka 16 (W/SK/N); 29 (G, A, MBh) | 13.149.29; CE 13.135.29; Kumbhakonam 13.254.31 | 141–150 (10) | anuṣṭubh |
| v46 | M30 | verse | the thousand names; name-śloka 17 (W/SK/N); 30 (G, A, MBh) | 13.149.30; CE 13.135.30; Kumbhakonam 13.254.32 | 151–162 (12) | anuṣṭubh |
| v47 | M31 | verse | the thousand names; name-śloka 18 (W/SK/N); 31 (G, A, MBh) | 13.149.31; CE 13.135.31; Kumbhakonam 13.254.33 | 163–172 (10) | anuṣṭubh |
| v48 | M32 | verse | the thousand names; name-śloka 19 (W/SK/N); 32 (G, A, MBh) | 13.149.32; CE 13.135.32; Kumbhakonam 13.254.34 | 173–180 (8) | anuṣṭubh |
| v49 | M33 | verse | the thousand names; name-śloka 20 (W/SK/N); 33 (G, A, MBh) | 13.149.33; CE 13.135.33; Kumbhakonam 13.254.35 | 181–188 (8) | anuṣṭubh |
| v50 | M34 | verse | the thousand names; name-śloka 21 (W/SK/N); 34 (G, A, MBh) | 13.149.34; CE 13.135.34; Kumbhakonam 13.254.36 | 189–197 (9) | anuṣṭubh |
| v51 | M35 | verse | the thousand names; name-śloka 22 (W/SK/N); 35 (G, A, MBh) | 13.149.35; CE 13.135.35; Kumbhakonam 13.254.37 | 198–208 (11) | anuṣṭubh |
| v52 | M36 | verse | the thousand names; name-śloka 23 (W/SK/N); 36 (G, A, MBh) | 13.149.36; CE 13.135.36; Kumbhakonam 13.254.38 | 209–217 (9) | anuṣṭubh |
| v53 | M37 | verse | the thousand names; name-śloka 24 (W/SK/N); 37 (G, A, MBh) | 13.149.37; CE 13.135.37; Kumbhakonam 13.254.39 | 218–227 (10) | anuṣṭubh |
| v54 | M38 | verse | the thousand names; name-śloka 25 (W/SK/N); 38 (G, A, MBh) | 13.149.38; CE 13.135.38; Kumbhakonam 13.254.40 | 228–235 (8) | anuṣṭubh |
| v55 | M39 | verse | the thousand names; name-śloka 26 (W/SK/N); 39 (G, A, MBh) | 13.149.39; CE 13.135.39; Kumbhakonam 13.254.41 | 236–246 (11) | anuṣṭubh |
| v56 | M40 | verse | the thousand names; name-śloka 27 (W/SK/N); 40 (G, A, MBh) | 13.149.40; CE 13.135.40; Kumbhakonam 13.254.42 | 247–255 (9) | anuṣṭubh |
| v57 | M41 | verse | the thousand names; name-śloka 28 (W/SK/N); 41 (G, A, MBh) | 13.149.41; CE 13.135.41; Kumbhakonam 13.254.43 | 256–264 (9) | anuṣṭubh |
| v58 | M42 | verse | the thousand names; name-śloka 29 (W/SK/N); 42 (G, A, MBh) | 13.149.42; CE 13.135.42; Kumbhakonam 13.254.44 | 265–274 (10) | anuṣṭubh |
| v59 | M43 | verse | the thousand names; name-śloka 30 (W/SK/N); 43 (G, A, MBh) | 13.149.43; CE 13.135.43; Kumbhakonam 13.254.45 | 275–282 (8) | anuṣṭubh |
| v60 | M44 | verse | the thousand names; name-śloka 31 (W/SK/N); 44 (G, A, MBh) | 13.149.44; CE 13.135.44; Kumbhakonam 13.254.46 | 283–289 (7) | anuṣṭubh |
| v61 | M45 | verse | the thousand names; name-śloka 32 (W/SK/N); 45 (G, A, MBh) | 13.149.45; CE 13.135.45; Kumbhakonam 13.254.47 | 290–299 (10) | anuṣṭubh |
| v62 | M46 | verse | the thousand names; name-śloka 33 (W/SK/N); 46 (G, A, MBh) | 13.149.46; CE 13.135.46; Kumbhakonam 13.254.48 | 300–307 (8) | anuṣṭubh |
| v63 | M47 | verse | the thousand names; name-śloka 34 (W/SK/N); 47 (G, A, MBh) | 13.149.47; CE 13.135.47; Kumbhakonam 13.254.49 | 308–317 (10) | anuṣṭubh |
| v64 | M48 | verse | the thousand names; name-śloka 35 (W/SK/N); 48 (G, A, MBh) | 13.149.48; CE 13.135.48; Kumbhakonam 13.254.50 | 318–326 (9) | anuṣṭubh |
| v65 | M49 | verse | the thousand names; name-śloka 36 (W/SK/N); 49 (G, A, MBh) | 13.149.49; CE 13.135.49; Kumbhakonam 13.254.51 | 327–335 (9) | anuṣṭubh |
| v66 | M50 | verse | the thousand names; name-śloka 37 (W/SK/N); 50 (G, A, MBh) | 13.149.50; CE 13.135.50; Kumbhakonam 13.254.52 | 336–345 (10) | anuṣṭubh |
| v67 | M51 | verse | the thousand names; name-śloka 38 (W/SK/N); 51 (G, A, MBh) | 13.149.51; CE 13.135.51; Kumbhakonam 13.254.53 | 346–354 (9) | anuṣṭubh |
| v68 | M52 | verse | the thousand names; name-śloka 39 (W/SK/N); 52 (G, A, MBh) | 13.149.52; CE 13.135.52; Kumbhakonam 13.254.54 | 355–362 (8) | anuṣṭubh |
| v69 | M53 | verse | the thousand names; name-śloka 40 (W/SK/N); 53 (G, A, MBh) | 13.149.53; CE 13.135.53; Kumbhakonam 13.254.55 | 363–372 (10) | anuṣṭubh |
| v70 | M54 | verse | the thousand names; name-śloka 41 (W/SK/N); 54 (G, A, MBh) | 13.149.54; CE 13.135.54; Kumbhakonam 13.254.56 | 373–383 (11) | anuṣṭubh |
| v71 | M55 | verse | the thousand names; name-śloka 42 (W/SK/N); 55 (G, A, MBh) | 13.149.55; CE 13.135.55; Kumbhakonam 13.254.57 | 384–393 (10) | anuṣṭubh |
| v72 | M56 | verse | the thousand names; name-śloka 43 (W/SK/N); 56 (G, A, MBh) | 13.149.56; CE 13.135.56; Kumbhakonam 13.254.58 | 394–404 (11) | anuṣṭubh |
| v73 | M57 | verse | the thousand names; name-śloka 44 (W/SK/N); 57 (G, A, MBh) | 13.149.57; CE 13.135.57; Kumbhakonam 13.254.59 | 405–415 (11) | anuṣṭubh |
| v74 | M58 | verse | the thousand names; name-śloka 45 (W/SK/N); 58 (G, A, MBh) | 13.149.58; CE 13.135.58; Kumbhakonam 13.254.60 | 416–425 (10) | anuṣṭubh |
| v75 | M59 | verse | the thousand names; name-śloka 46 (W/SK/N); 59 (G, A, MBh) | 13.149.59; CE 13.135.59; Kumbhakonam 13.254.61 | 426–434 (9) | anuṣṭubh |
| v76 | M60 | verse | the thousand names; name-śloka 47 (W/SK/N); 60 (G, A, MBh) | 13.149.60; CE 13.135.60; Kumbhakonam 13.254.62 | 435–444 (10) | anuṣṭubh |
| v77 | M61 | verse | the thousand names; name-śloka 48 (W/SK/N); 61 (G, A, MBh) | 13.149.61; CE 13.135.61; Kumbhakonam 13.254.63 | 445–454 (10) | anuṣṭubh |
| v78 | M62 | verse | the thousand names; name-śloka 49 (W/SK/N); 62 (G, A, MBh) | 13.149.62; CE 13.135.62; Kumbhakonam 13.254.64 | 455–464 (10) | anuṣṭubh |
| v79 | M63 | verse | the thousand names; name-śloka 50 (W/SK/N); 63 (G, A, MBh) | 13.149.63; CE 13.135.63; Kumbhakonam 13.254.65 | 465–474 (10) | anuṣṭubh |
| v80 | M64 | verse | the thousand names; name-śloka 51 (W/SK/N); 64 (G, A, MBh) | 13.149.64; CE 13.135.64; Kumbhakonam 13.254.66 | 475–485 (11) | anuṣṭubh |
| v81 | M65 | verse | the thousand names; name-śloka 52 (W/SK/N); 65 (G, A, MBh) | 13.149.65; CE 13.135.65; Kumbhakonam 13.254.67 | 486–493 (8) | anuṣṭubh |
| v82 | M66 | verse | the thousand names; name-śloka 53 (W/SK/N); 66 (G, A, MBh) | 13.149.66; CE 13.135.66; Kumbhakonam 13.254.68 | 494–502 (9) | anuṣṭubh |
| v83 | M67 | verse | the thousand names; name-śloka 54 (W/SK/N); 67 (G, A, MBh) | 13.149.67; CE 13.135.67; Kumbhakonam 13.254.69 | 503–512 (10) | anuṣṭubh (9-syllable pāda a/c) |
| v84 | M68 | verse | the thousand names; name-śloka 55 (W/SK/N); 68 (G, A, MBh) | 13.149.68; CE 13.135.68; Kumbhakonam 13.254.70 | 513–520 (8) | anuṣṭubh |
| v85 | M69 | verse | the thousand names; name-śloka 56 (W/SK/N); 69 (G, A, MBh) | 13.149.69; CE 13.135.69; Kumbhakonam 13.254.71 | 521–530 (10) | anuṣṭubh |
| v86 | M70 | verse | the thousand names; name-śloka 57 (W/SK/N); 70 (G, A, MBh) | 13.149.70; CE 13.135.70; Kumbhakonam 13.254.72 | 531–537 (7) | anuṣṭubh |
| v87 | M71 | verse | the thousand names; name-śloka 58 (W/SK/N); 71 (G, A, MBh) | 13.149.71; CE 13.135.71; Kumbhakonam 13.254.73 | 538–546 (9) | anuṣṭubh |
| v88 | M72 | verse | the thousand names; name-śloka 59 (W/SK/N); 72 (G, A, MBh) | 13.149.72; CE 13.135.72; Kumbhakonam 13.254.74 | 547–557 (11) | anuṣṭubh |
| v89 | M73 | verse | the thousand names; name-śloka 60 (W/SK/N); 73 (G, A, MBh) | 13.149.73; CE 13.135.73; Kumbhakonam 13.254.75 | 558–566 (9) | anuṣṭubh |
| v90 | M74 | verse | the thousand names; name-śloka 61 (W/SK/N); 74 (G, A, MBh) | 13.149.74; CE 13.135.74; Kumbhakonam 13.254.76 | 567–573 (7) | anuṣṭubh |
| v91 | M75 | verse | the thousand names; name-śloka 62 (W/SK/N); 75 (G, A, MBh) | 13.149.75; CE 13.135.75; Kumbhakonam 13.254.77 | 574–585 (12) | anuṣṭubh |
| v92 | M76 | verse | the thousand names; name-śloka 63 (W/SK/N); 76 (G, A, MBh) | 13.149.76; CE 13.135.76; Kumbhakonam 13.254.78 | 586–595 (10) | anuṣṭubh |
| v93 | M77 | verse | the thousand names; name-śloka 64 (W/SK/N); 77 (G, A, MBh) | 13.149.77; CE 13.135.77; Kumbhakonam 13.254.79 | 596–604 (9) | anuṣṭubh |
| v94 | M78 | verse | the thousand names; name-śloka 65 (W/SK/N); 78 (G, A, MBh) | 13.149.78; CE 13.135.78; Kumbhakonam 13.254.80 | 605–614 (10) | anuṣṭubh |
| v95 | M79 | verse | the thousand names; name-śloka 66 (W/SK/N); 79 (G, A, MBh) | 13.149.79; CE 13.135.79; Kumbhakonam 13.254.81 | 615–623 (9) | anuṣṭubh |
| v96 | M80 | verse | the thousand names; name-śloka 67 (W/SK/N); 80 (G, A, MBh) | 13.149.80; CE 13.135.80; Kumbhakonam 13.254.82 | 624–632 (9) | anuṣṭubh |
| v97 | M81 | verse | the thousand names; name-śloka 68 (W/SK/N); 81 (G, A, MBh) | 13.149.81; CE 13.135.81; Kumbhakonam 13.254.83 | 633–641 (9) | anuṣṭubh |
| v98 | M82 | verse | the thousand names; name-śloka 69 (W/SK/N); 82 (G, A, MBh) | 13.149.82; CE 13.135.82; Kumbhakonam 13.254.84 | 642–650 (9) | anuṣṭubh |
| v99 | M83 | verse | the thousand names; name-śloka 70 (W/SK/N); 83 (G, A, MBh) | 13.149.83; CE 13.135.83; Kumbhakonam 13.254.85 | 651–660 (10) | anuṣṭubh |
| v100 | M84 | verse | the thousand names; name-śloka 71 (W/SK/N); 84 (G, A, MBh) | 13.149.84; CE 13.135.84; Kumbhakonam 13.254.86 | 661–670 (10) | anuṣṭubh |
| v101 | M85 | verse | the thousand names; name-śloka 72 (W/SK/N); 85 (G, A, MBh) | 13.149.85; CE 13.135.85; Kumbhakonam 13.254.87 | 671–678 (8) | anuṣṭubh |
| v102 | M86 | verse | the thousand names; name-śloka 73 (W/SK/N); 86 (G, A, MBh) | 13.149.86; CE 13.135.86; Kumbhakonam 13.254.88 | 679–689 (11) | anuṣṭubh |
| v103 | M87 | verse | the thousand names; name-śloka 74 (W/SK/N); 87 (G, A, MBh) | 13.149.87; CE 13.135.87; Kumbhakonam 13.254.89 | 690–698 (9) | anuṣṭubh |
| v104 | M88 | verse | the thousand names; name-śloka 75 (W/SK/N); 88 (G, A, MBh) | 13.149.88; CE 13.135.88; Kumbhakonam 13.254.90 | 699–707 (9) | anuṣṭubh |
| v105 | M89 | verse | the thousand names; name-śloka 76 (W/SK/N); 89 (G, A, MBh) | 13.149.89; CE 13.135.89; Kumbhakonam 13.254.91 | 708–716 (9) | anuṣṭubh |
| v106 | M90 | verse | the thousand names; name-śloka 77 (W/SK/N); 90 (G, A, MBh) | 13.149.90; CE 13.135.90; Kumbhakonam 13.254.92 | 717–724 (8) | anuṣṭubh |
| v107 | M91 | verse | the thousand names; name-śloka 78 (W/SK/N); 91 (G, A, MBh) | 13.149.91; CE 13.135.91; Kumbhakonam 13.254.93 | 725–736 (12) | anuṣṭubh |
| v108 | M92 | verse | the thousand names; name-śloka 79 (W/SK/N); 92 (G, A, MBh) | 13.149.92; CE 13.135.92; Kumbhakonam 13.254.94 | 737–746 (10) | anuṣṭubh |
| v109 | M93 | verse | the thousand names; name-śloka 80 (W/SK/N); 93 (G, A, MBh) | 13.149.93; CE 13.135.93; Kumbhakonam 13.254.95 | 747–756 (10) | anuṣṭubh |
| v110 | M94 | verse | the thousand names; name-śloka 81 (W/SK/N); 94 (G, A, MBh) | 13.149.94; CE 13.135.94; Kumbhakonam 13.254.96 | 757–764 (8) | anuṣṭubh |
| v111 | M95 | verse | the thousand names; name-śloka 82 (W/SK/N); 95 (G, A, MBh) | 13.149.95; CE 13.135.95; Kumbhakonam 13.254.97 | 765–772 (8) | anuṣṭubh |
| v112 | M96 | verse | the thousand names; name-śloka 83 (W/SK/N); 96 (G, A, MBh) | 13.149.96; CE 13.135.96; Kumbhakonam 13.254.98 | 773–781 (9) | anuṣṭubh |
| v113 | M97 | verse | the thousand names; name-śloka 84 (W/SK/N); 97 (G, A, MBh) | 13.149.97; CE 13.135.97; Kumbhakonam 13.254.99 | 782–789 (8) | anuṣṭubh |
| v114 | M98 | verse | the thousand names; name-śloka 85 (W/SK/N); 98 (G, A, MBh) | 13.149.98; CE 13.135.98; Kumbhakonam 13.254.100 | 790–799 (10) | anuṣṭubh |
| v115 | M99 | verse | the thousand names; name-śloka 86 (W/SK/N); 99 (G, A, MBh) | 13.149.99; CE 13.135.99; Kumbhakonam 13.254.101 | 800–806 (7) | anuṣṭubh |
| v116 | M100 | verse | the thousand names; name-śloka 87 (W/SK/N); 100 (G, A, MBh) | 13.149.100; CE 13.135.100; Kumbhakonam 13.254.102 | 807–816 (10) | anuṣṭubh |
| v117 | M101 | verse | the thousand names; name-śloka 88 (W/SK/N); 101 (G, A, MBh) | 13.149.101; CE 13.135.101; Kumbhakonam 13.254.103 | 817–825 (9) | anuṣṭubh |
| v118 | M102 | verse | the thousand names; name-śloka 89 (W/SK/N); 102 (G, A, MBh) | 13.149.102; CE 13.135.102; Kumbhakonam 13.254.104 | 826–834 (9) | anuṣṭubh |
| v119 | M103 | verse | the thousand names; name-śloka 90 (W/SK/N); 103 (G, A, MBh) | 13.149.103; CE 13.135.103; Kumbhakonam 13.254.105 | 835–846 (12) | anuṣṭubh |
| v120 | M104 | verse | the thousand names; name-śloka 91 (W/SK/N); 104 (G, A, MBh) | 13.149.104; CE 13.135.104; Kumbhakonam 13.254.106 | 847–856 (10) | anuṣṭubh |
| v121 | M105 | verse | the thousand names; name-śloka 92 (W/SK/N); 105 (G, A, MBh) | 13.149.105; CE 13.135.105; Kumbhakonam 13.254.107 | 857–866 (10) | anuṣṭubh (9-syllable pāda a/c) |
| v122 | M106 | verse | the thousand names; name-śloka 93 (W/SK/N); 106 (G, A, MBh) | 13.149.106; CE 13.135.106; Kumbhakonam 13.254.108 | 867–875 (9) | anuṣṭubh |
| v123 | M107 | verse | the thousand names; name-śloka 94 (W/SK/N); 107 (G, A, MBh) | 13.149.107; CE 13.135.107; Kumbhakonam 13.254.109 | 876–885 (10) | anuṣṭubh |
| v124 | M108 | verse | the thousand names; name-śloka 95 (W/SK/N); 108 (G, A, MBh) | 13.149.108; CE 13.135.108; Kumbhakonam 13.254.110 | 886–895 (10) | anuṣṭubh |
| v125 | M109 | verse | the thousand names; name-śloka 96 (W/SK/N); 109 (G, A, MBh) | 13.149.109; CE 13.135.109; Kumbhakonam 13.254.111 | 896–905 (10) | anuṣṭubh |
| v126 | M110 | verse | the thousand names; name-śloka 97 (W/SK/N); 110 (G, A, MBh) | 13.149.110; CE 13.135.110; Kumbhakonam 13.254.112 | 906–914 (9) | anuṣṭubh |
| v127 | M111 | verse | the thousand names; name-śloka 98 (W/SK/N); 111 (G, A, MBh) | 13.149.111; CE 13.135.111; Kumbhakonam 13.254.113 | 915–922 (8) | anuṣṭubh |
| v128 | M112 | verse | the thousand names; name-śloka 99 (W/SK/N); 112 (G, A, MBh) | 13.149.112; CE 13.135.112; Kumbhakonam 13.254.114 | 923–931 (9) | anuṣṭubh |
| v129 | M113 | verse | the thousand names; name-śloka 100 (W/SK/N); 113 (G, A, MBh) | 13.149.113; CE 13.135.113; Kumbhakonam 13.254.115 | 932–940 (9) | anuṣṭubh |
| v130 | M114 | verse | the thousand names; name-śloka 101 (W/SK/N); 114 (G, A, MBh) | 13.149.114; CE 13.135.114; Kumbhakonam 13.254.116 | 941–949 (9) | anuṣṭubh |
| v131 | M115 | verse | the thousand names; name-śloka 102 (W/SK/N); 115 (G, A, MBh) | 13.149.115; CE 13.135.115; Kumbhakonam 13.254.117 | 950–958 (9) | anuṣṭubh |
| v132 | M116 | verse | the thousand names; name-śloka 103 (W/SK/N); 116 (G, A, MBh) | 13.149.116; CE 13.135.116; Kumbhakonam 13.254.118 | 959–966 (8) | anuṣṭubh |
| v133 | M117 | verse | the thousand names; name-śloka 104 (W/SK/N); 117 (G, A, MBh) | 13.149.117; CE 13.135.117; Kumbhakonam 13.254.119 | 967–975 (9) | anuṣṭubh |
| v134 | M118 | verse | the thousand names; name-śloka 105 (W/SK/N); 118 (G, A, MBh) | 13.149.118; CE 13.135.118; Kumbhakonam 13.254.120 | 976–984 (9) | anuṣṭubh |
| v135 | M119 | verse | the thousand names; name-śloka 106 (W/SK/N); 119 (G, A, MBh) | 13.149.119; CE 13.135.119; Kumbhakonam 13.254.121 | 985–992 (8) | anuṣṭubh |
| v136 | M120 | verse | the thousand names; name-śloka 107 (W/SK/N); 120 (G, A, MBh) | 13.149.120; CE 13.135.120; Kumbhakonam 13.254.122 | 993–1000 (8) | anuṣṭubh |
| v137 | X1 | verse | close of the names (popular addition); stotra 108 (W/SK/N) | not in the Mahābhārata (CE, Kumbhakonam, G, A all lack it) |  | anuṣṭubh |
| v138 | M121 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 1 (W/SK/N); 121 (G, A, MBh) | 13.149.121; CE 13.135.121; Kumbhakonam 13.254.123 |  | anuṣṭubh |
| v139 | M122 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 2 (W/SK/N); 122 (G, A, MBh) | 13.149.122; CE 13.135.122; Kumbhakonam 13.254.124 |  | anuṣṭubh |
| v140 | M123 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 3 (W/SK/N); 123 (G, A, MBh) | 13.149.123; CE 13.135.123; Kumbhakonam 13.254.125 |  | anuṣṭubh |
| v141 | M124 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 4 (W/SK/N); 124 (G, A, MBh) | 13.149.124; CE 13.135.124; Kumbhakonam 13.254.126 |  | anuṣṭubh |
| v142 | M125 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 5 (W/SK/N); 125 (G, A, MBh) | 13.149.125; CE 13.135.125; Kumbhakonam 13.254.127 |  | anuṣṭubh |
| v143 | M126 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 6 (W/SK/N); 126 (G, A, MBh) | 13.149.126; CE 13.135.126; Kumbhakonam 13.254.128 |  | anuṣṭubh |
| v144 | M127 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 7 (W/SK/N); 127 (G, A, MBh) | 13.149.127; CE 13.135.127; Kumbhakonam 13.254.129 |  | anuṣṭubh |
| v145 | M128 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 8 (W/SK/N); 128 (G, A, MBh) | 13.149.128; CE 13.135.128; Kumbhakonam 13.254.130 |  | anuṣṭubh |
| v146 | M129 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 9 (W/SK/N); 129 (G, A, MBh) | 13.149.129; CE 13.135.129; Kumbhakonam 13.254.131 |  | anuṣṭubh |
| v147 | M130 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 10 (W/SK/N); 130 (G, A, MBh) | 13.149.130; CE 13.135.130; Kumbhakonam 13.254.132 |  | anuṣṭubh |
| v148 | M131 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 11 (W/SK/N); 131 (G, A, MBh) | 13.149.131; CE 13.135.131; Kumbhakonam 13.254.133 |  | anuṣṭubh |
| v149 | M132 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 12 (W/SK/N); 132 (G, A, MBh) | 13.149.132; CE 13.135.132; Kumbhakonam 13.254.134 |  | anuṣṭubh |
| v150 | M133 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 13 (W/SK/N); 133 (G, A, MBh) | 13.149.133; CE 13.135.133; Kumbhakonam 13.254.135 |  | anuṣṭubh |
| v151 | M134 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 14 (W/SK/N); 134 (G, A, MBh) | 13.149.134; CE 13.135.134; Kumbhakonam 13.254.136 |  | anuṣṭubh |
| v152 | M135 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 15 (W/SK/N); 135 (G, A, MBh) | 13.149.135; CE 13.135.135; Kumbhakonam 13.254.137 |  | anuṣṭubh |
| v153 | M136 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 16 (W/SK/N); 136 (G, A, MBh) | 13.149.136; CE 13.135.136; Kumbhakonam 13.254.138 |  | anuṣṭubh |
| v154 | M137 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 17 (W/SK/N); 137 (G, A, MBh) | 13.149.137; CE 13.135.137; Kumbhakonam 13.254.139 |  | anuṣṭubh |
| v155 | M138 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 18 (W/SK/N); 138 (G, A, MBh) | 13.149.138; CE 13.135.138; Kumbhakonam 13.254.140 |  | anuṣṭubh |
| v156 | M139 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 19 (W/SK/N); 139 (G, A, MBh) | 13.149.139; CE 13.135.139; Kumbhakonam 13.254.141 |  | anuṣṭubh |
| v157 | M140 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 20 (W/SK/N); 140 (G, A, MBh) | 13.149.140; CE 13.135.140; Kumbhakonam 13.254.142 |  | anuṣṭubh |
| v158 | M141 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 21 (W/SK/N); 141 (G, A, MBh) | 13.149.141; CE 13.135.141; Kumbhakonam 13.254.143 |  | anuṣṭubh |
| v159 | M142 | phalashruti | uttarabhāga, Mahābhārata phalaśruti; uttarabhāga 22 (W/SK/N); 142 (G, A, MBh) | 13.149.142; CE 13.135.142; Kumbhakonam 13.254.144 |  | anuṣṭubh |
| v160 | U1 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 23 (W/SK/N) | CE appendix *635 lines 1–2; Kumbhakonam 13.254.145 |  | anuṣṭubh |
| v161 | U2 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 24 (W/SK/N) | CE appendix *635 lines 3–4; Kumbhakonam 13.254.146 |  | anuṣṭubh |
| v162 | U3 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 25 (W/SK/N) | CE appendix *636; Kumbhakonam 13.254.147 |  | anuṣṭubh |
| v163 | U4 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 26 (W/SK/N) | not in CE or Kumbhakonam |  | anuṣṭubh |
| v164 | U5 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 27 (W/SK/N) | CE appendix *637 lines 7–8 |  | anuṣṭubh |
| v165 | U6 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 28 (W/SK/N) | CE appendix *635 lines 5–8; Kumbhakonam 13.254.148 |  | vaṃśastha |
| v166 | U7 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 29 (W/SK/N) | = Bhagavadgītā 18.78 (CE 6.40.78) |  | anuṣṭubh |
| v167 | U8 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 30 (W/SK/N) | = Bhagavadgītā 9.22 (CE 6.31.22) |  | anuṣṭubh |
| v168 | U9 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 31 (W/SK/N) | = Bhagavadgītā 4.8 (CE 6.26.8) |  | anuṣṭubh |
| v169 | U10 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 32 (W/SK/N) | not in the Mahābhārata |  | upajāti |
| v170 | U11 | phalashruti | uttarabhāga, closing verses (popular additions after the MBh text); uttarabhāga 33 (W/SK/N) | not in the Mahābhārata |  | upajāti |


## 8. Variants by verse (every recorded variant; sense-changing ones are summarised in section 7)

- **v1 (P1)**: No variants among W, SK, N.
- **v2 (P2)**: No variants among W, SK, N.
- **v3 (P3)**: No variants among W, SK, N (N's OCR shows वसिष्ट for वसिष्ठ, a Telugu OCR slip).
- **v4 (P4)**: No variants among W, SK, N.
- **v5 (P5)**: No variants among W, SK, N.
- **v6 (P6)**: No variants. W/SK/N follow it with the prose line ॐ नमो विष्णवे प्रभविष्णवे (left out of the verse; see full report).
- **v8 (M2)**: **कमर्चन्तः** (W SK C G; A's कमर्चतः and K's कर्मर्चन्तः are slips). **दैवतं** (all; G's OCR shows देवतं but the page image has दैवतं).
- **v16 (M10)**: **दैवतं देवतानां** (G A C K). Variant: दैवतं **दैवतानां** W SK N. Sense: none (devatā and daivata both mean deity: "the deity of deities"). Chosen by vote 4–3; G read on the page image.
- **v18 (M12)**: शृणु (W C K G): SK A print श्रृणु, a common spelling of the same word.
- **v20 (R1)**: K देवव्यासो (typo for वेदव्यासो). CE has a second form of this verse in *631: विष्णोर्नामसहस्रस्य वेदव्यासो महान् ऋषिः । छन्दोऽनुष्टुप् तथा देवो भगवान् विश्वरूपधृक् (not recited).
- **v21 (R2)**: **देवकिनन्दनः** (W SK K N). Variant: देव**की**नन्दनः C. Sense: none (son of Devakī). Meter: the short i is metrical (pāda b scans GGGL·LGLG, the 5th syllable light as the rule wants); C's long ī would make the 5th syllable heavy. So the short form is both the majority and the metrical reading. **विनियुज्यते** (SK C K). Variant: विनियोज्यते W N. Sense: none ("is employed / applied"; viniyujyate is the regular passive). Chosen 3–2. त्रिसामा (W SK C N); K त्रिसाम (slip); K अमुतांशू° (slip).
- **v22 (R3)**: No variants among W, SK, C (*633), N. N prints the second half-line before the first (layout).
- **v23 (D1)**: **सैकते** (W SK N): locative "on the sands". Variant: सैकतै**र्**मौक्तिकानां A (instrumental plural). Sense: slight. मालाक्लृप्ता° (SK A): W prints the same word with the vowel sign ॢ (मालाकॢप्ता°); spelling only. Pāda c ends °वर्षैः and pāda d begins आनन्दी; in sandhi °वर्षैरानन्दी (W, A). SK prints the unjoined वर्षैः आनन्दी. A's line c is corrupt in the transcription (शुरदम्रैरुप रिविरचितेर्मुक्तपीयूषवर्षे-); A also has निमैः, मडिताङ्गः (slips).
- **v24 (D2)**: **वास्तेयमब्धिः** (W A N). Variant: **वासो यमब्धिः** SK (SK translates "whose garment is the ocean"). Sense: **yes**. वास्तेय = belonging to the vasti (abdomen / bladder): "whose abdomen is the ocean" in this cosmic-body list. SK's division is a minority reading. दैत्यैश्चित्रं: A joins; W and SK print दैत्यैः / चित्रं at the pāda break (spelling only). A's transcription has कर्णावाशारिशरो (for कर्णावाशाः शिरो), अन्तस्स्थं, and a bracketed ( ऽजं) after तं (an alternative ‘तमजं’?) plus a marginal (वाक्लोयमब्धेः), both unclear in the scan; A ends with ओं नमो भगवते वासुदेवाय.
- **v25 (D3)**: **योगिभिर्ध्यानगम्यं** (W SK N). Variant: **योगिहृद्ध्यानगम्यं** A ("reached by meditation in the yogins' heart"). Sense: slight. **विश्वाधारं** (W SK N, A's text). A adds "(का)", i.e. the alternative **विश्वाकारं** "whose form is the universe". Sense: slight. W SK N begin the verse with ॐ (left out of the verse text). This is the same verse as the separate stotram `shantakaram-vishnu-shloka` (research/shantakaram-vishnu-shloka); keep the two texts identical.
- **v26 (D4)**: No variants between W and SK.
- **v27 (D5)**: No variants among W, SK, G.
- **v28 (D6)**: **सहारवक्षःस्थलकौस्तुभश्रियं** (W N; also the Project Gutenberg text #9000). Variant: **सहारवक्षःस्थलशोभिकौस्तुभं** SK. Sense: slight ("having the splendour of the Kaustubha on the garlanded chest" vs "with the Kaustubha shining on the garlanded chest"). Both scan as vaṃśastha.
- **v29 (D7)**: SK अम्बुदश्यामाम् (slip for °श्यामम्). W prints अलंकृतम्, वक्षसं (spelling). Two anuṣṭubh ślokas recited as one dhyāna stanza (4 half-verse lines): the verse needs `pada_count` 4 half-lines / 8 pādas in the data file.
- **v30 (M14)**: G prints ॐ before विश्वं, W prints a line ॥ हरिः ॐ ॥ before the verse, K ओं: an invocation, left out of the verse text.
- **v33 (M17)**: Name count: G's running number at the end of this śloka is 36, A's is 37: G takes निधिरव्ययः (M17) as one name where A counts निधिः and अव्ययः separately, and G splits ज्येष्ठः / श्रेष्ठः (M21) where A takes them together, so the two Śaṅkara-based lists are back in step from M21 (73).
- **v34 (M18)**: Name count: G's running number at the end of this śloka is 45, A's is 46: G takes निधिरव्ययः (M17) as one name where A counts निधिः and अव्ययः separately, and G splits ज्येष्ठः / श्रेष्ठः (M21) where A takes them together, so the two Śaṅkara-based lists are back in step from M21 (73).
- **v35 (M19)**: Name count: G's running number at the end of this śloka is 54, A's is 55: G takes निधिरव्ययः (M17) as one name where A counts निधिः and अव्ययः separately, and G splits ज्येष्ठः / श्रेष्ठः (M21) where A takes them together, so the two Śaṅkara-based lists are back in step from M21 (73).
- **v36 (M20)**: Name count: G's running number at the end of this śloka is 63, A's is 64: G takes निधिरव्ययः (M17) as one name where A counts निधिः and अव्ययः separately, and G splits ज्येष्ठः / श्रेष्ठः (M21) where A takes them together, so the two Śaṅkara-based lists are back in step from M21 (73).
- **v42 (M26)**: **शाश्वतस्थाणुः** (SK G N; and A's own name count). Variant: **शाश्वतः स्थाणुः** W C K and A's printed text. Sense: **name division**. As one compound it is a single name ("the eternal and immovable", Śaṅkara's name 120 in G; A's count of 9 names for this śloka also needs it as one name); split, it gives two names and breaks the count of 1000. Chosen for the Śaṅkara division, against a bare 4–3 count.
- **v55 (M39)**: **सत्कृतः** (W SK C G N). Variant: सत्कृतिः A K (K's footnote records सत्कृतः in another manuscript). Sense: slight ("honoured" vs "good action"); note that सत्कृतिः occurs as a name at M88 (v104).
- **v61 (M45)**: **पावनोऽनलः** (W SK A K G N). Variant: पावनो**ऽनिलः** C. Sense: slight (fire vs wind).
- **v71 (M55)**: **परमस्पष्टः** (W SK A K G N). Variant: परमः स्पष्टः C (two names). Sense: name division; Śaṅkara (G no. 390; A "Paramaspashtah") takes one name.
- **v72 (M56)**: **विरजो** (SK A K G N; W). Variant: **विरतो** C; W prints "विरजो (or विरतो)" and A's English gives "Virajah or Viratah". Sense: slight ("free from passion" vs "who has ceased").
- **v75 (M59)**: **स्थावरस्थाणुः** (W SK A G N). Variant: स्थावरः स्थाणुः C K. Sense: name division (Śaṅkara one name, G no. 427).
- **v83 (M67)**: Pāda a has 9 syllables (विनयो जयः सत्यसन्धो) in every witness: a hypermetric pāda of the epic text, not a corruption to fix. K विनयोज्यः (slip); K's footnote cites विनयो जयः सत्यसन्धः from other manuscripts.
- **v90 (M74)**: **दिवःस्पृक्** (W C N). Variants: दिवस्पृक् SK A K (A's English "Divassprik"); दिविस्पृक् G (OCR). Sense: none (all "touching heaven"). Chosen by plurality.
- **v96 (M80)**: **शाश्वतस्थिरः** (W SK A G N). Variant: शाश्वतः स्थिरः C K. Sense: name division (Śaṅkara one name, G no. 627).
- **v98 (M82)**: **कालनेमिनिहा वीरः शौरिः शूरजनेश्वरः** (W SK A K G). Variant: …वीरः **शूरः शौरिर्जनेश्वरः** C (K's footnotes record both orders in other manuscripts). Sense: name division only (śūra-janeśvara vs śūra + janeśvara).
- **v105 (M89)**: C वासुदेवो सर्वासु° (the CE's sandhi form). No sense change.
- **v116 (M100)**: **पावनोऽनिलः** (W SK G N). Variant: पवनो**ऽनिलः** A C K. Sense: slight ("purifier" vs "wind/purifier"; A's English has "Pavanah or Pavanah" with diacritics lost). **अमृताशः** (SK G; the lemma of Śaṅkara's bhāṣya: A's English no. 813 "The drinker of nectar (Amritasah)", the Gita Press bhāṣya edition no. ८१३ अमृताशः). Variant: **अमृतांशः** W C K N and A's printed text. Sense: **yes** ("who eats/drinks amṛta" vs "whose rays are nectar", i.e. the moon). Chosen for Śaṅkara's reading against a 4–3 count.
- **v121 (M105)**: Pāda c has 9 syllables (अपराजितः सर्वसहो) in every witness (hypermetric epic pāda).
- **v124 (M108)**: **नैकजः** (W SK G N; A's English "Naikajah"). Variant: **नैकदः** C K and A's printed text. Sense: slight ("born in many forms" vs "giver of many things"). C लोकाधिष्ठानम् अद्भुतम् (neuter) for °अद्भुतः. Sense: none.
- **v129 (M113)**: **चतुरस्रः** (G A C K; A's English "Chaturasrah"). Variant: चतुरश्रः W SK N. Sense: none (two spellings of caturasra, "four-square, even-handed"). Chosen 4–3.
- **v131 (M115)**: **आधारनिलयोऽधाता** (W SK G N): Śaṅkara reads **adhātā** (A's English no. 951 "He that is without support (Adhata)… or the name can be taken as ‘Dhata’"). Variant: आधारनिलयो **धाता** A's printed text, C, K. Sense: **yes** ("who has no supporter" vs "the supporter"; धाता is already name 43). Avagraha decides; chosen with Śaṅkara and the majority.
- **v132 (M116)**: **प्राणभृत्** (W SK A K G N). Variant: प्राण**कृत्** C. Sense: slight.
- **v134 (M118)**: यज्ञभुग्यज्ञसाधनः (SK A C K G): W prints यज्ञभुक्, a spelling of the same sandhi form.
- **v136 (M120)**: The line सर्वप्रहरणायुध ॐ नम इति (W SK G A K; C has no such line) is a recitation refrain marking the end of the thousand names: the last name repeated in the vocative with ॐ नमः. It is prose, not part of the anuṣṭubh. Kept as a third line on request; the data file may prefer to hold it as a note. K prints सर्वप्रहारणायुध ओंनम इति; A सर्वप्रहरणायुधोन्नम इति.
- **v137 (X1)**: No variants between W and SK. W SK N follow it with the refrain श्रीवासुदेवोऽभिरक्षतु ॐ नम इति (left out). This protective verse is a popular addition recited after the 1000 names (numbered 108 in W/SK/N); it is not part of the Mahābhārata text and Śaṅkara does not comment on it.
- **v141 (M124)**: **प्रजार्थी प्राप्नुयात्प्रजाम्** (SK A K G). Variant: प्रजार्थी **चाप्नुयात्** प्रजाम् W; C चाप्नुयात् प्रजाः. Sense: none.
- **v143 (M126)**: **ज्ञातिप्राधान्यम्** (W SK C K G). Variant: **याति प्राधान्यम्** A (K's footnote records याति in another manuscript). Sense: slight ("pre-eminence among kinsmen" vs "goes to pre-eminence"). **श्रेयः प्राप्नोति** (all but C). C श्रेयश्चाप्नोति. Sense: none.
- **v145 (M128)**: **भीतस्तु** (W SK A K G). C भीतश्च. Sense: none.
- **v148 (M131)**: **नैवोपजायते** (W SK A K G). C वाप्युपजायते. Sense: none.
- **v154 (M137)**: **परिकल्प्यते** (W SK C K). Variant: **परिकल्पते** A G. Sense: none ("is considered"). Chosen 4–2; note that both Śaṅkara-recension prints (A, G) read परिकल्पते.
- **v156 (M139)**: **शिल्पादिकर्म** (W A K G; SK spaces शिल्पादि कर्म). Variant: शिल्पानि कर्म C. Sense: none.
- **v159 (M142)**: **जगतः प्रभवाप्ययम्** (G A C K; also Project Gutenberg #9000). Variant: **जगतः प्रभुमव्ययम्** W SK N. Sense: **yes** ("the origin and dissolution of the world" vs "the imperishable lord of the world"). Chosen 4–3 with the Śaṅkara-recension prints and the CE. W SK N add the refrain न ते यान्ति पराभवम् ॐ नम इति (K: न ते यान्ति पराभवम् ओं नम इति); left out of the verse (see full report).
- **v160 (U1)**: K पद्मपत्रविशालक्ष (slip).
- **v161 (U2)**: No variants. W SK add the refrain स्तुत एव न संशय ॐ नम इति (K: स्तुत एव न संशय ओं नम इति); left out.
- **v162 (U3)**: **वासितं भुवनत्रयम्** (W SK N). Variant: **वासितं ते जगत्त्रयम्** C K. Sense: slight ("the three worlds are pervaded" vs "your three worlds are pervaded"). Chosen 3–2. K वासुदेवः स्या (corrupt). Speaker differs: व्यास उवाच (W SK N) vs अर्जुन उवाच (C).
- **v163 (U4)**: No variants among W, SK, N. Not in C or K.
- **v164 (U5)**: **श्रीराम राम रामेति** (SK N). Variant: **राम रामेति रामेति** W C. Sense: none (the name Rāma thrice). The vote is 2–2; chosen for the form universally used in recitation ("śrī rāma rāma rāmeti"). Both scan. **सहस्रनाम तत्तुल्यं** (W SK N). C श्रीसहस्रनामतत्तुल्यं (hypermetric). W SK N add the refrain श्रीरामनाम वरानन ॐ नम इति (left out).
- **v165 (U6)**: **सहस्रकोटियुगधारिणे** (W SK K N). Variant: सहस्रकोटी° C. Meter: the vaṃśastha needs a heavy 5th syllable in pāda d, which only C's कोटी gives; the common short कोटि is unmetrical. Kept by vote, flagged. W SK N add the refrain सहस्रकोटियुगधारिणे ॐ नम इति (left out).
- **v166 (U7)**: No variants between W and SK. = Bhagavadgītā 18.78 (saved in the batch that reaches this verse).
- **v167 (U8)**: No variants between W and SK. = Bhagavadgītā 9.22.
- **v168 (U9)**: No variants between W and SK. = Bhagavadgītā 4.8.
- **v169 (U10)**: **भवन्तु** (W N). Variant: भवन्ति SK. Sense: slight ("may they become happy" vs "they become happy"). SK also writes आर्ताः, भीताः without sandhi.
- **v170 (U11)**: **प्रकृतिस्वभावात्** (W N). Variant: **प्रकृतेः स्वभावात्** SK. Sense: none ("from the nature of prakṛti"). This is a samarpaṇa verse (offering all actions to Nārāyaṇa) rather than a phalaśruti.

## 9. Name count per name-śloka (Śaṅkara's division, Sastry 1927 running count; corrected)

| v | MBh | names | count |
|---|---|---|---|
| v30 | 14 | 1–9 | 9 |
| v31 | 15 | 10–17 | 8 |
| v32 | 16 | 18–24 | 7 |
| v33 | 17 | 25–37 | 13 |
| v34 | 18 | 38–46 | 9 |
| v35 | 19 | 47–55 | 9 |
| v36 | 20 | 56–64 | 9 |
| v37 | 21 | 65–73 | 9 |
| v38 | 22 | 74–84 | 11 |
| v39 | 23 | 85–94 | 10 |
| v40 | 24 | 95–103 | 9 |
| v41 | 25 | 104–113 | 10 |
| v42 | 26 | 114–122 | 9 |
| v43 | 27 | 123–132 | 10 |
| v44 | 28 | 133–140 | 8 |
| v45 | 29 | 141–150 | 10 |
| v46 | 30 | 151–162 | 12 |
| v47 | 31 | 163–172 | 10 |
| v48 | 32 | 173–180 | 8 |
| v49 | 33 | 181–188 | 8 |
| v50 | 34 | 189–197 | 9 |
| v51 | 35 | 198–208 | 11 |
| v52 | 36 | 209–217 | 9 |
| v53 | 37 | 218–227 | 10 |
| v54 | 38 | 228–235 | 8 |
| v55 | 39 | 236–246 | 11 |
| v56 | 40 | 247–255 | 9 |
| v57 | 41 | 256–264 | 9 |
| v58 | 42 | 265–274 | 10 |
| v59 | 43 | 275–282 | 8 |
| v60 | 44 | 283–289 | 7 |
| v61 | 45 | 290–299 | 10 |
| v62 | 46 | 300–307 | 8 |
| v63 | 47 | 308–317 | 10 |
| v64 | 48 | 318–326 | 9 |
| v65 | 49 | 327–335 | 9 |
| v66 | 50 | 336–345 | 10 |
| v67 | 51 | 346–354 | 9 |
| v68 | 52 | 355–362 | 8 |
| v69 | 53 | 363–372 | 10 |
| v70 | 54 | 373–383 | 11 |
| v71 | 55 | 384–393 | 10 |
| v72 | 56 | 394–404 | 11 |
| v73 | 57 | 405–415 | 11 |
| v74 | 58 | 416–425 | 10 |
| v75 | 59 | 426–434 | 9 |
| v76 | 60 | 435–444 | 10 |
| v77 | 61 | 445–454 | 10 |
| v78 | 62 | 455–464 | 10 |
| v79 | 63 | 465–474 | 10 |
| v80 | 64 | 475–485 | 11 |
| v81 | 65 | 486–493 | 8 |
| v82 | 66 | 494–502 | 9 |
| v83 | 67 | 503–512 | 10 |
| v84 | 68 | 513–520 | 8 |
| v85 | 69 | 521–530 | 10 |
| v86 | 70 | 531–537 | 7 |
| v87 | 71 | 538–546 | 9 |
| v88 | 72 | 547–557 | 11 |
| v89 | 73 | 558–566 | 9 |
| v90 | 74 | 567–573 | 7 |
| v91 | 75 | 574–585 | 12 |
| v92 | 76 | 586–595 | 10 |
| v93 | 77 | 596–604 | 9 |
| v94 | 78 | 605–614 | 10 |
| v95 | 79 | 615–623 | 9 |
| v96 | 80 | 624–632 | 9 |
| v97 | 81 | 633–641 | 9 |
| v98 | 82 | 642–650 | 9 |
| v99 | 83 | 651–660 | 10 |
| v100 | 84 | 661–670 | 10 |
| v101 | 85 | 671–678 | 8 |
| v102 | 86 | 679–689 | 11 |
| v103 | 87 | 690–698 | 9 |
| v104 | 88 | 699–707 | 9 |
| v105 | 89 | 708–716 | 9 |
| v106 | 90 | 717–724 | 8 |
| v107 | 91 | 725–736 | 12 |
| v108 | 92 | 737–746 | 10 |
| v109 | 93 | 747–756 | 10 |
| v110 | 94 | 757–764 | 8 |
| v111 | 95 | 765–772 | 8 |
| v112 | 96 | 773–781 | 9 |
| v113 | 97 | 782–789 | 8 |
| v114 | 98 | 790–799 | 10 |
| v115 | 99 | 800–806 | 7 |
| v116 | 100 | 807–816 | 10 |
| v117 | 101 | 817–825 | 9 |
| v118 | 102 | 826–834 | 9 |
| v119 | 103 | 835–846 | 12 |
| v120 | 104 | 847–856 | 10 |
| v121 | 105 | 857–866 | 10 |
| v122 | 106 | 867–875 | 9 |
| v123 | 107 | 876–885 | 10 |
| v124 | 108 | 886–895 | 10 |
| v125 | 109 | 896–905 | 10 |
| v126 | 110 | 906–914 | 9 |
| v127 | 111 | 915–922 | 8 |
| v128 | 112 | 923–931 | 9 |
| v129 | 113 | 932–940 | 9 |
| v130 | 114 | 941–949 | 9 |
| v131 | 115 | 950–958 | 9 |
| v132 | 116 | 959–966 | 8 |
| v133 | 117 | 967–975 | 9 |
| v134 | 118 | 976–984 | 9 |
| v135 | 119 | 985–992 | 8 |
| v136 | 120 | 993–1000 | 8 |

Total: 1000 names in 107 ślokas.

G/GB count is one lower than A at M17–M20: G takes निधिरव्ययः (M17) as one name and splits ज्येष्ठः / श्रेष्ठः (M21); the two Śaṅkara lists coincide from M21 (73) on. Distribution: 9 names ×37 ślokas, 10 ×32, 8 ×19, 11 ×9, 7 ×5, 12 ×4, 13 ×1 (M17).

## 10. Repeated names (Śaṅkara counts each occurrence; numbers are Sastry's)

Śaṅkara explains repeats as different senses. Extracted from Sastry's cross-references and a search of the chosen text; approximate, to be checked per verse:

- विष्णुः 2, 258, 657; श्रीमान् 22, 178, 220, 613; प्राणदः 66, 321, 408, 956; पद्मनाभः 49, 196, 346
- ईश्वरः 37, 74; अजः 95, 204, 521; वसुः 104, 270, 696; वेदवित् 128, 131; वीरः 401, 643, 658
- वसुप्रदः 693, 694; अक्षोभ्यः 801, 999; चक्री 908, 995; स्रष्टा 588, 990; भोक्ता 143, 500, 888
- वासुदेवः in M49 (v65), M87 (v103), M89 (v105); माधवः M21, M31, M91; केशवः M16, M82; गोविन्दः M33, M71; हिरण्यगर्भः M21, M57; सत्यः M25, M36, M106 (exact name numbers not verified)

## 11. Conventions in text.txt

- NFC Devanagari; two half-verse lines per śloka, first ending ।, second ending ॥ n ॥ where n is the continuous v-number (D7: four lines; v136: three lines).
- Anusvāra inside words before stops is written as the class nasal (शङ्ख, पुण्डरीक), as in G; final ं kept.
- Avagraha written; ॐ and हरिः ॐ dropped from verse text.

## 12. Uncertain items for the human

- v42 (M26) शाश्वतस्थाणुः vs शाश्वतः स्थाणुः: bare count 4–3 the other way; chosen for Śaṅkara's division (needed for 1000).
- v116 (M100) अमृताशः vs अमृतांशः: popular South Indian texts read अमृतांशः; chosen Śaṅkara's अमृताशः (G, GB, A).
- v131 (M115) ऽधाता vs धाता: avagraha decides; Śaṅkara (GB) glosses अधाता.
- v159 (M142) प्रभवाप्ययम् vs प्रभुमव्ययम्: 4 vs 3; chosen प्रभवाप्ययम् (bhāṣya, CE).
- v164 (U5) श्रीराम राम रामेति vs राम राम रामेति (2–2 tie); chosen with श्री.
- v165 (U6) कोटि vs कोटी: chosen कोटि (popular), metrically C's कोटी is correct.
