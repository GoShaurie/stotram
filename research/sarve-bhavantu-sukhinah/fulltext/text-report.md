# Text report: sarve-bhavantu-sukhinah (full text = one verse, v1)

Retrieved 2026-12-13. The prayer is one anuṣṭubh verse plus the recited close "ॐ शान्तिः शान्तिः शान्तिः". The dataset has one verse, v1. `fulltext/text.txt` and `v1/text.txt` are identical, and both `sources/` folders hold the same excerpts. No dictionary entries were saved, because `checks dict` handles those.

## Text witnesses

| siglum | source id | kind | what it is | vote |
|---|---|---|---|---|
| S | `shlokam-sarve-bhavanthu-sukhinah` | translation | shlokam.org: recited form, four pāda lines, word meanings | 1 |
| G | `greenmesg-om-sarve-bhavantu-sukhinah` | translation | greenmesg.org: recited form, line-by-line English | 1 |
| B | `bhaktibharat-om-sarve-bhavantu-sukhinaha` | translation | bhaktibharat.com, Hindi and English pages | 0.5: its English transliteration is identical to G's, so they share material. Its Devanagari is spaced differently |
| M | `mantratips-sarve-bhavantu-sukhinah-hi` | translation | mantra.tips (Hindi): two half-verse lines, phrase meanings, pada split | 1 |
| P | `chaukhamba-garuda-purana-pretakalpa-35` | text | Garuḍa Purāṇa, Chaukhamba edition (ed. Rāmatej Pāṇḍey), Pretakalpa 35.51, archive.org OCR | 1 for lines 2–4. Line 1 differs |
| U | `sarup-nirukta-indices-uvata-colophon` | text | copyist's colophon in a 1407 CE manuscript of Uvaṭa's Mantrabhāṣya, transcribed by Sarup (1929) | 1 for lines 1–3. Line 4 differs |
| — | `gretil-garuda-purana-2-49` | text | GRETIL Garuḍa Purāṇa (Veṅkaṭeśvara text): the verse is **absent** | negative |
| — | `gretil-brhadaranyaka-1-4-14` | text | GRETIL BU with Śaṅkara: the verse is **absent**. 1.4.14 is about dharma | negative |
| — | `gretil-bower-manuscript-vi-4`, `gretil-mahamayuri-vidyarajni`, `gretil-mahamantranusarini-3-16`, `gretil-nityakarmapujavidhi` | text | Buddhist protective-verse parallels (see below) | parallel |
| — | `bvparishat-sarve-bhavantu-mula`, `superprof-sarve-bhavantu-history` | commentary | scholars' list discussion, and a blog that copies it. Used for leads and variants only | — |

**Agreement (checked by script, ignoring spaces and dandas).** S and G match the chosen text letter for letter. M matches it except that M has no opening ॐ. B differs only in writing `कश्चित् दुःख भाग्भवेत्` (unsandhied -त्, and a wrong space inside the compound).

## Chosen text (`text.txt`)

ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ।
सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत् ॥
ॐ शान्तिः शान्तिः शान्तिः ॥

There are three display lines: two half-verse lines and the recited close, which is the user-requested sung form. S, G and B print the verse on four pāda lines, and M prints it on two. The daṇḍas are । after the first half and ॥ after the second. Set `pada_count` to 2 for the half-verse lines (see memory "Long meters need pada_count").

## Variants

**Line 1, first quarter (pāda a):**
- **सर्वे भवन्तु सुखिनः**: S, G, B, M, U (1407 CE colophon), and bvparishat posters. This is the majority reading and is **chosen**.
- **सर्वेषां मङ्गलं भूयात्**: P (Garuḍa Purāṇa, Chaukhamba). It is the only purāṇic text verified.
- **सर्वेऽत्र सुखिनः सन्तु**: bvparishat 2010 opening post, and Aklujkar's rendering. This is reported only.
- **सर्वेऽपि सुखिनः सन्तु**: bvparishat 2010 (Jagannatha S, from the Rāmāyaṇa-pārāyaṇa dhyāna ślokas). This is reported only.
- **सर्वे कुशलिनः सन्तु**: Itihāsasamuccaya āśīrvacana 2, per Hari Parshad Das, copied by superprof and vedicfeed. **Not verified.**
- Buddhist parallels: **सर्वे वै सुखिनः सन्तु** (Mahāmāyūrī, Mahāmantrānusāriṇī, Nityakarmapūjāvidhi), and **sarve satvāḥ sukho bhontu** (Bower MS, Hybrid Sanskrit).

**Line 1, second quarter (pāda b):** All witnesses read **सर्वे सन्तु निरामयाः**. The one exception is the Bower MS, which has "sarve bhontu anāmayā", and the blog typo "निराम्याः" is ignored.

