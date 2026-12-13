# v1: stotram-refine run, 2026-12-12

**Outcome:** `ai_verified`. Penalty 0 → 0. 22/24 words agreed across 2 drafts. Exit-ready: True.

## Needs a human

1. **Confirm the text lock** after reading `text-report.md`:
   `.venv/bin/python -m checks lock data/stotrams/om-dyauh-shanti.json --verse v1 --sources bhaktibharat-shanti-path,greenmesg-om-dyauha-shanti,griffith-vs-36-17,shlokam-dyauh-shaantir,titus-vs-36-17,wikipedia-hi-svastivachan,wikisource-av-19-9,wikisource-ms-4-9-27,wikisource-ta-4-42,wikisource-vs-36-17-uvata-mahidhara --confirm "<your name>"`
- T2.10 `p6`: Vidyut's lexicon lacks the stem 'pṛthivī'; it reads the form only as ['pṛthivi Pum Prathama Dvi', 'pṛthivi Pum Dvitiya Dvi', 'pṛthivi Pum Sambodhana Dvi']
- T2.5 `p6.morph.stem`: stem 'pṛthivī' equals the inflected form; check it is the prātipadika
- T3.3 `p26`: subject śāntiḥ (person 3, singular) vs verb edhi (person 2, singular); recorded as irregular: Vedic person-shift (puruṣa-vyatyaya): the 'you' form edhi is used with a third-person subject (sā śāntiḥ) in the sense of astu. Uvaṭa on VS 36.17: 'मा मां शान्तिः एधि । अस्त्विति पुरुषव्यत्ययः'; Mahīdhara: 'एधि अस्तु । पुरुषव्यत्ययः'.
- T3.4 `padas.p25.role`: mā is tagged karma (accusative) of edhi, but edhi comes from as, which takes no object. The word-level note (w19) glosses it as 'towards me', and Uvaṭa glosses it 'mā māṃ'. A pandit might prefer a looser relation such as 'with me', or may accept karma as Uvaṭa's reading. The attachment to edhi is right either way. A human should decide whether the role label fits.
