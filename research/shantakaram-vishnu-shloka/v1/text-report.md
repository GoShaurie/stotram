# Text report: shantakaram-vishnu-shloka v1

The whole text is this one verse, so this file is identical to `fulltext/text-report.md` apart from the heading.

Retrieved 2026-12-04. The "Śāntākāraṃ" verse is a single Viṣṇu dhyāna (meditation) verse in mandākrāntā metre. In the printed Viṣṇu-sahasranāma it is **dhyāna verse 3** of the seven dhyāna verses that follow the nyāsa and saṅkalpa, before the thousand names begin. It is also recited on its own, as a Viṣṇu "mantra" or "stuti". `fulltext/text.txt` and `v1/text.txt` are identical. The same source excerpts are in both `fulltext/sources/` and `v1/sources/`. No dictionary entries were saved; `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| D | `sanskritdocuments-vishnu-sahasranama` | text | sanskritdocuments.org Viṣṇu-sahasranāma (proofread by Kirk Wortman), "अथ ध्यानम्" v. 3. Notes the variant "(योगिहृद्ध्यानगम्यं)" in brackets. | 1 |
| W | `wikisource-vishnu-sahasranama-stotram` | text | sa.wikisource श्रीविष्णुसहस्रनामस्तोत्रम्‌, dhyāna v. 3. The page says it was converted from the sanskritdocuments ITRANS file. | mirror of D, not counted |
| K | `krishnananda-vishnu-sahasranama` | translation | Swami Krishnananda (Divine Life Society) Viṣṇu-sahasranāma, "Atha Dhyānam" v. 3, with IAST and translation. A separately typeset text: it differs from D in other dhyāna verses (मालाक्लृप्ता° in v. 1, °शोभिकौस्तुभं in v. 6). | 1 |
| Ś | `wikisource-shantikamalakara` | text | sa.wikisource, शान्तिकमलाकरः part 13, used as the first of the closing benedictory verses. A typo-heavy transcription of a printed edition. | 1 (separate tradition) |
| G | `greenmesg-shantakaram` | translation | greenmesg.org standalone page, with word glosses | popular |
| P | `drikpanchang-shantakaram` | translation | Drik Panchang "Vishnu Shantakaram Mantra" | popular |
| H | `balagokulam-shantakaram` | translation | Balagokulam (HSS USA) shloka page | popular |
| T | `stotra-in-shantakaram` | translation | stotra.in standalone page | popular |
| B | `bhaktibharat-vishnu-stuti` | text | Bhakti Bharat "श्री विष्णु स्तुति". Very corrupt. Followed by Bhāg. 12.13.1. | not counted (documents the pairing) |
| V | `sssbalvikas-shantakaram` | commentary | Sri Sathya Sai Balvikas lesson. Romanized only, with word explanations and a "meaning in detail" page. | romanized, no Devanagari vote |

The independent witnesses are D, K and Ś, with G, P, H and T as popular support. W is a copy of D.

## Chosen text (`text.txt`)

शान्ताकारं भुजगशयनं पद्मनाभं सुरेशं विश्वाधारं गगनसदृशं मेघवर्णं शुभाङ्गम् ।
लक्ष्मीकान्तं कमलनयनं योगिभिर्ध्यानगम्यं वन्दे विष्णुं भवभयहरं सर्वलोकैकनाथम् ॥

This text matches D, W, K, G and T letter for letter, once spacing, daṇḍas, numbering, the opening ॐ and D's bracketed note are set aside (checked by script). Each line holds one half-verse (two pādas), as in the manojavam model.

## Variants

1. **ॐ before the verse.** D, W and K print **ॐ शान्ताकारं …** inside the Sahasranāma dhyāna. D also has a separate line "ॐ नमो भगवते वासुदेवाय ॥" just before it. Ś, G, P, H, T and B have no ॐ. The ॐ falls outside the metre.
   - **Recommendation:** leave it out of `text.txt`, because this entry is the standalone verse. It can be mentioned as the Sahasranāma recitation form.
2. **योगिभिर्ध्यानगम्यं vs योगिहृद्ध्यानगम्यं** (pāda c).
   - **योगिभिर्ध्यानगम्यं** ("reached by yogis through meditation") is the main reading of D, and the reading of W, K, G, P (°गम्यम्), H (°गम्यम्), T, B and V's lyrics ("Yogibhir Dhyaanagamyam").
   - **योगिहृद्ध्यानगम्यं** ("reached by meditation in the yogi's heart") is D's bracketed alternative and the reading of Ś ("योगिहृद्ध्यान गम्यं"). V's detail page also quotes "Yogihridyanagamyam".
   - Both readings scan correctly (– – ⏑ – – ⏑ – – after the five light syllables).
   - **Recommendation:** lock योगिभिर्ध्यानगम्यं as the majority reading. Mention योगिहृद्ध्यानगम्यं as a known variant.
3. **विश्वाधारं vs विश्वाकारं** (pāda b). Every witness has विश्वाधारं ("support of the universe") except Ś, which has विश्वाकारं ("whose form is the universe"). Both scan. Ś is a single, typo-heavy transcription.
   - **Recommendation:** lock विश्वाधारं.
4. **Unmetrical popular misspellings** (not real variants):
   - भुजंगशयनं (B, and B's page title) makes the 2nd syllable of the light run heavy, so it breaks the metre. The correct form is भुजगशयनं.
   - मेघवर्ण (H, B) is missing the final anusvāra, which turns "ṇaṃ" light and breaks the metre.
   - B also has लक्ष्मीकांत, विष्णु, सर्व लौकेक नाथम्, all of which are unmetrical or typos.
   - पद्मानाभं (Ś) puts a heavy syllable in a light slot, so it is a typo. So are कनाधं (Ś) and the mangled Bhāg. 12.13.1 in B.
5. **Anusvāra vs म्.**
   - D, W, K, G and T write ं inside the half-verse and म् at the end of each half-verse (शुभाङ्गम्, सर्वलोकैकनाथम्).
   - P writes every word-final nasal as म् (शान्ताकारम् भुजगशयनम् …).
   - H writes ध्यानगम्यम्.
   - Ś writes ं everywhere, including शुभांगं and the nasal conjuncts (शुभांगं, लक्ष्मीकांतं).
   - These are spelling and display differences only. The chosen text follows the majority: ं within the half-verse, and म् at ।/॥. सुरेशं before विश्वाधारं, and ध्यानगम्यं before वन्दे, keep the anusvāra, as in D, K, G and T.
6. **Spacing.** Ś has "गगन सदृशं", "ध्यान गम्यं" and "सर्वलोकै कनाधं". B has "गगन सदृशं" and "सर्व लौकेक नाथम्". These are spacing differences only.
7. **Daṇḍas.** The majority puts । after शुभाङ्गम् and ॥ at the end. H also puts । after सुरेशं, and Ś puts one after each pāda.
8. **Numbering.** The verse is ॥ ३॥ (D) or ॥३॥ (W, K) as the third dhyāna verse. D warns: "The verse numbering differs between prints used for chanting." `text.txt` ends with a bare ॥, as the single-verse model does.

Nothing in the wording is uncertain. The only real choices are items 2 and 3, and the majority reading is clear for both.

## Location and attribution

- **Sahasranāma dhyāna, v. 3 of 7** (D, W, K). It comes after the nyāsa and the saṅkalpa (श्रीकृष्णप्रीत्यर्थे विष्णोर्दिव्यसहस्रनामजपमहं करिष्ये), after dhyāna v. 1 क्षीरोदन्वत्प्रदेशे … and v. 2 भूः पादौ यस्य …. It comes before v. 4 मेघश्यामं पीतकौशेयवासं … and the names (विश्वं विष्णुर्वषट्कारो …).
- **Not part of the Mahābhārata text itself.** The sa.wikisource Mahābhārata chapter that contains the Sahasranāma (`mahabharata-13-254-vishnu-sahasranama`, Anuśāsana 254 in the southern numbering) has no dhyāna verses. It runs from Vaiśampāyana's frame (vv. 1–3) through Bhīṣma's reply and a short ṛṣi/chandas passage (vv. 14–15) straight into the names (v. 16 ff.).
  - D's note "महाभारते अनुशासनपर्वणि अध्यायः १४९" (Anuśāsana chapter 149) belongs to the stotra, not to the liturgical frame around it.
  - So the popular claim that the verse is "from the Anuśāsana Parva, composed by Vyāsa" is not supported. I saw this claim in a search snippet attributed to shlokam.org, but the page itself could not be loaded.
  - The critical-edition text on GRETIL/Zenodo (13.135) could not be fetched because of a 403. The verse's absence was confirmed only in the Wikisource southern recension.
- **No purāṇa or epic source found.** None of the witnesses names a source text. T says "Author: Unknown", and its description says "probably taken from Hindu scriptures". A mantra.tips page (seen in search results, not fetched) calls it a "Traditional Vishnu Dhyana Shloka", author unknown.
  - I did not find the verse in any purāṇa chapter that I fetched.
  - **Treat it as an anonymous traditional dhyāna verse. Do not assert a purāṇic source.**
- **Other uses.** In Ś it is the first of the verses that close the printed Śāntikamalākara of Kamalākarabhaṭṭa. The verses that follow it (vv. 2–3) speak of the book's printing (मुंद्रणम्), so this closing set is probably the editor's or printer's, not Kamalākara's own. That is an inference.
- **Pairing with "यं ब्रह्मा वरुणेन्द्ररुद्रमरुतः …".** That verse is **Bhāgavata-Purāṇa 12.13.1**, spoken by Sūta at the opening of the Bhāgavata's last chapter (`bhagavata-12-13`), in śārdūlavikrīḍita metre.
  - B prints it directly after the śāntākāram verse, under the title "श्री विष्णु स्तुति", in a corrupt form ("वरुणैन्द्रु", "स्तुन्वानि", "पश्यति", "यस्यातं").
  - The Sahasranāma dhyāna sets in D, W and K do **not** include it.
  - The pairing is a popular recitation custom. **Only the śāntākāram verse is v1.**

## Meter

**Mandākrāntā**: 17 syllables per pāda, ma bha na ta ta ga ga (– – – – ⏑ ⏑ ⏑ ⏑ ⏑ – – ⏑ – – ⏑ – –), with caesura after syllables 4, 10 and 17. I scanned it by hand; Vidyut was not run.

| pāda | scan |
|---|---|
| a | śān tā kā raṃ · bhu ja ga śa ya naṃ · pad ma nā bhaṃ su re śaṃ: – – – – ⏑ ⏑ ⏑ ⏑ ⏑ – – ⏑ – – ⏑ – – |
| b | viś vā dhā raṃ · ga ga na sa dṛ śaṃ · me gha var ṇaṃ śu bhā ṅgam: – – – – ⏑ ⏑ ⏑ ⏑ ⏑ – – ⏑ – – ⏑ – – |
| c | lak ṣmī kān taṃ · ka ma la na ya naṃ · yo gi bhir dhyā na gam yaṃ: – – – – ⏑ ⏑ ⏑ ⏑ ⏑ – – ⏑ – – ⏑ – – |
| d | van de viṣ ṇuṃ · bha va bha ya ha raṃ · sar va lo kai ka nā tham: – – – – ⏑ ⏑ ⏑ ⏑ ⏑ – – ⏑ – – ⏑ – – |

All four pādas scan correctly. The metre is what rules out भुजंग°, मेघवर्ण, विष्णु भव°, लक्ष्मीकांत and पद्मानाभं (variant 4).

## Word meanings

- **G** (`greenmesg-shantakaram`): a gloss for every word, with each compound split into its members (e.g. शान्त = tranquil + आकार = form; भुजग = serpent + शयन = lying; पद्म = lotus + नाभ = navel …), plus a line-by-line meaning.
- **V** (`sssbalvikas-shantakaram`): an English word-by-word explanation and a "meaning in detail" page. The detail page is modern devotional interpretation.
- **K** (`krishnananda-vishnu-sahasranama`): a full translation, with IAST.
- **P, H, T**: full translations.
- **B**: a Hindi bhāvārtha.

## Ancient-text material for story cards (all saved with locators)

Purāṇa and Gītā texts are from sa.wikisource, using its numbering.

- **Lying on the serpent in the cosmic waters (भुजगशयनं):**
  - Bhāg. 3.8.10–11: उदाप्लुतं विश्वमिदं तदासीत् … अहीन्द्रतल्पेऽधिशयान एकः … उवास तस्मिन् सलिले.
  - Bhāg. 3.8.23: मृणालगौरायतशेषभोगपर्यङ्क एकं पुरुषं शयानम्, with the jewels on the thousand hoods lighting the waters of the end of the age (`bhagavata-3-8`).
  - Gītā 10.29: अनन्तश्चास्मि नागानां (`bhagavadgita-10`).
  - Sahasranāma name भुजगोत्तमः (MBh 13.254.36).
- **Lotus from the navel, and Brahmā (पद्मनाभं):**
  - Bhāg. 3.8.13–16: the lotus bud breaks out of the navel region (अभिद्यत नाभिदेशात्), Brahmā appears on it and gets four faces.
  - Bhāg. 3.8.17–22: Brahmā searches down the stalk and then meditates.
  - Bhāg. 3.8.32: तन्नाभिसरःसरोजं.
  - Bhāg. 12.13.10: the Bhāgavata is revealed to Brahmā ब्रह्मणे नाभिपङ्कजे स्थिताय भवभीताय (`bhagavata-12-13`).
  - Gītā 11.15: ब्रह्माणमीशं कमलासनस्थम् (`bhagavadgita-11`).
  - Names पद्मनाभोऽमरप्रभुः (MBh 13.254.21), पद्मनाभः (36), and Arjuna's पद्मनाभ सुरोत्तम (145).
- **Lord of the gods (सुरेशं):** the name सुरेशः, MBh 13.254.25 (`mahabharata-13-254-vishnu-sahasranama`).
- **Like the sky (गगनसदृशं), support of the universe (विश्वाधारं):**
  - Gītā 9.6: यथाकाशस्थितो नित्यं वायुः सर्वत्रगो महान् (`bhagavadgita-9`).
  - Gītā 13.32: यथा सर्वगतं सौक्ष्म्यादाकाशं नोपलिप्यते (`bhagavadgita-13`).
  - Gītā 11.24: नभःस्पृशं … विष्णो (`bhagavadgita-11`).
  - Bhāg. 3.8.30: चराचरौको, the form that is the dwelling of all moving and unmoving things.
- **Cloud-coloured (मेघवर्णं), beautiful limbs (शुभाङ्गम्):**
  - Bhāg. 4.24.45: स्निग्धप्रावृड्घनश्यामं सर्वसौन्दर्यसङ्ग्रहम् ("dark as a glossy rain-cloud, the sum of all beauty", Rudra's prayer) (`bhagavata-4-24`).
  - Bhāg. 3.8.24: like an emerald mountain wrapped in evening clouds.
  - Name शुभाङ्गः, MBh 13.254.78 and 99.
- **Beloved of Lakṣmī (लक्ष्मीकान्तं):**
  - VP 1.8.15–17: श्रियं च देवदेवस्य पत्नी नारायणस्य या … नित्यैवैषा जगन्माता विष्णोः श्रीरनपायिनी (Wikisource has a typo here) (`vishnu-purana-1-8`).
  - VP 1.9.99–105: Śrī rises from the churned milk-ocean on a lotus and ययौ वक्षःस्थलं हरेः.
  - VP 1.9.140–143: she accompanies every avatāra, Sītā with Rāma and Rukmiṇī with Kṛṣṇa (`vishnu-purana-1-9`).
  - Bhāg. 4.24.49: श्रियानपायिन्या … उरसोल्लसत्.
  - Names श्रीनिवासः and श्रीशः (MBh 13.254.35 and 80).
- **Lotus-eyed (कमलनयनं):**
  - Bhāg. 2.2.9: नलिनायतेक्षणं.
  - Bhāg. 4.24.46: पद्मकोशपलाशाक्षं.
  - MBh 13.254.145: पद्मपत्रविशालक्ष [sic].
- **Reached by yogis through meditation (योगिभिर्ध्यानगम्यं):**
  - Bhāg. 2.2.8–12: केचित् स्वदेहान्तर्हृदयावकाशे प्रादेशमात्रं पुरुषं वसन्तं … धारणया स्मरन्ति (`bhagavata-2-2`). This also suits the variant योगिहृद्°.
  - Bhāg. 12.13.1: ध्यानावस्थिततद्गतेन मनसा पश्यन्ति यं योगिनः.
  - Gītā 13.24: ध्यानेनात्मनि पश्यन्ति.
  - Gītā 6.15: शान्तिं निर्वाणपरमाम् (`bhagavadgita-6`).
  - Gītā 6.47: योगिनामपि सर्वेषां मद्गतेनान्तरात्मना.
- **Remover of the fear of worldly existence (भवभयहरं):**
  - Gītā 12.7: तेषामहं समुद्धर्ता मृत्युसंसारसागरात् (`bhagavadgita-12`).
  - Name भयकृद्भयनाशनः, MBh 13.254.104.
  - Bhāg. 12.13.10: Brahmā is भवभीत.
- **One Lord of all worlds (सर्वलोकैकनाथम्), and peace (शान्त°):**
  - लोकनाथं, MBh 13.254.7 (Bhīṣma's answer).
  - लोकबन्धुर्लोकनाथो, MBh 13.254.93.
  - शान्तो निष्ठा शान्तिः परायणम्, MBh 13.254.77.

## Gaps

- No Gita Press print was consulted directly. The sanskritdocuments plain URLs need a browser user-agent; with one, `doc_vishhnu/vsahasranew.html` was fetched.
- shlokam.org (`?p=112735`) renders client-side, so neither its text nor its attribution note could be read. Its attribution is known only from a search snippet, and is not saved.
- The GRETIL/Zenodo critical-edition text of Anuśāsana 13.135 returned 403. Only the Wikisource southern-recension chapter (13.254) was checked for the absence of the dhyāna verses.
- The Viṣṇu-Purāṇa 1.9 Wikisource transcription is full of OCR errors (noted in the file). Check it against a printed edition before quoting.
- The search for a purāṇic source was not exhaustive. Only the chapters listed above were fetched.