**Line 2, third quarter (pāda c):** All witnesses read **सर्वे भद्राणि पश्यन्तु**. The Garuḍa OCR's "पद्यन्तु/पदयन्तु/परयन्तु" are OCR errors for पश्यन्तु.

**Line 2, fourth quarter (pāda d):**
- **मा कश्चिद्दुःखभाग्भवेत्**: S, G, M, P (also bvparishat 2015, and Jagannatha 2010 as "दुःखभाग् भवेत्"). This is **chosen**.
- **मा कश्चिद् दुःखमाप्नुयात्**: bvparishat 2010 opening post, as an alternative. This is reported only and was not found in any text consulted.
- **मा कश्चित्कष्टमाप्नुयात्**: U (the 1407 colophon; the OCR reads "कश्रित्कश्माप्जुयात्", and superprof/vedicfeed give it as कष्टमाप्नुयात्).
- **मा कश्चित् पापम् आगमत्(उ)** / **āchare**: the Buddhist parallels ("let no evil come to anyone" / "let no one do evil").

**Spacing and sandhi (no change in words).** The pada split is मा । कश्चित् । दुःखभाक् । भवेत्. The sandhi is कश्चित् + दुःख- → कश्चिद्दुःख-, and दुःखभाक् + भवेत् → दुःखभाग्भवेत्. S, G and M write it joined. P writes "कश्चिद् दुःखभाग्भवेत्" (with a space), and B writes "कश्चित् दुःख भाग्भवेत्", which is wrong because it splits दुःखभाक्. S's transliteration "duḥkha bhāgbhavet" has the same faulty spacing; its own word list gives the right split (दुःखभाग् / भवेत्). `text.txt` follows the joined majority. **Owner may prefer** `मा कश्चिद् दुःखभाग्भवेत्` for readability. That is a display choice only.

**ॐ and the śānti line: liturgical additions.** No ancient witness has them. P, U and the Buddhist texts all lack the opening ॐ and the closing ॐ शान्तिः ×3. All popular witnesses have the close (S, G, B, M), and S, G and B also open with ॐ (M does not). Keep both, as for Om Dyauh Shanti, but mark line 3 as the recited close. (The words "ॐ शान्तिः शान्तिः शान्तिः" are attested ancient at Taittirīya Āraṇyaka 4.42.37; see `research/om-dyauh-shanti/fulltext/sources/wikisource-ta-4-42.md`.)

## Where the verse occurs (verified vs claimed)

