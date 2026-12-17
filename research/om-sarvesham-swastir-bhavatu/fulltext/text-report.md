# Text report: om-sarvesham-swastir-bhavatu (full text = one verse, v1)

Retrieved 2026-12-16. The prayer is four short prose wishes, each beginning सर्वेषां, plus the recited close "ॐ शान्तिः शान्तिः शान्तिः". The dataset has one verse, v1. `fulltext/text.txt` and `v1/text.txt` are identical, and both `sources/` folders hold the same excerpts. No dictionary entries were saved, because `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| S | `shlokam-sarvesham-svasthirbhavathu` | translation | shlokam.org: five lines, word meanings, introduction | 1 |
| G | `greenmesg-om-sarvesham-swastirbhavatu` | translation | greenmesg.org: five lines with dandas, line meanings (read through the WebFetch tool; direct download hit a bot check) | 1 |
| W | `wikipedia-shanti-mantras-puranas` | translation | English Wikipedia "Shanti Mantras", section "Puranas" | 0.5: its English is word for word G's, so they share material. Its Devanagari spacing differs |
| B | `bhaktibharat-om-sarvesham-svastir-bhavatu` | translation | bhaktibharat.com, Hindi and English pages | 0.5: its transliteration scheme is G's ("Svastir-Bhavatu", "Manggalam"), its Devanagari has misspellings, and its English translation belongs to a different prayer |
| A | `advaita-l-svasti-vs-svastih` | commentary | Advaita-L list, 2021: a scholar quotes the four lines and asks about svasti/svastiḥ. Replies settle the grammar | 1 for the four lines (it has no ॐ and no close) |
| F | `fpj-sarveshaam-swastir-bhavatu` | commentary | Free Press Journal, 2021: roman only. States the Bṛhadāraṇyaka attribution | roman only: supports the words, not the spelling |
| Y | `path2yoga-sivananda-closing-prayers` | translation | Sivananda closing-prayer sequence, roman only | roman only. Shows the appended-lines form |
| — | `gretil-brhadaranyaka-svasti-absent` | text | GRETIL BU (Kāṇva) with Śaṅkara: the prayer is **absent** | negative |
| — | `sanskritdocuments-shaantipaatha` | text | sanskritdocuments.org collection of the Vedic śānti-pāṭhas (and its svastivācana page): the prayer is **absent** | negative. Also gives the Vedic स्वस्तिर्मानुषेभ्यः |
| — | `chaukhamba-garuda-purana-pretakalpa-35` | text | Garuḍa Purāṇa (Chaukhamba), Pretakalpa 35.51: "सर्वेषां मङ्गलं भूयात्" | parallel only |

**Agreement (checked by script on NFC text, ignoring spaces and dandas).** S, G and W match the chosen text letter for letter. (For W, the OE sign is read as an anusvāra; see below.) B differs only by misspellings: सर्वेशां ×4 and पुर्णं. A lacks the opening ॐ and the close and has the typo मड्गलं. F and Y (roman) have the same words in the same order.

## Chosen text (`text.txt`)

ॐ सर्वेषां स्वस्तिर्भवतु ।
सर्वेषां शान्तिर्भवतु ।
सर्वेषां पूर्णं भवतु ।
सर्वेषां मङ्गलं भवतु ।
ॐ शान्तिः शान्तिः शान्तिः ॥

**Line breaks.** There are five display lines: one per सर्वेषां clause, then the close. Every witness breaks the lines exactly at the four clauses (S, G, W, B, A, F, Y). None pairs them into half-verses.

**Dandas.** G, W and B put । after each of the four clauses and ॥ after the close, and that is followed here. A ends clause 4 with ॥ because its text has no close. S prints no dandas.

## Variants

**Spacing after the anusvāra (display only, owner to confirm).** S, G and B write पूर्णंभवतु / मङ्गलंभवतु joined. W and A write पूर्णं भवतु / मङ्गलं भवतु spaced. The count is 3 to 2 for joining, but G and B share material, so the real count is about even. **Chosen: spaced.** A word-final anusvāra is normally followed by a space in printed Sanskrit. All transliterations (S's IAST excepted) also split the words (G/B "Puurnnam-Bhavatu", W "pūrṇaṃ bhavatu", F, Y). स्वस्तिर्भवतु and शान्तिर्भवतु stay joined in every witness, because the visarga became र् by sandhi. If the owner prefers the joined look of S/G, use `सर्वेषां पूर्णंभवतु । सर्वेषां मङ्गलंभवतु ।`. The words do not change.

**स्वस्तिर् (svastiḥ) vs स्वस्ति (svasti).** Every witness has स्वस्तिर्भवतु. "Svasti bhavatu" appears only in some recording titles seen in search results (e.g. an Audible track "Sarvesham Svasti Bhavatu"). Those are not saved and not counted. A asks whether it should be स्वस्ति भवतु, since svasti is usually the indeclinable. The replies in the same thread settle it: svasti also has declined feminine (and neuter) forms. Apte gives the feminine with examples from the Mahābhārata and the Bhāgavata (Bhat). The Vedic śānti "तच्छं योरावृणीमहे" itself has दैवी स्वस्तिरस्तु नः । स्वस्तिर्मानुषेभ्यः (Subrahmanian, and `sanskritdocuments-shaantipaatha` item ६). So स्वस्तिः here is feminine nominative singular, "well-being", the subject of भवतु, and स्वस्तिर्भवतु is correct. **Chosen: स्वस्तिर्भवतु.**

**पूर्णम्.** All witnesses have पूर्णं (B misspells it पुर्णं). No other word was found in this slot.

**Order of the four lines.** svasti, śānti, pūrṇa, maṅgala in every witness. No other order was found.

**Opening ॐ and the close.** S, G, W, B, F and Y open with ॐ and end with ॐ शान्तिः शान्तिः शान्तिः. A, the only one quoting it as a bare text, has neither. Keep both, as for the other śānti prayers in the dataset. Mark line 5 as the recited close. F writes the close "OM Shanti, Shanti, Shanti Hi"; the "Hi" is a sung release of the visarga, not a word.

**Appended prayers.** In the Sivananda closing sequence (Y), the four lines run straight on into सर्वे भवन्तु सुखिनः … मा कश्चिद्दुःखभाग्भवेत्, then असतो मा सद्गमय…, then पूर्णमदः…, and only then the śānti close. Shlokam (S) presents सर्वे भवन्तु सुखिनः as a separate shloka right before this one. These are separate prayers chanted together, so they are not included. (सर्वे भवन्तु सुखिनः is already its own stotram in the dataset.)

## Origin: what is known

**Summary: no ancient source is known. The common attribution to the Bṛhadāraṇyaka Upaniṣad or "the Vedas" is false. It is a modern liturgical prayer whose author and date are unknown.**

1. **Not in the Bṛhadāraṇyaka.** The full GRETIL BU (Kāṇva, with Śaṅkara's bhāṣya) has **no occurrence of svasti at all**, and the only "maṅgal" is Śaṅkara's "amaṅgala". The popular claim (F; a search snippet attributed to shlokam.org) gives no locator. The BU's own śānti is पूर्णमदः (BU 5.1.1). The shared word pūrṇam and the shared close may explain the mix-up, but that is a guess.
2. **Not among the Vedic śānti-pāṭhas.** The sanskritdocuments.org collection of the śānti-pāṭhas of all four Vedas and the Upaniṣads does not contain it, and neither does its svastivācana page. The prayer has no svaras in any witness, unlike the Vedic śāntis.
3. **A scholar's statement.** R. K. Dwivedula on Advaita-L (2021): "Incidentally this prayer's source is untraceable." None of the replies named a source.
4. **The "Puranas" label** in Wikipedia (W) names no purāṇa and cites none. Its translation is credited to Swami Abhedananda (Ramakrishna Vedanta Math), and G has the same English lines. That points to modern Ramakrishna-order liturgy as a channel, not to a purāṇa.
5. **Modern liturgical use, verified.** It is part of the Sivananda-tradition closing prayers (Y). Search snippets also place it at the end of satsang at Yoga Vidya and at the Sivananda Ashram, Rishikesh; those pages were not fetched. Popular sites file it as a "śānti mantra" (S, G, B, F).
6. **Ancient parallels (not sources).**
   - The Vedic **स्वस्तिर्मानुषेभ्यः** ("well-being to humans") in the śānti "तच्छं योरावृणीमहे" (`sanskritdocuments-shaantipaatha` item ६). Subrahmanian locates it at "तैत्तिरीयारण्यक १.९.७"; that locator was not verified. It is the model for the feminine स्वस्तिः with a "to whom" phrase.
   - The Garuḍa Purāṇa, Chaukhamba edition, Pretakalpa 35.51: **सर्वेषां मङ्गलं भूयात्** ("may there be good fortune for all"), the first quarter of the सर्वे भवन्तु सुखिनः benediction. It is the closest verified ancient wording to line 4. It is not in the Veṅkaṭeśvara/GRETIL recension (see research/sarve-bhavantu-sukhinah).
   - **Claimed, not verified:** Lakṣmīnārāyaṇa Saṃhitā 1.356.147, said by a search summary to end "śāntirbhavatu nityaśaḥ" (wisdomlib returned 403); and Skanda Purāṇa 2.2.25.70 "svasti bhavatu viprebhyaḥ svastirājñe 'stu nityaśaḥ" (search snippet only). Neither is this prayer. At most they show the "svasti/śānti + bhavatu/astu" idiom in late purāṇic Sanskrit.

**For the site (ancient-only citations).** There is nothing ancient to cite as the source. If anything is shown, use the parallels: the Vedic "स्वस्तिर्मानुषेभ्यः" (once its locator is verified) and the Garuḍa "सर्वेषां मङ्गलं भूयात्", stated as parallels. Do not cite the BU.

## Meter

**Prose, no chandas.** The clauses have 8, 8, 8 and 9 syllables (sar-ve-ṣāṃ svas-tir-bha-va-tu; …śān-tir-bha-va-tu; …pūr-ṇaṃ-bha-va-tu; …maṅ-ga-laṃ-bha-va-tu). The first three look like anuṣṭubh quarters by count, but the weights do not fit. Syllables 5–7 are heavy, light, light (-tir bha va), which is neither the pathyā pattern for odd quarters (light, heavy, heavy) nor for even ones (light, heavy, light), and clause 4 has nine syllables. Treat it like the prose yajus mantras: a meter without an id and no pada_count (see memory "Prose yajus mantras"). The leading ॐ also makes it meter_irregular (memory "Opening Om meter"). The close is seven syllables, outside any meter.

## Word-by-word material

- **English:** S gives word meanings (सर्वेषाम् for all, स्वस्तिः well-being, भवतु may it be, शान्तिः peace, पूर्णम् fulfillment, मङ्गलम् auspiciousness). F gives a looser word list (Swastir "good health or well-being and happiness", Mangalam "prosperity, abundance or spiritual success"). G/W give line meanings ("May there be Well-Being in All…"), and Y gives "May auspiciousness be unto all… fullness… prosperity".
- **Hindi:** none found. Bhaktibharat's Hindi page has the text only.
- **Glossing points for drafters.** सर्वेषाम् is the "of/for all" form of सर्व (plural), the person for whom the good thing comes about. It is not "in all", which is what G/W's "in All" suggests. Each clause is "X be for all", with X as the subject of भवतु. स्वस्तिः is the declined feminine noun (see the variant note), and पूर्णम् and मङ्गलम् are neuter nouns, "fullness" and "auspiciousness/good fortune". पूर्णम् as a noun ("fullness, completeness") is unusual; it echoes पूर्णमदः, but that link is interpretation, not attested.

## Gaps

- greenmesg.org (G) blocked direct download with a bot check. Its Devanagari comes from the WebFetch tool's rendering. Check in a browser before quoting letter-exact.
- The "shlokam.org says Bṛhadāraṇyaka" snippet could not be confirmed: https://shlokam.org/?p=112729 rendered empty, and the live shloka page does not say it.
- wisdomlib (Lakṣmīnārāyaṇa Saṃhitā, Skanda) returned 403, so those leads are unverified.
- No printed liturgical book (Ramakrishna Math "Mantra Pushpam", Divine Life Society prayer books) was checked, so the earliest printed occurrence and any author remain unknown. Swami Sivananda's "Japa Yoga" (archive.org full text) does not contain the prayer.
- The Taittirīya Āraṇyaka locator for तच्छं योरावृणीमहे comes from a list post and was not checked against a TA edition.
