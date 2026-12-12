import json
P='data/stotrams/vakratunda-mahakaya.json'
d=json.load(open(P))
ET="Read from an online Sanskrit e-text on 2026-12-12; verse numbers may differ between editions. Confirm against a printed edition before review."
OCR="Read from a scan of a printed edition (machine-read text, noisy); verse numbers and readings were normalized by hand. Check against the printed page before review."
ren={
 'ganesha-purana-1-45':("Gaṇeśa Purāṇa, Upāsanā Khaṇḍa, adhyāya 45",ET),
 'ganesha-purana-1-91':("Gaṇeśa Purāṇa, Upāsanā Khaṇḍa, adhyāya 91",ET),
 'ganesha-purana-2-78':("Gaṇeśa Purāṇa, Krīḍā Khaṇḍa, adhyāya 78",ET),
 'mudgala-purana-1-32':("Mudgala Purāṇa, khaṇḍa 1 (Vakratuṇḍa), adhyāya 32",OCR),
 'mudgala-purana-1-34':("Mudgala Purāṇa, khaṇḍa 1 (Vakratuṇḍa), adhyāya 34",OCR),
 'mudgala-purana-1-38':("Mudgala Purāṇa, khaṇḍa 1 (Vakratuṇḍa), adhyāya 38",OCR),
 'mudgala-purana-2-5':("Mudgala Purāṇa, khaṇḍa 2 (Ekadanta), adhyāya 5",OCR),
 'yajnavalkya-smriti-1-271':("Yājñavalkya Smṛti, Ācāra Adhyāya (with the Mitākṣarā)",ET),
 'agni-purana-71':("Agni Purāṇa, adhyāya 71",ET),
 'garuda-purana-1-129':("Garuḍa Purāṇa, Ācāra Kāṇḍa, adhyāya 129",ET),
 'garuda-purana-1-231':("Garuḍa Purāṇa, Ācāra Kāṇḍa, adhyāya 231",ET),
 'bhagavadgita-11-12':("Bhagavad-gītā, adhyāya 11",ET),
 'mahanarayana-upanishad-gayatris':("Mahānārāyaṇa Upaniṣad (Taittirīya Āraṇyaka 10), the deity gāyatrīs",ET),
 'samskararatnamala-ganapati-puja':("Saṃskāraratnamālā of Gopīnātha Bhaṭṭa, Puṇyāhavācana-prayoga",ET),
}
for s in d['sources']:
  if s['id'] in ren:
    s['name'],s['note']=ren[s['id']]; s['ancient']=True
have={s['id'] for s in d['sources']}
new=[
 {"id":"rigveda-2-23","name":"Ṛgveda, maṇḍala 2, sūkta 23","kind":"text","url":"https://sa.wikisource.org/wiki/ऋग्वेदः_सूक्तं_२.२३","ancient":True,"note":"Read from an online Sanskrit e-text on 2026-12-12."},
 {"id":"ramcharitmanas","name":"Tulsīdās, Rāmcaritmānas","kind":"text","ancient":True,"note":"Bālakāṇḍa, opening soraṭhā 1. Wording checked against a scan of a printed edition (machine-read), 2026-12-12; one edition reads करौ, another जेहि. Confirm against the page images before review."},
 {"id":"gitapress-ramcharitmanas","name":"Śrīrāmcaritmānas, mūla-pāṭha (Gita Press, Gorakhpur)","kind":"text","url":"https://archive.org/details/RamcharitmanasMoolpathGitapress"},
 {"id":"vinaya-patrika","name":"Tulsīdās, Vinaya-patrikā","kind":"text","ancient":True,"note":"Pada 1 (Śrī Gaṇeśa-stuti). Wording checked against scans of two printed editions (machine-read), 2026-12-12. Confirm against the page images before review."},
 {"id":"gitapress-vinaya-patrika","name":"Vinaya-patrikā with bhāvārtha (Gita Press, Gorakhpur, 2nd ed.)","kind":"text","url":"https://archive.org/details/VinayPatrikaGitaPressGorakhpur"},
]
for s in new:
  if s['id'] not in have: d['sources'].append(s)