**Verified:**
1. **Garuḍa Purāṇa, Uttarakhaṇḍa (Pretakalpa) 35.51, Chaukhamba edition** (P; archive.org `garudapurana`, leaf n435, printed p. 408). It is the closing benediction of the Pretakalpa and of the book. Before it, the sages praise Sūta after drinking his "Vaiṣṇava nectar of speech" (35.50), and Viṣṇu-maṅgala verses come before that ("मङ्गलं भगवान् विष्णुः…", 35.46). It is followed by verse 52 and the colophon "इति श्रीगारुडे महापुराणे प्रेतकल्पे पञ्चत्रिंशोऽध्यायः". The text reads **सर्वेषां मङ्गलं भूयात्** in the first quarter. The verse is unnumbered between ॥५०॥ and ॥५२॥, so it is 51. The editor's introduction cites it as "गरुड २।३५।५२". This is the source behind the popular "Garuḍa Purāṇa 35.51".
2. **It is NOT in the Veṅkaṭeśvara recension** (GRETIL). That Pretakalpa has 49 chapters. The same closing frame ("iti sūtamukhodgīrṇāṃ… praśaśaṃsus…") is at 2.49.128–129, but without the benediction. So the Garuḍa attribution depends on the edition. Cite it as "Garuḍa Purāṇa (Pretakalpa 35.51 in the Chaukhamba edition)".
3. **Copyist's colophon, 1407 CE** (U). In Baroda MS 10447 of Uvaṭa's Mantrabhāṣya, the colophon at the end of chapter 40 reads "शुभं भवतु लेखकपाठकयोः ॥ शिवमस्तु सर्वजगतः ॥ सर्वे भवन्तु सुखिनः … मा कश्चित्कष्टमाप्नुयात्". This is the earliest dated witness found for the first line as sung. It is a scribe's blessing, not Uvaṭa's own text and not Vedic. (The blogs' "11th century" dating misreads this.)
4. **Bṛhadāraṇyaka Upaniṣad: not there.** The whole GRETIL BU (Kāṇva, with Śaṅkara) was searched. 1.4.14, the passage some pages cite, is about dharma ("dharmāt paraṃ nāsti"). The popular attribution is wrong.
5. **Older Buddhist parallel, lines 1–3 in substance.** The Mahāmāyūrī maitrī verses against snake-bite read "sarve vai sukhinaḥ santu sarve santu nirāmayāḥ, sarve bhadrāṇi paśyantu mā kaścit pāpam āgamatu" (Takubo p. 7). They are also in the Bower Manuscript (part vi, fol. 4, v. 16, Hybrid Sanskrit: "sarve satvāḥ sukho bhontu sarve bhontu anāmayā / sarve bhadrāṇi paśyantu mā kaścit pāpam āchare"), in the Mahāmantrānusāriṇī (c.3.16) and in Newar daily worship (Nityakarmapūjāvidhi). This "floating" protective verse is the oldest attested relative. The Bower MS is commonly dated to about the 5th–6th c. CE, but that date is not in the fetched file.

**Claimed, not verified:**
- **Bhaviṣya Purāṇa 3.2.35.14** (superprof). wisdomlib blocks automated access, and no other e-text was found.
- **Itihāsasamuccaya**, final āśīrvacana, with "सर्वे कुशलिनः सन्तु" (Hari Parshad Das, given as an image only).
- **Lakṣmīnārāyaṇa Saṃhitā 2.229.88**, with "sarve bhavantu sukhinaḥ sarve santu nirogiṇaḥ" (a search-engine snippet of wisdomlib only; the page is blocked).
- **Dhyāna-ślokas after Rāmāyaṇa-pārāyaṇa**, and the smārta **Viṣṇuyāga**, followed by "स्वस्ति प्रजाभ्यः परिपालयन्ताम्" (bvparishat posters, from practice; no text cited).
- The model **"sarvas taratu durgāṇi sarvo bhadrāṇi paśyatu / sarvaḥ kāmān avāpnotu sarvaḥ sarvatra nandatu"**, given as the bharatavākya of Vikramorvaśīya 5.25 (Mishra). The play is not on GRETIL. The half-line "sarvas taratu durgāṇi sarvo bhadrāṇi paśyatu" is attested, quoted from the "Śukotpatti", in Bhāskara's Bhagavadāśayānusaraṇabhāṣya (GRETIL), but no excerpt was saved.

**For the site (ancient-only citations).** P (Garuḍa Purāṇa, Pretakalpa) is the one Hindu ancient text that can be cited, with its first-line difference stated. The Mahāmāyūrī is an ancient Buddhist parallel. Do not cite the BU.

## Chandas: anuṣṭubh (śloka)

Every pāda has 8 syllables. Weights are below (G heavy, L light). भ in भद्राणि is heavy because of the following conjunct द्र.
- a सर्वे भवन्तु सुखिनः: G G L G | L L L G. Syllables 5–7 are LLL, so this is **na-vipulā**, preceded by the usual – ⏑ – in syllables 2–4. It is not pathyā. The Garuḍa reading सर्वेषां मङ्गलं भूयात् (5–7 L G G) and the Buddhist सर्वे वै सुखिनः सन्तु are pathyā.
- b सर्वे सन्तु निरामयाः: 5–7 L G L, **pathyā** (even pāda).
- c सर्वे भद्राणि पश्यन्तु: G G G G | L G G G, **pathyā**.
- d मा कश्चिद्दुःखभाग्भवेत्: 5–7 L G L, **pathyā**.
- The close ॐ शान्तिः शान्तिः शान्तिः is 7 syllables, outside the meter.

If the meter checker flags pāda a, the cause is the na-vipulā. It is not a text error.

## Context of use

The verse closes things. In the Chaukhamba Garuḍa Purāṇa it is the final benediction of the Pretakalpa. In the 1407 manuscript it is the copyist's closing blessing. In Buddhist rakṣā texts it closes the maitrī verses. In modern practice it is a closing prayer at pūjās, classes and yoga sessions (M, S). Popular sites list it as a "śānti mantra" (G, S), but it is not one of the Upaniṣadic śānti-pāṭhas. Bhaktibharat calls it the "लोकक्षेम मंत्र".

## Gaps

- sanskritdocuments.org returned a Mod_Security block for HTML. Its Garuḍa Purāṇa PDF was downloaded but could not be text-extracted (no PDF tool), and no sanskritdocuments page for this verse was found.
- wisdomlib (Bhaviṣya, Lakṣmīnārāyaṇa Saṃhitā) is blocked by a JS challenge.
- The Chaukhamba Garuḍa and Sarup texts are OCR. The Devanagari readings above are the researcher's reconstructions, and each source file gives both the OCR and the reading. Check against the scans (leaf n435; Sarup Introduction p. 73) before quoting.
- The bvparishat excerpts come through the fetch tool's rendering and may not be letter-exact.
- Shlokam's Hindi and greenmesg's per-word popups were not retrieved.
