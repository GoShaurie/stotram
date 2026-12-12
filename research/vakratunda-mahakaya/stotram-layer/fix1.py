import json
P='data/stotrams/vakratunda-mahakaya.json'
d=json.load(open(P))
a=d['about']
a['en']=a['en'].replace("Eight words that are said before almost everything.","A short verse said before almost anything begins.").replace("Then it makes one request: no obstacles, in all my work, always. That is why it is said before every pūjā and every new beginning: [Gaṇeśa is worshipped first](#v1-a3), because the obstacles are His to remove.","Then it makes one request: no obstacles, in all my work, always. That is why it opens worship and new work: the Gaṇeśa Purāṇa says [He is to be worshipped first](#v1-a3), and the Yājñavalkya Smṛti sets Him over the obstacles.")
a['hi']=a['hi'].replace("आठ शब्द, जो लगभग हर काम से पहले बोले जाते हैं।","एक छोटा श्लोक, जो लगभग हर शुरुआत से पहले बोला जाता है।").replace("फिर एक ही माँग: मेरे सब कामों में, सदा, कोई विघ्न न हो। इसीलिए यह हर पूजा और हर नई शुरुआत से पहले बोला जाता है: [गणेश प्रथम पूज्य हैं](#v1-a3), क्योंकि विघ्न हटाना उन्हीं के हाथ में है।","फिर एक ही माँग: मेरे सब कामों में, सदा, कोई विघ्न न हो। इसीलिए यह पूजा और नए काम का आरम्भ करता है: गणेश पुराण कहता है कि [पहली पूजा उन्हीं की हो](#v1-a3), और याज्ञवल्क्य स्मृति उन्हें विघ्नों पर नियुक्त बताती है।")
assert "A short verse" in a['en'] and "एक छोटा श्लोक" in a['hi'] and "Gaṇeśa Purāṇa says" in a['en'] and "गणेश पुराण कहता" in a['hi']
c=d['concepts']
c['first-worship']['description']={"en":"The verse asks for help [\"in all undertakings, always\"](#v1-a3), and so it is said at the start of worship and before new work. In the Gaṇeśa Purāṇa, Gaṇeśa is the one to be worshipped first, before any other god, in every rite.","hi":"श्लोक [\"सब कार्यों में, सदा\"](#v1-a3) सहायता माँगता है, इसलिए यह पूजा के आरम्भ में और नए काम से पहले बोला जाता है। गणेश पुराण में गणेश प्रथम पूज्य हैं, हर कर्म में हर देवता से पहले।"}
s=c['first-worship']['story']
s['en']="In the Gaṇeśa Purāṇa, Śiva grants Gaṇeśa a boon: whoever remembers You in all undertakings will meet no obstacle. Worshippers of Śiva, of Viṣṇu, of the Goddess and of the Sun alike, in every rite, sacred or everyday, shall worship You first.\n\nAnd Śiva says why. Once He went to war against a mighty demon without first worshipping Gaṇeśa, and He was beaten. Then He took refuge at Gaṇeśa's feet and asked forgiveness. Even the great god learned it: every beginning starts with Him."
s['hi']="गणेश पुराण में शिव गणेश को वर देते हैं: जो सब कार्यों में आपका स्मरण करेगा, उसे कोई विघ्न नहीं मिलेगा। शैव, वैष्णव, शाक्त और सौर, सब हर कर्म में, वैदिक हो या लौकिक, पहले आपकी ही पूजा करेंगे।\n\nऔर शिव इसका कारण भी बताते हैं। एक बार वे गणेश की पूजा किए बिना एक बलवान असुर से युद्ध करने गए, और हार गए। तब उन्होंने गणेश के चरणों की शरण ली और क्षमा माँगी। महादेव ने भी यह सीखा: हर शुरुआत उन्हीं से होती है।"
lo=c['lord-of-obstacles']
lo['description']['en']=lo['description']['en'].replace("Gaṇeśa is Vighneśa, the lord of obstacles, who can place them and can take them away.","Gaṇeśa is Vighneśa, the lord of obstacles, set over them in the Yājñavalkya Smṛti.")
lo['description']['hi']=lo['description']['hi'].replace("गणेश विघ्नेश हैं, विघ्नों के स्वामी, जो उन्हें रख भी सकते हैं और हटा भी सकते हैं।","गणेश विघ्नेश हैं, विघ्नों के स्वामी; याज्ञवल्क्य स्मृति उन्हें विघ्नों पर नियुक्त बताती है।")
lo['story']['en']=lo['story']['en'].replace("and made Him lord of the gaṇas, Śiva's host. So the obstacles are His to give and His to hold back.","and made Him lord of the gaṇas, the host of attendants. In the text's own sense, the obstacles to a rite are in His charge.")
lo['story']['hi']=lo['story']['hi'].replace("और उन्हें गणों का, अर्थात् शिव के गणों का, स्वामी बनाया। इसलिए विघ्न देना और रोकना उन्हीं के हाथ में है।","और उन्हें गणों का स्वामी बनाया। अर्थात्, कर्म के विघ्न उन्हीं के अधीन हैं।")
assert "Yājñavalkya Smṛti." in lo['description']['en'] and "host of attendants" in lo['story']['en'] and "अधीन" in lo['story']['hi'] and "नियुक्त बताती" in lo['description']['hi']
for f in d['faq']:
  if f['id']=='when':
    f['a']={"en":"At the start of worship: ritual handbooks open the pūjā with Gaṇeśa, and this verse is said there. It is also said before any new work, since it asks for no obstacles \"in all undertakings\", and it appears in collections of verses for morning recitation.","hi":"पूजा के आरम्भ में: पूजा-विधि के ग्रन्थ पूजा गणेश से शुरू करते हैं, और वहीं यह श्लोक बोला जाता है। यह हर नए काम से पहले भी बोला जाता है, क्योंकि यह \"सब कार्यों में\" निर्विघ्नता माँगता है, और प्रातः-स्मरण के श्लोक-संग्रहों में भी मिलता है।"}
    f['sources']=["samskararatnamala-ganapati-puja","ganesha-purana-1-45","wikisource-pratahsmaranam"]
  if f['id']=='where-from':
    f['a']={"en":"Its author is not known, and it has not been found in the Gaṇeśa or Mudgala Purāṇa, though the Gaṇeśa Purāṇa praises Him in very similar words. Ritual handbooks quote it on its own at the start of Gaṇeśa worship, and that is where it lives: at the head of the pūjā.","hi":"इसके रचयिता ज्ञात नहीं, और यह गणेश पुराण या मुद्गल पुराण में नहीं पाया गया, यद्यपि गणेश पुराण उनकी स्तुति बहुत मिलते-जुलते शब्दों में करता है। पूजा-विधि के ग्रन्थ इसे गणेश-पूजन के आरम्भ में अलग से उद्धृत करते हैं, और यही इसका स्थान है: पूजा का पहला श्लोक।"}
    f['sources']=["samskararatnamala-ganapati-puja","ganesha-purana-1-91"]
  if f['id']=='why-curved':
    f['a']['en']=f['a']['en'].replace("It is one of His oldest names, found in a Vedic gāyatrī and in the Purāṇas' lists of His names.","The name is already found in a Vedic gāyatrī, and in the Purāṇas' lists of His names.")
    f['a']['hi']=f['a']['hi'].replace("यह उनके सबसे पुराने नामों में है, जो एक वैदिक गायत्री में और पुराणों की नाम-सूचियों में मिलता है।","यह नाम एक वैदिक गायत्री में पहले से मिलता है, और पुराणों की नाम-सूचियों में भी।")
    assert "already found" in f['a']['en'] and "पहले से" in f['a']['hi']
    f['sources'].insert(2,"garuda-purana-1-129")
d['attribution']={"en":"A traditional prayer whose author is not known. It has not been found in the Gaṇeśa or Mudgala Purāṇa; ritual manuals quote it on its own at the start of Gaṇeśa worship.","hi":"एक पारम्परिक प्रार्थना, जिसके रचयिता ज्ञात नहीं। यह गणेश पुराण या मुद्गल पुराण में नहीं पाई गई; पूजा-विधि के ग्रन्थ इसे गणेश-पूजन के आरम्भ में अलग से उद्धृत करते हैं।"}
json.dump(d,open(P,'w'),ensure_ascii=False,indent=2)
print("ok")
