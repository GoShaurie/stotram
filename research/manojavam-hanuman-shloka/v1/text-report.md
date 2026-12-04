# Text report: manojavam-hanuman-shloka v1

The whole text is this one verse, so this file is identical to `fulltext/text-report.md` apart from the heading.

Retrieved 2026-12-04. The "Manojavaṃ" verse is a single Hanumān verse in upajāti metre. In the printed Rāmarakṣāstotra, attributed to Budhakauśika, it is **verse 33**. It is also recited on its own and in Hanumān praṇāma sets. `fulltext/text.txt` and `v1/text.txt` are identical. The same source excerpts are in both `fulltext/sources/` and `v1/sources/`. No dictionary entries were saved; `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| B | `buhnemann-1983-ramaraksha` | commentary | Bühnemann 1983, the scholarly edition of the Rāmarakṣā. Its modern version (p. 29) is collated from six printed editions, including Gita Press 1978 and Nirnayasagar 1946. It also prints the Padma-Purāṇa version II (p. 60) and the Ānanda-Rāmāyaṇa version (p. 66). Read via OCR. | 1 (scholarly) |
| D | `sanskritdocuments-ramaraksha-sartha` | translation | sanskritdocuments.org, Rāmarakṣā with word meanings, v. 33 | 1 |
| W | `wikisource-ramaraksha-stotram` | text | sa.wikisource श्रीरामरक्षास्तोत्रम्, v. 33 | 1 |
| W2 | `wikisource-ramaraksha-stotram-alt` | text | sa.wikisource रामरक्षास्तोत्रम्, a second transcription full of typos, v. 33 | supporting |
| A | `wikisource-anandaramayana-ramaraksha` | text | sa.wikisource, the Ānanda-Rāmāyaṇa Rāmarakṣā, v. 38 | 1 (separate recension) |
| K | `drikpanchang-ramaraksha` | text | Drik Panchang, Rāmarakṣā v. 33 | popular |
| G | `greenmesg-manojavam` | translation | greenmesg.org standalone page (Wayback 2024-08-05) | popular |
| N | `wikisource-ramanama-sankirtanam` | text | sa.wikisource श्रीरामनामसंकीर्तनम्, the "श्रीहनुमत्प्रणामः" set, v. 5 | standalone-recitation witness |
| S | `shlokam-manojavam` | translation | shlokam.org standalone page | standalone-recitation witness |

The independent witnesses for the Rāmarakṣā reading are B, D, W and A, with K and G as popular support. N and S show the standalone recitation form.

## Chosen text (`text.txt`)

मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम् ।
वातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये ॥

Pādas a–c are identical in every witness, apart from the typos noted below.

## Variants

1. **Ending of pāda d.** The words differ here.
   - **श्रीरामदूतं शरणं प्रपद्ये** ("I take refuge in Śrī Rāma's messenger") is the reading of B (modern v. 33, Padma-Purāṇa version II v. 42, Ānanda-Rāmāyaṇa version v. 38, and a manuscript version on p. 40), D, W, W2, A, K and G. **This is the Rāmarakṣā reading.** It also matches the refuge refrain of the preceding verse 32, "… श्रीरामचन्द्रं शरणं प्रपद्ये".
   - **श्रीरामदूतं शिरसा नमामि** ("I bow with my head to Śrī Rāma's messenger") is found in N (Hanumat-praṇāma v. 5) and S. This is the common standalone or bhajana form. S names no source.
   - **°दूतं मनसा स्मरामि** ("I remember … in my mind") is found only in B note 9 (p. 66), quoting Ānanda-Rāmāyaṇa Manoharakāṇḍa 1.13. That text was not fetched directly.
   - All three endings scan correctly: – – ⏑ – – ⏑ ⏑ – ⏑ – ⏓.
   - **Recommendation:** lock शरणं प्रपद्ये, since the stotra was asked for as the Rāmarakṣā verse. Mention शिरसा नमामि as the popular standalone ending.
2. **मारुततुल्यवेगं (anusvāra) vs मारुततुल्यवेगम्.** Every Devanagari witness ends pāda a with anusvāra: वेगं. D's word list writes the pausal form मारुततुल्यवेगम्, and the B OCR has "-vegam", which is a romanization. This is a sandhi/display point only. When pāda b follows in the same line, as in `text.txt`, anusvāra is the correct form before ज.
3. **वरिष्ठम् vs वरिष्ठं vs वरिष्ठ.** B, D, W, A, K, N and S all have वरिष्ठम् (with the daṇḍa after it). W2 has वरिष्ठं. G has "वरिष्ठ" with no ending, which is a typo (its transliteration reads "Varissttha"). The chosen reading is वरिष्ठम्.
4. **वानरयूथमुख्यं.** This is the reading everywhere except A, which has वानरयूतमुख्यं (त for थ). That is a typo: B's AR text has -yūtha-. S spaces it as वानर यूथ मुख्यं, which is spacing only.
5. **श्रीरामदूतं spacing.** S prints श्री रामदूतं, and bhaktibharat (seen, not saved) prints श्रीराम दूतं. These are spacing differences only.
6. **W2 typos.** W2 prints जितेद्रियं and दुद्धिमतां. These are transcription errors and are not counted.
7. **Numbering.** `text.txt` ends with a bare ॥, as the mahamrityunjaya model does, because this stotram has one verse. In the Rāmarakṣā the verse is ॥ ३३ ॥.

Nothing in the wording is uncertain apart from the choice of ending for pāda d.

## Location and attribution

- **Rāmarakṣāstotra v. 33.** This is the numbering in D, W, K and B (p. 29, "33"). The verse comes between v. 32 (लोकाभिरामं रणरङ्गधीरं … श्रीरामचन्द्रं शरणं प्रपद्ये) and v. 34 (कूजन्तं रामरामेति … वाल्मीकिकोकिलम्). In the Ānanda-Rāmāyaṇa version it is v. 38 (A; B p. 66), and in Padma-Purāṇa version II it is v. 42 (B p. 60).
- **Viniyoga** (W, D): अस्य श्रीरामरक्षास्तोत्रमन्त्रस्य । बुधकौशिकऋषिः । श्रीसीतारामचन्द्रो देवता । अनुष्टुप् छन्दः । सीता शक्तिः । श्रीमद् हनुमान् कीलकम् । … विनियोगः. Hanumān is the stotra's kīlaka, its "pivot".
- **The dream** (v. 15; W, D, K): आदिष्टवान् यथा स्वप्ने रामरक्षामिमां हरः । तथा लिखितवान् प्रातः प्रबुद्धो बुधकौशिकः ॥ ("As Hara [Śiva] taught this Rāmarakṣā in a dream, so Budhakauśika, waking, wrote it down at dawn"). D prints प्रभुद्धो, a typo. B (p. 25) says that in all versions the stotra is taught by Śiva, and notes the pun on *prabuddha*/Budha.
- **Colophon:** इति श्रीबुधकौशिकविरचितं श्रीरामरक्षास्तोत्रं सम्पूर्णम् (D, W). K has °बुधकौशिकमुनिविरचितं°.
- **Scholarly caveat (B p. 25):** "Verse 33 praises Hanumat and may have come into the stotra later". Note 11 on p. 29 adds: "This is an independent verse found in many places". B p. 106 records a traditional use: reciting v. 33 "keeps the body in good health and brings long life and discernment". This is modern scholarship and stays in the data only.

## Meter

**Upajāti** (B p. 29 note 11: "Metre: Upajati"). Each pāda has 11 syllables. I scanned it by hand; Vidyut was not run.

| pāda | scan | type |
|---|---|---|
| a | ma no ja vaṃ mā ru ta tul ya ve gaṃ: ⏑ – ⏑ – – ⏑ ⏑ – ⏑ – – | upendravajrā (ja ta ja ga ga) |
| b | ji ten dri yaṃ bud dhi ma tāṃ va riṣ ṭham: ⏑ – ⏑ – – ⏑ ⏑ – ⏑ – – | upendravajrā |
| c | vā tāt ma jaṃ vā na ra yū tha mukh yaṃ: – – ⏑ – – ⏑ ⏑ – ⏑ – – | indravajrā (ta ta ja ga ga) |
| d | śrī rā ma dū taṃ śa ra ṇaṃ pra pad ye: – – ⏑ – – ⏑ ⏑ – ⏑ – – | indravajrā |

Pādas a and b are upendravajrā and pādas c and d are indravajrā, so the verse is an upajāti. The mixture is expected: the user's guess "indravajrā/upajāti" is right.

## Ancient-text material for story cards (all saved with locators)

Vālmīki Rāmāyaṇa, from sa.wikisource. Wikisource sarga and verse numbers are used; they may differ slightly from the critical edition.

- **Son of Vāyu, equal to him in speed (मारुततुल्यवेगं, वातात्मजं):**
  - 4.66.18–19: Vāyu to Añjanā, मनसास्मि गतो यत् त्वां … वीर्यवान् बुद्धिसम्पन्नस्तव पुत्रो भविष्यति ॥ … लङ्घने प्लवने चैव भविष्यति मया समः ("…your son will be equal to me in leaping and bounding").
  - 4.66.21–24: the infant leaps at the rising sun, taking it for a fruit (फलं चेति जिघृक्षुस्त्वमुत्प्लुत्याभ्युत्पतो दिवम्), and Indra's vajra breaks his jaw (hanu), which is the origin of his name.
  - 4.66.25–27: Vāyu stops blowing in anger, and Brahmā grants a boon.
  - 4.66.30: मारुतस्यौरसः पुत्रस्तेजसा चापि तत्समः । त्वं हि वायुसुतो वत्स प्लवने चापि तत्समः.
  - 4.44.5: Sugrīva says गतिर्वेगश्च तेजश्च लाघवं च महाकपे । पितुस्ते सदृशं वीर मारुतस्य महौजसः. This is the closest verbal match to मारुततुल्यवेगं.
  - 5.1.120: Maināka says त्वं हि देववरिष्ठस्य मारुतस्य महात्मनः । पुत्रस्तस्यैव वेगेन सदृशः.
  - 5.1.134: पितुः पन्थानमासाद्य जगाम विमलेऽम्बरे (he flies along his father's path, the sky).
- **Swift as the mind (मनोजवं):**
  - 5.1.197: उत्पपाताथ वेगेन मनःसम्पातविक्रमः, said after he kills Siṃhikā ("whose stride is the rush of the mind").
  - 4.66.18: Vāyu "went to her by mind", मनसा.
  - 5.1.39–41: like an arrow loosed by Rāghava with the speed of the wind (शरः श्वसनविक्रमः), "with this very speed I will go to Laṅkā".
  - No Vālmīki line with the exact word *manojava* was found in the passages fetched.
- **Master of the senses (जितेन्द्रियं):** 5.11.41–42, searching Rāvaṇa's harem: न तु मे मनसा किंचिद् वैकृत्यमुपपद्यते ॥ मनो हि हेतुः सर्वेषामिन्द्रियाणां प्रवर्तने । शुभाशुभास्ववस्थासु तच्च मे सुव्यवस्थितम् ("my mind, which drives all the senses, stays steady").
- **Foremost of the wise (बुद्धिमतां वरिष्ठम्):**
  - 4.3.28–29: Rāma on first hearing him, नानृग्वेदविनीतस्य नायजुर्वेदधारिणः । नासामवेदविदुषः शक्यमेवं विभाषितुम् ॥ नूनं व्याकरणं कृत्स्नमनेन बहुधा श्रुतम्.
  - 4.3.30–33: on his flawless speech.
  - 4.44.7: त्वय्येव हनुमन्नस्ति बलं बुद्धिः पराक्रमः.
  - 4.66.2: सर्वशास्त्रविदां वर.
  - 5.1.166: वायुपुत्रः स बुद्धिमान्, with Surasā.
  - 5.1.201: धृतिर्दृष्टिर्मतिर्दाक्ष्यं.
- **Rāma's messenger (श्रीरामदूतं):**
  - 4.3.34–35: Rāma says एवंविधो यस्य दूतो न भवेत् पार्थिवस्य तु …
  - 4.44.12–13: Rāma gives him the ring with his name on it (स्वनामाङ्कोपशोभितम् अङ्गुलीयमभिज्ञानं).
  - 5.1.154: to Surasā, तस्याः सकाशं दूतोऽहं गमिष्ये रामशासनात्.
  - 5.36.2: to Sītā, वानरोऽहं महाभागे दूतो रामस्य धीमतः । रामनामाङ्कितं चेदं पश्य देव्यङ्गुलीयकम्.
- **Chief of the monkey troops (वानरयूथमुख्यं):**
  - 5.1.118: वेगवन्तः प्लवन्तो ये प्लवगा मारुतात्मज । तेषां मुख्यतमं मन्ये त्वामहम्.
  - 5.1.117: कपिमुख्य.
  - 4.3.21–22: he introduces himself as Sugrīva's minister (सचिवं … पवनात्मजम्).
  - No line was found calling him *yūthapa*/*yūthamukhya* verbatim.

## Gaps

- The Ānanda-Rāmāyaṇa Manoharakāṇḍa 1.13 (मनसा स्मरामि ending) and the Padma-Purāṇa source text were not fetched. They are known only through Bühnemann.
- The Bühnemann text is OCR, so its diacritics are damaged. The excerpts are raw OCR, with normalized lines that are marked as such.
- The sanskritdocuments plain-text Rāmarakṣā URL (`doc_raama/raamarakshaa.html`) returned 404. The sārtha page was used instead.
- No Gita Press print was consulted directly; it is covered only through Bühnemann's collation, which includes edition E (Gita Press 1978).
