# Text report: gayatri-mantra (full text = one verse, v1)

Retrieved 2026-12-11. The Gāyatrī (Sāvitrī) mantra is a single gāyatrī-meter ṛc, Ṛgveda 3.62.10. It is repeated as Vājasaneyi Saṃhitā 3.35 and, with the three vyāhṛtis in front, as VS 36.3. In recitation it is preceded by ॐ and bhūr bhuvaḥ svaḥ (TĀ 2.11, Manu 2.76–81). As the orchestrator decided, the dataset has one verse, v1, in four lines: the ॐ + vyāhṛti line, then one line per pāda. `fulltext/text.txt` and `v1/text.txt` are identical, and both `sources/` folders hold the same excerpts. No dictionary entries were saved, because `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| R | `gretil-rv-aufrecht` | text | GRETIL Ṛgveda (Aufrecht-based TEI file), romanized and accented. The ṛc only, with no vyāhṛtis. | 1 (ṛc) |
| W | `wikisource-rv-3-62-sayana` | commentary | sa.wikisource RV 3.62: plain and accented text, padapāṭha, Sāyaṇa's bhāṣya, and the sūkta header (ṛṣi, devatā, chandas). The ṛc only. | 1 (ṛc) |
| V | `wikisource-vs-36-3-uvata-mahidhara` | commentary | sa.wikisource VS 36.3: plain and accented text with Uvaṭa and Mahīdhara. It is the only saṃhitā place where the vyāhṛtis stand before the ṛc. No ॐ. | 1 (vyāhṛtis + ṛc) |
| V′ | `wikisource-vs-3-35-uvata-mahidhara` | commentary | sa.wikisource VS 3.35: the bare ṛc, with Uvaṭa's and Mahīdhara's full glosses. Same recension as V. | supporting |
| M | `wikisource-mahanarayana-up-33-35` | text | Mahānārāyaṇa Upaniṣad (Āndhra recension = TĀ 10) anuvāka 35: the prāṇāyāma mantra, ॐ before each of the seven vyāhṛtis and before the ṛc | 1 (ॐ + ṛc; Taittirīya सुवः) |
| T | `wikisource-ta-2-11` | text | Taittirīya Āraṇyaka 2.11: the rule for the order oṃ, then bhūr bhuvaḥ suvaḥ, then the sāvitrī. Gives the order only, not the wording. | supporting (order) |
| G | `wikisource-gopatha-1-1-32-36` | text | Gopatha Brāhmaṇa 1.1.32–36: quotes and explains each of the three pādas by name | supporting (wording, pāda division) |
| S | `shlokam-gayatri-mantra` | translation | shlokam.org (popular recitation form with ॐ and the vyāhṛtis) | popular |
| K | `wikipedia-gayatri-mantra` | text | en.wikipedia "Gayatri Mantra", Text section (accented recitation form, laid out in four lines). Modern, for layout only. | popular |

That gives five independent wording votes for the ṛc (R, W, V/V′, M, G) plus two popular ones (S, K). **They all agree word for word on the ṛc.** The prefix comes as "ॐ भूर्भुवः स्वः" in S and K. V has "भूर्भुवः स्वः" without ॐ. M has "ॐ भूः । ॐ भुवः । ओꣳ सुवः …" in its Taittirīya form, and T gives the order ॐ → भूर्भुवः सुवः → sāvitrī. Manu 2.78 and 2.81 (`gretil-manusmrti`) describe the sāvitrī as "vyāhṛtipūrvikā" and "oṃkārapūrvikās tisro mahāvyāhṛtayaḥ … tripadā caiva sāvitrī".

## Chosen text (`text.txt`)

ॐ भूर्भुवः स्वः ।
तत्सवितुर्वरेण्यं
भर्गो देवस्य धीमहि ।
धियो यो नः प्रचोदयात् ॥

## Punctuation: one change from the orchestrator's layout

**Line 2 has no daṇḍa.** No witness puts a daṇḍa after वरेण्यं. Every Devanagari witness marks only the half-verse: R and W have `… धीमहि । धियो … ॥`, and so do V, V′ and M. K uses the four-line layout but has no mark after वरेण्यं, and S has no daṇḍas at all. Following the majority, `text.txt` keeps the four-line layout but drops that daṇḍa. The skeleton parser handles a line with no daṇḍa (`end: ""`).
- The other daṇḍas are supported. The **। after स्वः** is in V's plain text (`भूर् भुवः स्वः ।`), and M puts । after each ॐ-vyāhṛti. K and S have no mark there, so the support is weak, but it is the only punctuation any witness uses. The **। after धीमहि** and the **final ॥** appear in all Devanagari witnesses.
- **Owner's choice:** if a mark at the end of every line is preferred for display, `तत्सवितुर्वरेण्यं ।` is harmless, but no source has it. G names the three pādas exactly as lines 2–4 divide them: "तत् सवितुर् वरेण्यम् इति सावित्र्याः प्रथमः पादः", "भर्गो देवस्य धीमहीति … द्वितीयः पादः" and "धियो यो नः प्रचोदयाद् इति … तृतीयः पादः". This is ancient support for one pāda per line.

## Orthographic and display points (for the human to confirm)

1. **वरेण्यं (anusvāra) vs वरेण्यम्.** In front of भर्गो, W, V, V′, M, S and K all write the anusvāra वरेण्यं. R (roman) keeps `vareṇyam bhargo` with m. The padapāṭha in W has वरेण्यम्, and G has `वरेण्यम्` in 1.1.32 and 1.1.34. Because वरेण्यं now ends a display line, वरेण्यम् would also be correct. `text.txt` follows the majority of witnesses with वरेण्यं. Owner to decide whether the line-final form should be वरेण्यम्.
2. **स्वः vs सुवः.** The Taittirīya texts (M, T, and TU 1.5 in `wikisource-tu-1-5`) write सुवः, a disyllable. VS 36.3, Manu (`svar`), ŚB 2.1.4 and the popular witnesses write स्वः. `text.txt` has स्वः.
3. **भूर्भुवः स्वः spacing.** V's plain text has `भूर् भुवः स्वः`. V's accented text, S and K have `भूर्भुवः स्वः`. `text.txt` follows the joined form, which is spacing only.
4. **ॐ.** No saṃhitā puts ॐ in front, and the Vājasaneyi has only the vyāhṛtis (V). The ॐ comes from the recitation rule (T: "ओमिति प्रतिपद्यत … भूर्भुवः स्वरित्याह … अथ सावित्रीं गायत्रीं त्रिरन्वाह"; Manu 2.81) and from M, S and K. It is part of the text here because the orchestrator chose the recited form. `text.txt` uses the single character ॐ (U+0950). M also writes the spelled-out ओꣳ / ओम्.
5. **Vedic accents.** R, W, V, V′ and K give svaras, and `text.txt` has none. RV (W): तत्स॑वि॒तुर्वरे॑ण्यं॒ भर्गो॑ दे॒वस्य॑ धीमहि । धियो॒ यो न॑ः प्रचो॒दया॑त्. VS 3.35 and 36.3 (V′, V) have the same marks. Wikisource types the visarga with an ASCII colon in `न॑:` / `भूर्भुव॒: स्व॒:`. VS 36.3 (V): भूर्भुव॒: स्व॒: तत्स॑वि॒तुर्वरे॑ण्यं॒ …
6. **Typing slips in the witnesses (not variants).** V′ plain text has `प्रचोदयत्`, while its own accented line has प्रचो॒दया॑त्. T prints `भूर्भुवुः`. G notes a manuscript reading प्रचोदयन्त्, and Sāyaṇa quotes Gopatha as `प्रचोदयत्सविता`. Both of those are in the Gopatha's paraphrase verse, not in the mantra.
7. **Numbering.** `text.txt` ends with a bare ॥ because there is only one verse.
8. **Padapāṭha.** W: `तत् । सवितुः । वरेण्यम् । भर्गः । देवस्य । धीमहि । धियः । यः । नः । प्रऽचोदयात्`. Only प्र-चोदयात् is split.

## Meter

**Gāyatrī.** W's header says "गायत्री, १-३ त्रिष्टुप्", and Sāyaṇa adds "शिष्टाः पञ्चदश गायत्र्यः". Uvaṭa (V′) calls it "सावित्री गायत्री". M has "गायत्री चतुर्विंशत्यक्षरा त्रिपदा". Counted by hand:

| line | text | syllables |
|---|---|---|
| 1 | ॐ भूर्भुवः स्वः | 5 (oṃ · bhūr · bhu · vaḥ · svaḥ). Not part of the meter: two yajus/prefix elements (Uvaṭa, Mahīdhara: "भूर्भुवः स्वः (त्रीणि) यजूंषि"). |
| 2 | तत्सवितुर्वरेण्यं | **7** as written (tat · sa · vi · tur · va · reṇ · yaṃ); **8** read va·re·ṇi·yam |
| 3 | भर्गो देवस्य धीमहि | 8 |
| 4 | धियो यो नः प्रचोदयात् | 8 |

The ṛc therefore has 23 written syllables, and 24 = 3 × 8 once pāda a is resolved. Piṅgala's rule for this is Chandaḥsūtra 3.2 "इयादिपूरणः" (`wikisource-pingala-3`): a short pāda is filled out by reading -iy-/-uv- for y/v. The Upaniṣads count the same way. In BU 5.14.1–3 (`wikisource-bu-5-14`), "भूमिरन्तरिक्षं द्यौः" and "प्राणोऽपानो व्यान" are each said to be "अष्टाक्षराणि", which only works with di-yauḥ and vi-āna. Expect an automatic scan to flag line 2 at 7 syllables and line 1 as unmetrical. Both are Vedic norms, not textual problems, so set pada_count and meter_irregular accordingly. Vidyut was not run.

## Readings in the ancient commentaries

The full texts are in the source files. In summary:

- **tat.** Uvaṭa (V′) says "तदिति षष्ठ्या विपरिणम्यते", so *tat* stands for *tasya* ("of that [Savitṛ]"). Mahīdhara has "तदिति षष्ठ्यर्थे". Sāyaṇa (W) gives first "तत् तस्य … देवस्य", then "यद्वा । तत् इति भर्गोविशेषणम्", where *tat* qualifies *bharga*: "that splendour".
- **savituḥ.** Sāyaṇa: "सर्वान्तर्यामितया प्रेरकस्य जगत्स्रष्टुः परमेश्वरस्य". In his alternative reading: "सवितुः सर्वस्य प्रसवितुः … सूर्यस्य". Uvaṭa: "सर्वस्य प्रसवदातुः । आदित्यान्तरपुरुषस्य … हिरण्यगर्भोपाध्यवच्छिन्नस्य वा विज्ञानानन्दस्वभावस्य वा ब्रह्मणः". Mahīdhara: "प्रेरकस्यान्तर्यामिणो …". G 1.1.33 lists savitṛ/sāvitrī pairs: mind/speech, fire/earth, wind/mid-air, sun/sky, moon/stars, day/night and others.
- **vareṇyam.** Sāyaṇa: "सर्वैः उपास्यतया ज्ञेयतया च संभजनीयं". Uvaṭa: "वरणीयम्". Mahīdhara: "वरणीयं सर्वैः प्रार्थनीयं".
- **bhargaḥ.** Sāyaṇa: "अविद्यातत्कार्ययोर्भर्जनाद्भर्गः स्वयंज्योतिः परब्रह्मात्मकं तेजः". In his alternative: "पापानां तापकं तेजोमण्डलं". In another: bhargas = food ("भर्गःशब्देनान्नमभिधीयते"), citing Gopatha "वेदांश्छन्दांसि सवितुर्वरेण्यं भर्गो देवस्य कवयोऽन्नमाहुः" (G 1.1.32). He derives it from √bhrasj "पाके" + asun. Uvaṭa: "भर्गशब्दो वीर्यवचनः" (citing ŚB 5.4.5.1 "वीर्यं वै भर्गः"), "तेन हि पापं भृज्जति दहति", or tejas, or "मण्डलं पुरुषो रश्मय इत्येतत्त्रितयम्". Mahīdhara: "सर्वपापानां सर्वसंसारस्य च भर्जनसमर्थं तेजः".
- **devasya.** Sāyaṇa: "द्योतमानस्य". Uvaṭa: "दानादिगुणयुक्तस्य". Mahīdhara: "द्योतनात्मकस्य".
- **dhīmahi.** Sāyaṇa: "वयं ध्यायामः", or "ध्येयतया मनसा धारयेम". In the food reading: "धारयामः". Grammar: from √dhyai with Vedic saṃprasāraṇa, or from √dhī "आधारे". Uvaṭa: "ध्यायामः चिन्तयामः । निदिध्यासं तद्विषयं कुर्म इति यावत्". Mahīdhara: "वयं धीमहि ध्यायामः".
- **dhiyaḥ.** Sāyaṇa: "कर्माणि धर्मादिविषया वा बुद्धीः" (and, following the Gopatha, कर्माणि). Uvaṭa: "धीशब्दो बुद्धिवचनः कर्मवचनो वा वाग्वचनश्च". Mahīdhara: "बुद्धीः कर्माणि वा".
- **yaḥ.** For Sāyaṇa and Uvaṭa this is first "यः सविता". Both also allow a gender switch (लिङ्गव्यत्यय), reading "यद्भर्गः", that is, the splendour itself urges our minds.
- **naḥ.** Sāyaṇa: "अस्माकम्". Uvaṭa and Mahīdhara: "नोऽस्माकम्".
- **pracodayāt.** Sāyaṇa: "प्रेरयेत्", a leṭ form of codayati with āṭ, glossed in the other reading as "प्रेरयति". Uvaṭa: "प्रकर्षेण चोदयति प्रेरयति". Mahīdhara: "प्रेरयति सत्कर्मानुष्ठानाय".
- **The sentence.** Uvaṭa and Mahīdhara set out three ways to construe it. (1) "We meditate on that splendour of Savitṛ, who urges our minds." (2) Two sentences: "We meditate on the splendour, and on him who urges our minds; that is Savitṛ himself." (3) With yaḥ read as yad: "we meditate on the splendour that urges our minds". Sāyaṇa gives the same options.
- **bhūḥ, bhuvaḥ, svaḥ.** Uvaṭa and Mahīdhara on VS 36.3 only classify them ("भूर्भुवः स्वः यजूंषि" / "त्रीणि यजूंषि") and gloss nothing. No Sāyaṇa gloss of the vyāhṛtis was fetched, since his TĀ commentary is not online here. The ancient meanings come from the texts:
  - TU 1.5 (`wikisource-tu-1-5`): भूः = this world, fire, the ṛcs and prāṇa. भुवः = mid-air, wind, the sāmans and apāna. सुवः = yonder world, the sun, the yajus and vyāna.
  - ŚB 2.1.4.11–13 (`wikisource-sb-2-1-4`): by saying भूः, भुवः and स्वः Prajāpati brought forth this earth, the mid-air and the sky.
  - Manu 2.76: Prajāpati milked a, u, m and bhūr bhuvaḥ svar from the three Vedas.
  - BU 5.14.1: the first gāyatrī foot = "भूमिरन्तरिक्षं द्यौः".
  - G 1.1.34–36 links pāda a with earth and ṛc, pāda b with mid-air and yajus, and pāda c with sky and sāman.

## Attribution and ritual context

- **Ṛṣi Viśvāmitra Gāthina.** W's header reads "गाथिनो विश्वामित्रः". Sāyaṇa: "कृत्स्नस्य विश्वामित्र ऋषिः" (of the whole sūkta, except that the last tṛca, vv. 16–18, may be Jamadagni's). Mahīdhara (V′): "विश्वामित्रदृष्टा सावित्री गायत्रीजपे विनियुक्ता". M 35.1: "गायत्री छन्दो विश्वामित्र ऋषिः सविता देवता".
- **Devatā Savitṛ.** W's header assigns vv. 10–12 to सविता, and the anukramaṇī quoted by Sāyaṇa makes the fourth tṛca सावित्र.
- **Śrauta use.** Sāyaṇa (W) gives the Āśvalāyana Śrautasūtra rules 8.1.18 and 7.6.6. Verses 10–11 are the 2nd and 3rd verses of the opening tṛca of the Vaiśvadeva śastra on the sixth day of the daśarātra. On the second day of the abhiplava and pṛṣṭhya ṣaḍahas they are its 1st and 2nd verses.
- **Svādhyāya / brahmayajña.** T (TĀ 2.11): begin with ओम्, then भूर्भुवः सुवः ("एतद्वै वाचः सत्यम्"), then recite the sāvitrī gāyatrī three times, "पच्छोऽर्धर्चशोऽनवानम्", that is, by pādas, by half-verses and in one breath.
- **Upanayana.**
  - ŚB 11.5.4.6–14 (`wikisource-sb-11-5-4`): "अथास्मै सावित्रीमन्वाह". It was once taught a year after initiation, later after six months, 24 days, 12, 6 or 3 days, and for a brāhmaṇa at once. The teacher "becomes pregnant" with the student, who is born "सावित्र्या सह". It must be taught as a gāyatrī, not as an anuṣṭubh (11.5.4.13; BU 5.14.5 says the same).
  - M 35.1: "… उपनयने विनियोगः".
  - Manu 2.38–39: the sāvitrī must not be let lapse past age 16 for a brāhmaṇa, 22 for a kṣatriya and 24 for a vaiśya. Those who let it lapse are "सावित्रीपतिताः", that is, vrātyas.
  - Śrīdhara on BG 10.35: "द्विजत्वापादकत्वेन".
- **Sandhyā.**
  - Manu 2.78: one who knows the Veda and mutters the syllable and the vyāhṛti-prefixed sāvitrī at the two sandhyās gains the merit of the Veda.
  - Manu 2.101–102: stand reciting the sāvitrī at the morning sandhyā until the sun is seen, and sit at the evening one until the stars appear. This removes the night's and the day's faults.
  - Manu 2.79: a thousandfold recital outside (bahiḥ) for a month frees one from great sin, "like a snake from its skin".
  - Manu 2.81: oṃ + the three vyāhṛtis + the three-footed sāvitrī = "ब्रह्मणो मुखम्".
  - M 34: the āvāhana "आयातु वरदा देवी … गायत्री छन्दसां माता" and "सन्ध्याविद्ये". M 35 is the prāṇāyāma mantra.
- **Upaniṣads.**
  - BU 5.14 (`wikisource-bu-5-14`) puts a meditation on each of three eight-syllable feet: earth-mid-air-sky, ṛc-yajus-sāman, and prāṇa-apāna-vyāna. The fourth, "visible" foot is the sun, "परोरजा य एष तपति". The gāyatrī "protects the gayas (prāṇas)": "प्राणा वै गयाः … तत्प्राणांस्तत्रे … तस्माद्गायत्री नाम". 5.14.5: teach it as gāyatrī, not anuṣṭubh. 5.14.8: Janaka and Buḍila; the gāyatrī's mouth is fire, so the knower burns up all his sin.
  - ChU 3.12 (`wikisource-chu-3-12`): "गायत्री वा इदꣳ सर्वं भूतम्"; gāyatrī is speech, which "sings and protects" ("गायति च त्रायते च"). It is the earth, the body and the heart, four-footed and sixfold, and it leads to "पादोऽस्य सर्वा भूतानि त्रिपादस्यामृतं दिवि" (the Puruṣa verse). This khaṇḍa is about gāyatrī as meter and speech in general, not about RV 3.62.10 in particular.
- **Bhagavad Gītā 10.35** (`wikisource-bg-10-35`): "बृहत्साम तथा साम्नां गायत्री छन्दसामहम्". Śaṅkara: "गायत्र्यादिच्छन्दोविशिष्टानामृचां गायत्री ऋक् अहम्". Śrīdhara: gāyatrī is foremost because it confers twice-born status and because it fetched the soma ("द्विजत्वापादकत्वेन सोमाहरणेन च"). Madhusūdana tells the soma story at length (ŚB) and quotes ChU 3.12.1. Neither commentator names RV 3.62.10 explicitly.

## Gaps

- **greenmesg.org was not fetched.** The live site serves a bot check, and the Wayback fetch was blocked by the permission system. There is no saved greenmesg file.
- **sanskritdocuments.org.** Its Sandhyāvandanam PDF was downloaded, but it could not be read (no PDF renderer is available here), so it is not a witness. No HTML/ITRANS page for the bare mantra was found.
- **Wikipedia (K)** was read through a summarising fetch tool. The Devanagari block is quoted, but its prose notes are paraphrase. It is modern and used only for layout, so do not cite it.
- **Commentaries not fetched.** No Sāyaṇa commentary on TĀ 10 / MNU or on TU 1.5, so there is no Sāyaṇa gloss of the vyāhṛtis. No Śaṅkara on BU 5.14 or ChU 3.12.
- **Gṛhyasūtra teaching rules not fetched** (Pāraskara, Āśvalāyana, Gobhila). ŚB 11.5.4 and Manu cover upanayana.
- **Other saṃhitā occurrences not fetched or located:** Sāmaveda, Taittirīya Saṃhitā, Maitrāyaṇī Saṃhitā. VS covers the Yajurveda.
- No printed edition was read from page images. All the witnesses are digital.