d['concepts']={
 "vakratunda-avatar":{
  "name":{"en":"Vakratuṇḍa, the Curved Trunk","hi":"वक्रतुण्ड"},
  "description":{"en":"The prayer opens with the name [Vakratuṇḍa, \"the One of the curved trunk\"](#v1-a1). It is an old name: a Vedic prayer already meditates on Him by it. In the Mudgala Purāṇa it is also the name of the form Gaṇeśa takes to overcome the demon Matsara, envy.","hi":"प्रार्थना [वक्रतुण्ड, \"घुमावदार सूँड वाले\"](#v1-a1) नाम से शुरू होती है। यह पुराना नाम है: एक वैदिक प्रार्थना में इसी नाम से उनका ध्यान किया जाता है। मुद्गल पुराण में यह उस रूप का भी नाम है जिसमें गणेश ईर्ष्या रूपी असुर मत्सर को जीतते हैं।"},
  "story":{"en":"The demon Matsara, whose name means envy, has the three worlds in his grip, and the gods have been driven from their own ways. They worship Gaṇeśa, and He appears as Vakratuṇḍa: elephant-faced, with winnowing-fan ears and a great belly, riding a lion. \"Destroy Matsara, Lord,\" they beg.\n\nVakratuṇḍa goes out to face him and shows the demon His true form. Matsara is given eyes to see it, sees a form beyond body and beyond words, and falls to praising Him. \"I come to You for refuge.\" Vakratuṇḍa will not kill one who asks for refuge. He spares Matsara and gives him orders, among them this: wherever My worship comes first, at the start of any work, put no obstacle there.","hi":"मत्सर नाम का असुर, जिसके नाम का अर्थ ही ईर्ष्या है, तीनों लोकों को दबोचे है, और देवता अपने धर्म से हटा दिए गए हैं। वे गणेश की आराधना करते हैं, और गणेश वक्रतुण्ड रूप में प्रकट होते हैं: गज-मुख, सूप जैसे कान, बड़ा पेट, सिंह पर सवार। \"प्रभु, मत्सर का नाश कीजिए,\" देवता माँगते हैं।\n\nवक्रतुण्ड उसके सामने जाते हैं और असुर को अपना सच्चा रूप दिखाते हैं। मत्सर को उसे देखने की दिव्य दृष्टि मिलती है; वह शरीर और शब्दों से परे वह रूप देखता है और स्तुति करने लगता है: \"मैं आपकी शरण हूँ।\" शरण में आए को वक्रतुण्ड नहीं मारते। वे मत्सर को छोड़ देते हैं और उसे आदेश देते हैं, जिनमें एक यह है: जहाँ काम के आरम्भ में मेरी पूजा पहले हो, वहाँ विघ्न मत डालना।"},
  "story_citations":[
   {"source":"mudgala-purana-1-32","locator":"Mudgala Purāṇa 1.32.15, 51"},
   {"source":"mudgala-purana-1-38","locator":"Mudgala Purāṇa 1.38.30–59"}],
  "echoes":[
   {"text":"तत्पुरुषाय विद्महे वक्रतुण्डाय धीमहि । तन्नो दन्तिः प्रचोदयात् ॥","lang":"sa","iast":"tatpuruṣāya vidmahe vakratuṇḍāya dhīmahi | tanno dantiḥ pracodayāt ||","meaning":{"en":"We know that Being; on the One of the curved trunk we meditate. May the Tusked One stir us on.","hi":"हम उस परम पुरुष को जानते हैं, वक्रतुण्ड का ध्यान करते हैं। वे दन्ती हमें प्रेरित करें।"},"source":"mahanarayana-upanishad-gayatris","locator":"Mahānārāyaṇa Upaniṣad, the deity gāyatrīs"},
   {"text":"गणक्रीडो वक्रतुण्ड एकदंष्ट्रो महोदरः","lang":"sa","iast":"gaṇakrīḍo vakratuṇḍa ekadaṃṣṭro mahodaraḥ","meaning":{"en":"He who plays with His troops, the One of the curved trunk, the One-tusked, the Big-bellied.","hi":"गणों के साथ क्रीड़ा करने वाले, वक्रतुण्ड, एकदन्त, लम्बोदर।"},"source":"agni-purana-71","locator":"Agni Purāṇa 71.6"}]
 },
 "lord-of-obstacles":{
  "name":{"en":"Lord of Obstacles","hi":"विघ्नेश्वर"},
  "description":{"en":"The whole request of this verse is one word, [*nirvighnam*, \"no obstacles\"](#verse-1). It goes to the right door: Gaṇeśa is Vighneśa, the lord of obstacles, who can place them and can take them away. The prayer asks Him to keep them away from every task, always.","hi":"इस श्लोक की पूरी माँग एक शब्द में है, [*निर्विघ्नम्*, \"बिना विघ्न के\"](#verse-1)। यह सही द्वार पर जाती है: गणेश विघ्नेश हैं, विघ्नों के स्वामी, जो उन्हें रख भी सकते हैं और हटा भी सकते हैं। प्रार्थना उनसे हर काम से, हर समय, विघ्न दूर रखने को कहती है।"},
  "story":{"en":"The Yājñavalkya Smṛti puts it plainly: Rudra and Brahmā appointed Vināyaka over the obstacles to every rite, and made Him lord of the gaṇas, Śiva's host. So the obstacles are His to give and His to hold back.\n\nThat is why a rite begins with Him. The old ritual books open with a Gaṇapati worship done \"for freedom from obstacles\", and this verse is the prayer said there: before the real work starts, the one who guards the gate is asked to open it.","hi":"याज्ञवल्क्य स्मृति साफ़ कहती है: रुद्र और ब्रह्मा ने विनायक को हर कर्म के विघ्नों पर नियुक्त किया, और उन्हें गणों का, अर्थात् शिव के गणों का, स्वामी बनाया। इसलिए विघ्न देना और रोकना उन्हीं के हाथ में है।\n\nइसीलिए हर अनुष्ठान उन्हीं से शुरू होता है। पुराने कर्मकाण्ड-ग्रन्थ \"निर्विघ्नता के लिए\" गणपति-पूजा से आरम्भ करते हैं, और वहाँ यही श्लोक बोला जाता है: असली काम शुरू होने से पहले, द्वार के रक्षक से द्वार खोलने को कहा जाता है।"},
  "story_citations":[
   {"source":"yajnavalkya-smriti-1-271","locator":"Yājñavalkya Smṛti 1.271"},
   {"source":"samskararatnamala-ganapati-puja","locator":"Puṇyāhavācana-prayoga, Gaṇapati-pūjā"}],
  "echoes":[
   {"text":"विनायकः कर्मविघ्नसिद्ध्यर्थं विनियोजितः । गणानाम् आधिपत्ये च रुद्रेण ब्रह्मणा तथा ॥","lang":"sa","iast":"vināyakaḥ karmavighnasiddhyarthaṃ viniyojitaḥ | gaṇānām ādhipatye ca rudreṇa brahmaṇā tathā ||","meaning":{"en":"Vināyaka was appointed by Rudra and by Brahmā over the obstacles to every rite, and to rule the gaṇas.","hi":"रुद्र और ब्रह्मा ने विनायक को कर्मों के विघ्नों पर और गणों के आधिपत्य पर नियुक्त किया।"},"source":"yajnavalkya-smriti-1-271","locator":"Yājñavalkya Smṛti 1.271"},
   {"text":"गाइये गनपति जगबंदन । संकर-सुवन भवानी-नंदन ॥ सिद्धि-सदन, गज-बदन, विनायक । कृपा-सिंधु, सुंदर, सब-लायक ॥","lang":"awa","meaning":{"en":"Sing of Gaṇapati, whom the whole world bows to, son of Śaṅkara, joy of Bhavānī: home of success, elephant-faced, Vināyaka, ocean of mercy, beautiful, able in all things.","hi":"जगत् जिनकी वन्दना करता है, उन गणपति को गाइए: शंकर के पुत्र, भवानी के आनन्द, सिद्धि के धाम, गज-मुख, विनायक, कृपा के सागर, सुन्दर, सब प्रकार से समर्थ।"},"source":"vinaya-patrika","locator":"Vinaya-patrikā, pada 1, lines 1–2"}]
 },
 "first-worship":{
  "name":{"en":"Worshipped First","hi":"प्रथम पूज्य"},
  "description":{"en":"The verse asks for help [\"in all undertakings, always\"](#v1-a3), and that is how it is used: said before a pūjā, a journey, an exam, a wedding, the first page of a book. Gaṇeśa is the one worshipped first, before any other god and any other work.","hi":"श्लोक [\"सब कार्यों में, सदा\"](#v1-a3) सहायता माँगता है, और इसी तरह यह बोला भी जाता है: पूजा, यात्रा, परीक्षा, विवाह, किताब के पहले पन्ने से पहले। गणेश प्रथम पूज्य हैं, हर देवता और हर काम से पहले।"},
  "story":{"en":"In the Gaṇeśa Purāṇa, Śiva Himself learns this the hard way. He goes to war against a mighty demon without first remembering Gaṇeśa, and He is beaten. Then He takes refuge at Gaṇeśa's feet and asks forgiveness.\n\nPleased, Śiva gives Gaṇeśa a boon in front of the gods: whoever remembers You in all undertakings will meet no obstacle. Worshippers of Śiva, of Viṣṇu, of the Goddess and of the Sun alike, in every rite, sacred or everyday, shall worship You first. From then on every beginning starts with Him.","hi":"गणेश पुराण में स्वयं शिव यह कठिन ढंग से सीखते हैं। वे गणेश का स्मरण किए बिना एक बलवान असुर से युद्ध करने जाते हैं, और हार जाते हैं। तब वे गणेश के चरणों की शरण लेते हैं और क्षमा माँगते हैं।\n\nप्रसन्न होकर शिव देवताओं के सामने गणेश को वर देते हैं: जो सब कार्यों में आपका स्मरण करेगा, उसे कोई विघ्न नहीं मिलेगा। शैव, वैष्णव, शाक्त और सौर, सब हर कर्म में, वैदिक हो या लौकिक, पहले आपकी ही पूजा करेंगे। तभी से हर शुरुआत उन्हीं से होती है।"},
  "story_citations":[
   {"source":"ganesha-purana-1-45","locator":"Gaṇeśa Purāṇa 1.45.9–13"}],
  "echoes":[
   {"text":"जो सुमिरत सिधि होइ गन नायक करिबर बदन। करउ अनुग्रह सोइ बुद्धि रासि सुभ गुन सदन॥","lang":"awa","meaning":{"en":"He whom we remember and success comes, lord of the gaṇas, with the face of a noble elephant: may He be kind to me, that store of wisdom, home of every good quality.","hi":"जिनका स्मरण करते ही सिद्धि मिलती है, वे गणों के नायक, श्रेष्ठ हाथी के मुख वाले, बुद्धि की राशि और शुभ गुणों के धाम, मुझ पर कृपा करें।"},"source":"ramcharitmanas","locator":"Rāmcaritmānas, Bālakāṇḍa, opening soraṭhā 1"},
   {"text":"गणानां त्वा गणपतिं हवामहे कविं कवीनामुपमश्रवस्तमम् ।","lang":"sa","iast":"gaṇānāṃ tvā gaṇapatiṃ havāmahe kaviṃ kavīnām upamaśravastamam |","meaning":{"en":"You, lord of the hosts, we call: seer of seers, most famous of all. (A Vedic call to Brahmaṇaspati, chanted to invoke Gaṇapati at the start of worship.)","hi":"गणों के स्वामी, आपको हम पुकारते हैं: कवियों में कवि, सबसे अधिक यशस्वी। (ब्रह्मणस्पति को सम्बोधित वैदिक मन्त्र, जो पूजा के आरम्भ में गणपति के आवाहन के लिए गाया जाता है।)"},"source":"rigveda-2-23","locator":"Ṛgveda 2.23.1"}]
 }
}
d['verses'][0]['concepts']=["vakratunda-avatar","lord-of-obstacles","first-worship"]
d['source_text']=None
d.pop('source_text')
d['about']={"en":"Eight words that are said before almost everything. The prayer calls Gaṇeśa by three names: [Vakratuṇḍa, the One of the curved trunk](#v1-a1), a name with its own story of a demon called Envy; the huge-bodied one; and the one [shining like ten million suns](#v1-a2). Then it makes one request: no obstacles, in all my work, always. That is why it is said before every pūjā and every new beginning: [Gaṇeśa is worshipped first](#v1-a3), because the obstacles are His to remove.","hi":"आठ शब्द, जो लगभग हर काम से पहले बोले जाते हैं। प्रार्थना गणेश को तीन नामों से पुकारती है: [वक्रतुण्ड, घुमावदार सूँड वाले](#v1-a1), जिस नाम के पीछे ईर्ष्या नाम के असुर की कथा है; विशाल शरीर वाले; और [करोड़ सूर्यों जैसे चमकने वाले](#v1-a2)। फिर एक ही माँग: मेरे सब कामों में, सदा, कोई विघ्न न हो। इसीलिए यह हर पूजा और हर नई शुरुआत से पहले बोला जाता है: [गणेश प्रथम पूज्य हैं](#v1-a3), क्योंकि विघ्न हटाना उन्हीं के हाथ में है।"}
d['faq']=[
 {"id":"meaning","q":{"en":"What does Vakratunda Mahakaya mean?","hi":"वक्रतुण्ड महाकाय का अर्थ क्या है?"},"a":{"en":"\"O You of the curved trunk, huge in body, shining like ten million suns: O God, keep obstacles away in all my undertakings, always.\" It calls on Gaṇeśa and asks Him to clear the way for every task.","hi":"\"हे घुमावदार सूँड वाले, विशाल शरीर वाले, करोड़ सूर्यों के समान तेज वाले, हे देव, मेरे सभी कार्यों में सदा विघ्नों को दूर रखिए।\" यह गणेश को पुकारकर हर काम का मार्ग खोलने की प्रार्थना है।"},"sources":["stotram-text"]},
 {"id":"where-from","q":{"en":"Where does the Vakratunda Mahakaya shloka come from?","hi":"वक्रतुण्ड महाकाय श्लोक कहाँ से है?"},"a":{"en":"Its author is not known, and it is not found in the Gaṇeśa or Mudgala Purāṇa, though both praise Gaṇeśa in very similar words. Ritual handbooks quote it on its own at the start of Gaṇeśa worship, and that is where it lives: at the head of the pūjā.","hi":"इसके रचयिता ज्ञात नहीं, और यह गणेश पुराण या मुद्गल पुराण में नहीं मिलता, यद्यपि दोनों गणेश की स्तुति बहुत मिलते-जुलते शब्दों में करते हैं। पूजा-विधि के ग्रन्थ इसे गणेश-पूजन के आरम्भ में अलग से उद्धृत करते हैं, और यही इसका स्थान है: पूजा का पहला श्लोक।"},"sources":["samskararatnamala-ganapati-puja","ganesha-purana-1-91","mudgala-purana-1-32"]},
 {"id":"when","q":{"en":"When is Vakratunda Mahakaya chanted?","hi":"वक्रतुण्ड महाकाय कब बोला जाता है?"},"a":{"en":"At the start of any pūjā, and before anything new: a journey, an exam, a wedding, a new house or business, the first page of a book. Many say it every morning, and it is sung everywhere at Gaṇeśa Caturthī.","hi":"किसी भी पूजा के आरम्भ में, और हर नए काम से पहले: यात्रा, परीक्षा, विवाह, नया घर या व्यापार, किताब का पहला पन्ना। बहुत लोग इसे रोज़ सुबह बोलते हैं, और गणेश चतुर्थी पर यह हर जगह गाया जाता है।"},"sources":["samskararatnamala-ganapati-puja","ganesha-purana-1-45"]},
 {"id":"why-curved","q":{"en":"Why is Ganesha called Vakratunda?","hi":"गणेश को वक्रतुण्ड क्यों कहते हैं?"},"a":{"en":"*Vakra* means curved and *tuṇḍa* means trunk: the One of the curved trunk. It is one of His oldest names, found in a Vedic gāyatrī and in the Purāṇas' lists of His names. In the Mudgala Purāṇa, Vakratuṇḍa is the form in which He overcomes Matsara, the demon of envy.","hi":"*वक्र* अर्थात् घुमावदार, *तुण्ड* अर्थात् सूँड: घुमावदार सूँड वाले। यह उनके सबसे पुराने नामों में है, जो एक वैदिक गायत्री में और पुराणों की नाम-सूचियों में मिलता है। मुद्गल पुराण में वक्रतुण्ड वह रूप है जिसमें वे ईर्ष्या रूपी असुर मत्सर को जीतते हैं।"},"sources":["mahanarayana-upanishad-gayatris","agni-purana-71","mudgala-purana-1-32","mudgala-purana-1-38"]},
 {"id":"variant","q":{"en":"Is it \"suryakoti samaprabha\" or \"koti surya samaprabha\"?","hi":"\"सूर्यकोटि समप्रभ\" है या \"कोटिसूर्य समप्रभ\"?"},"a":{"en":"Both are found and mean the same: as bright as ten million suns. Most copies today read *sūryakoṭi-samaprabha*; some older printed ritual books have *koṭisūrya-samaprabha*, the wording the Gaṇeśa Purāṇa itself uses for Him.","hi":"दोनों पाठ मिलते हैं और अर्थ एक ही है: करोड़ सूर्यों के समान तेजस्वी। आज अधिकतर प्रतियों में *सूर्यकोटिसमप्रभ* है; कुछ पुरानी छपी पूजा-पुस्तकों में *कोटिसूर्यसमप्रभ* है, वही शब्द जो गणेश पुराण स्वयं उनके लिए कहता है।"},"sources":["samskararatnamala-ganapati-puja","brihatstotraratnakara-vedapadastava","shlokam-vakratunda-mahakaya","ganesha-purana-1-91"]}
]
d['credits']=[
 {"role":"composer","value":{"en":"Traditional; author not known","hi":"पारम्परिक; रचयिता अज्ञात"},"note":{"en":"Quoted on its own at the start of Gaṇeśa worship in the ritual handbooks; no Purāṇa that was searched contains it.","hi":"पूजा-विधि के ग्रन्थों में गणेश-पूजन के आरम्भ में अलग से उद्धृत; खोजे गए किसी भी पुराण में यह नहीं मिलता।"},"sources":["samskararatnamala-ganapati-puja"]},
 {"role":"text","value":{"en":"Majority reading of seven copies","hi":"सात प्रतियों का बहुमत पाठ"},"note":{"en":"Five copies read *sūryakoṭi-samaprabha*; two printed ritual and hymn books read *koṭisūrya-samaprabha*, and one has *avighnaṃ* for *nirvighnaṃ*. The meaning is the same.","hi":"पाँच प्रतियों में *सूर्यकोटिसमप्रभ* है; दो छपी पूजा और स्तोत्र पुस्तकों में *कोटिसूर्यसमप्रभ*, और एक में *निर्विघ्नं* के स्थान पर *अविघ्नं*। अर्थ एक ही है।"},"sources":["samskararatnamala-ganapati-puja","brihatstotraratnakara-vedapadastava","wikisource-pratahsmaranam","wikisource-adi-shankaracharya-pujavidhi","shlokam-vakratunda-mahakaya","greenmesg-vakratunda-mahakaya","bhaktibharat-vakratunda"]},
 {"role":"meter","value":{"en":"Anuṣṭubh (8 syllables a quarter)","hi":"अनुष्टुप् (प्रति चरण 8 अक्षर)"},"sources":["stotram-text"]},
 {"role":"language","value":{"en":"Classical Sanskrit","hi":"लौकिक संस्कृत"}}
]
d['relationships']=[
 {"type":"companion","target":"shantakaram-vishnu-shloka","name":{"en":"Shantakaram Bhujagashayanam","hi":"शान्ताकारं भुजगशयनम्"},"note":{"en":"Another single verse said at the start of daily prayer, a picture of Viṣṇu to meditate on.","hi":"रोज़ की प्रार्थना के आरम्भ में बोला जाने वाला एक और श्लोक, ध्यान के लिए विष्णु का चित्र।"}},
 {"type":"companion","target":"manojavam-hanuman-shloka","name":{"en":"Manojavam Marutatulyavegam","hi":"मनोजवं मारुततुल्यवेगम्"},"note":{"en":"Another short verse many recite every day, taking refuge in Hanumān.","hi":"एक और छोटा श्लोक जिसे बहुत लोग रोज़ बोलते हैं, हनुमान की शरण में।"}},
 {"type":"companion","target":"gayatri-mantra","name":{"en":"Gayatri Mantra","hi":"गायत्री मन्त्र"},"note":{"en":"Both are said at the start of the day; the Vedic deity gāyatrīs include one to Gaṇeśa as Vakratuṇḍa.","hi":"दोनों दिन के आरम्भ में बोले जाते हैं; वैदिक देव-गायत्रियों में एक वक्रतुण्ड रूप गणेश की भी है।"}}
]
json.dump(d,open(P,'w'),ensure_ascii=False,indent=2)
print('ok')
