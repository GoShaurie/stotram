# Editorial guide

How a stotram should read on the site: the owner's decisions, collected in one place so every new dataset starts
from them. **Read this before drafting or repairing any verse.** `checks/DRAFTING.md`, the `stotram-dataset` and
`stotram-refine` skills, and the drafter agent all point here. The data format is in `docs/DATA_FORMAT.md`; this file
is about what the words say and how they're presented.

When the owner gives a new preference, add it here (with the date) in the same change.

## The reader's experience

- **Line by line.** Each translation line sits directly under its Sanskrit line, so the eye barely moves. Write one
  translation line per source line, **in source order**: a main clause from the last pāda goes last, even if the
  English needs reshaping ("…, in that sky-clad Reality may my mind find its delight."). The validator warns when
  lines are out of order. *(2026-11-17)*
- **True to the text.** The bhāvārtha (verse summary), meanings and asides say only what the verse says. Don't add
  details it doesn't give ("a third eye *on His forehead*" when the verse only says three-eyed) or labels it doesn't
  use ("in an *ascetic's* dress"). Background and interpretation belong in a story card, where they are cited.
  *(2026-11-18)*
- **Meaning in flow speaks directly.** The bhāvārtha never narrates from outside: no "the poet asks", "the singer
  worships", "the hymn turns to", "कवि चाहता है", "गायक भजता है". Name the speaker where the tradition names one
  (Śiva Tāṇḍava: "Rāvaṇa wants only one thing…", "रावण चाहता है…"); elsewhere the devotee speaks in the first
  person, as the Sanskrit does ("Him I worship", "उन्हीं को मैं भजता हूँ"). Phalaśruti verses state the promise
  plainly ("Whoever recites this…"), not "the hymn says that…". The line meanings carry the literal sense, so the
  bhāvārtha may be a little less literal and say what the verse means for the devotee, with at most one short line
  of spiritual sense ("Cool water and blazing fire live together in this one Lord"). Fuller interpretation stays in
  story cards. *(2026-12-01)*
- **Highlights carry over.** A meaning phrase whose words belong to a story card is highlighted like the Sanskrit.
  Nothing to write for this, but keep segments tight so the highlight lands on the right words.

- **Two layouts.** **Split view is the default** (and the server-rendered layout): smaller text on the left,
  Sanskrit evenly spaced with its mappable meaning beside it, and nothing on the right until a word is clicked; then
  the word card opens there. Split view doesn't list the story/theology cards up front. Turning the **Split view**
  toggle off gives the Genius layout (text left, notes rail right, word card in the rail). A reader's choice is
  remembered per browser. *(2026-11-18; split made the default 2026-11-25)*

- **Phones: tap to highlight, tap again to open.** On small screens (the phone app / PWA, below the `md`
  breakpoint), the first tap on a word, in the Sanskrit or the meaning, only highlights it and its meaning. Tapping
  the highlighted word again opens the word card. Larger screens open the card on the first click. *(2026-12-09)*

- **Print / PDF sheet** (`/stotram/<id>/print`, linked from the stotram header). Kept deliberately simple: title,
  then every verse with each Sanskrit line on the left and its meaning beside it on the right (under it on phones).
  English or Hindi, Roman script optional. No cards, word notes or meaning-in-flow. One verse never splits across
  a page. *(2026-11-17)*

## Visual direction

- **Front page: watercolour night mural.** Deep indigo ground, gold lines, arched deity panels, a watercolour lotus
  whose petals are the deities, one pigment per deity. *(2026-12-03)*
- **Deity imagery is abstract and spiritual, never illustrated.** Suggest the deity through light, glow, texture and
  gesture (for Śiva: dry-brush ash strokes, an ember for the third eye, a stream of light for the Gaṅgā, a ring of
  fire-light, a thin crescent). No outlined figures, liṅgas or animals drawn in code; they read as clip art.
  Reference boards are the owner's Pinterest boards (e.g. `shauryabwork/shiva-abstract`), used for inspiration
  only, never embedded. *(2026-12-03)*
- **Architecture is the frame.** Temple architecture appears as fine engraved gold line ornament that structures the
  page: an alpana around the lotus, a gold kolam-chain border running the full height of the left and right page
  edges (thin interlaced zigzag with side loops and a dot per diamond, no background, fading out above the
  arcade; chosen 2026-12-03 over lace, dotted and Warli borders; no box frame, no hanging lamps), cusped arches for deity panels. No temple tower behind deity banners and no
  extra divider band between sections (owner removed both, 2026-12-03). Every structure stands on something (plinth, floor or ground line);
  nothing is left open at the bottom. *(2026-12-03)*
- **Stotram and verse pages stay plain.** They take the theme (colours, fonts, kolam edge border, header bar, banner
  art) but keep today's text and layout: no extra divider lines between sections or lines, no boxed or framed
  "Meaning in flow", no decorative arches or floors around the verse. The word card is a plain rounded panel with
  no outline or arched top. The banner has no box: its abstract art is faint and fades into the page background.
  *(2026-12-04)*
- **Stotram text in a plain, readable Devanagari face** (Tiro Devanagari Sanskrit, as on the site today), never a
  decorative display face like Yatra One; that one is too artsy for reading. Yatra One is kept for the स्तोत्रम् logo
  only. *(2026-12-04)*
- **Page header = the stotram's name and summary.** The banner shows the Sanskrit name on top, the English name, and
  the one-line `summary` in the reader's language. No verse incipit, kicker or IAST byline in the header.
  *(2026-12-04)*
- **Split view is the only layout in the new design.** No Split view toggle in the toolbar (only IAST and
  English/हिन्दी). "Read the story →" opens the story card in the same right-hand column where the word card was.
  This replaces the two-layout choice above for the redesigned pages. *(2026-12-04)*
- **Built into the app (2026-12-04):** the front page (lotus, deity arcade on temple pillars, one section per deity),
  the stotram/verse header, the kolam edge border and the light/dark colours now live in the Next app. Each deity
  has its own abstract image (Viṣṇu from the owner's `shauryabwork/vishnu` board; Devī, Gaṇeśa, Hanumān and Kṛṣṇa
  from their traditional symbols until their boards come). *(2026-12-04)*
- **Deity sections on the front page are compact.** Banner strip, header and every stotram tile fit one laptop
  screen (checked at 1280×720). The header is one row: the Sanskrit name at display size (not poster size), the
  English name, the deity line and the count. Stotram tiles are plain text in a leaf shape (two rounded corners,
  two nearly square), three across: Sanskrit title, English title, verse count and the one-line `tagline`. No
  artwork per stotram and no arched cards. The banner strip fades into the paper on all four sides, evenly left
  and right, so no wash edge or trail line ends hard at either side. *(2026-12-04)*
- **"Energies", not "deities", plus a Nature section.** The front page's groups are called energies ("Choose an
  energy"). Beside the six deities there is a seventh, **Nature (प्रकृति)**, for hymns to nature and the cosmos
  rather than a deity: the Nāsadīya Sūkta now, and other nature sūktas as they're added. Designed on the canvas
  first, then built. *(2026-12-10)*
- **Front-page hero is just the headline, the one-line intro and the lotus.** No Sanskrit line above the headline and
  no "Choose…" / "Begin with…" buttons; the petals are the way in. *(2026-12-10)*
- **The front page is a story cover; the library has its own page.** `/` tells one story in one continuous centred
  column (no text side by side), descending from space to earth; the old front page (lotus, arcade, one section per
  energy) lives at `/library`. This replaces the hero and night-mural front-page rules above for `/`; they still
  describe the Library page. Designed on the canvas as "v6", then built. *(2026-12-27)*
  - **Script, in order** (owner's words; keep them when editing): the Big Bang fact, shown first → "But if time and
    space began at the Big Bang, they didn't exist before it." → "What was there before?" → "The answer is simple:
    we do not know." → the screen goes white → the wars line → "Rig Vedic sages were wondering: How was the universe
    created?" → "Sanatana responded: को अद्धा वेद, Who really knows?" → the Nāsadīya statement → the tutorial →
    "Read the full Nāsadīya Sūkta" and "Read Ṛg Veda shlokas" → the sages paragraph and एकं सद्विप्रा बहुधा वदन्ति
    over the banyan → "View full library". Buttons are allowed on this page.
  - **Opening:** pure black with only the fact (no stars); the lines arrive on scroll; then a point of light, a
    white flash, and what it leaves: a spiral galaxy and stars. The galaxy should look real (stars along frayed
    arms, dust, a warm core), turn only within its own disc, and sit in one scene with its stars so nothing slides
    past it. The owner rejected: soft colour blobs and rings, a gold thread or travelling dot between sections, and
    a "what we know / what we don't know" diagram.
  - **Descent:** space → the earth's blue curve under the sages' question → sky and clouds → paper → hills.
  - **Tutorial verse:** Nāsadīya Sūkta verse 6 (the second-last), the verse the page has just quoted. It is read
    from the stotram file, so it always matches the verse page. The hymn keeps its tagline "The Rig Vedic Big Bang".
  - **Many names:** a banyan, as realistic as code can draw it (the first wash-and-line version was rejected): one
    trunk for the One, and five roots that reached the ground, one each for Vishnu, Shiva, Devi, Hanumān and Kṛṣṇa.
  - A stop-motion paper cut-out version of the same page exists on the canvas ("v5") as an alternative; not built.
- **The whole site is Warli art (2026-12-27).** This replaces the watercolour look above everywhere: the front page,
  the library and the reading pages. Designed on the canvas as "v7", then built.
  - **Look:** white rice-paste line and dot on a red-earth wall (`#8a3a22`), a dark mud wall for the opening of the
    front page, turmeric yellow for accents. Figures are the Warli kind (two triangles, a round head, line limbs).
    One look for everyone: no separate light or dark mode.
  - **Movement is stop-motion:** scenes with people are drawn twice with different poses and the two drawings take
    turns; scroll movement goes in steps, not glides.
  - **No universe or Big Bang simulation.** A spiral of dancers holding hands stands where the galaxy was. The white
    screen from the script stays, as the wall being whitewashed.
  - **Front page script change:** the question now reads "So what was there before?" and the line "The answer is
    simple: we do not know." is removed, so the question lingers; it is answered later in the page. The rest of
    the script above is unchanged.
  - **Front page pictures:** a strip of war (spearmen, archers, burning huts) and a strip of sages round a fire
    under the moon; hatched triangle hills with a rising sun where the night wall turns to red earth; a village
    strip at the foot of the page.
  - **Many names:** one sun, five rays, each landing on a small shrine with a name (Vishnu, Shiva, Devi, Hanumān,
    Kṛṣṇa). The banyan was dropped: the owner asked for something more native to Warli and chose the sun.
  - **Library:** two rings of dancers round a dotted sun; a grid of painted squares (the chauk), one per energy,
    each with a line-and-dot sign and no figure of the god (crescent and river, wheel and waves, dot in a triangle,
    full pot, hill with flag and sun, flute and peacock feather, tree under the sun); a bar of the energies that
    stays at the top while scrolling. The first Kṛṣṇa feather was rejected as badly drawn and redrawn.
  - **Reading pages:** the verse, meanings and notes sit on a cream panel with dark brown text, on the red wall
    (cream text straight on red is too tiring for long reading). Any card or tile on the wall is cream with dark
    text.
  - **Phones and the installed app:** the top bar is the name and one Library button; long painted strips slide
    sideways as you scroll; the five names become a grid under the sun; reading panels run edge to edge; buttons
    and links are at least 44px tall; bars and sheets keep clear of the notch and the home bar.
- **The front page explains the site; the library gets its own page (being designed).** The front page says what
  Stotram is and how to use it, not the list of every stotram. **Show, don't write:** the how-to is a verse that
  plays itself (a cursor points at a word, the card opens, the story opens) with step labels
  of two or three words. Three steps only; switching language is not a step (the English/हिन्दी pill just sits on the demo); no paragraphs of instructions, no feature descriptions. No "On every stotram page" feature strip.
  Instead, a section on how the sages came to see the divine in nature (fire → Agni, storm → Rudra/Shiva, sky →
  Vishnu, dawn → Uṣā, river → Sarasvatī, earth → Pṛthivī): knowing the deities builds reverence for nature and lets
  us see the world as the wise did. Kept visual: icon tiles with one line each and one Vedic line
  (Ṛg Veda 1.164.46), ancient texts only. The energies arcade and the per-energy stotram tiles move to a library
  page; the lotus petals lead there. Canvas boards: Home, Library, Reader. *(2026-12-25)*
- **Motion wherever it helps.** Gentle transitions: page content rises in on load, sections rise in on scroll, tiles
  and arches lift on hover, the word and story cards slide in when they change, meanings cross-fade when the language
  switches. Everything stops under "reduce motion". *(2026-12-25)*
- **Stotram page header: no stats, no verse-number buttons.** Under the title, byline and summary only the jump
  buttons About, Q&A and Print / PDF. The verse count, word count and annotation count, and the 1…N verse buttons,
  are gone. *(2026-12-10)*
- **Name the source in the header.** Wherever the text is part of a larger work and we know where, the stotram and
  verse page headers say so under the byline, with the number: "from Ṛgveda, maṇḍala 3, sūkta 62, mantra 10",
  "from Rāmarakṣā Stotra, śloka 33". Use the work's own divisions (maṇḍala, sūkta, mantra; parva, adhyāya; śloka; dohā),
  never "book, hymn, verse" (`source_text`). Free-standing hymns (most Śaṅkara stotras, Śiva Tāṇḍava) have none.
  *(2026-12-11)*
- **Taglines are one crisp line on what the hymn says**, not a description of the text: "Shiva's cosmic Tandava
  dance", "The formless form of Rudra", "Who is Shiva?". Short enough never to wrap on a tile (≤48 characters).
  *(2026-12-04)*
- **Verse visuals (being tried):** one image per verse, beside the verse (not inside story cards, not one per
  line). Figurative illustration in the style of the owner's Pinterest boards, not abstract code-drawn art. Pins are
  placeholders in mock-ups only; the site needs commissioned or licensed art. *(2026-12-04)*

## Theme cards

*(2026-11-18)* Each theme (concept) card has:

1. **A fuller description**: two or three plain sentences, what the theme is and why it matters in this hymn.
2. **The story** behind it, told in two short paragraphs (≤ ~900 characters): the myth or teaching the theme comes
   from, told as a picture, in everyday words. Note where it's told (`story_citations`), ancient texts only.
3. **Also sung**: two or three famous lines from elsewhere on the same theme: other stotrams, the Veda, epics and
   purāṇas, classical poetry, and well-known **pre-modern bhajans** (Tulsīdās, Narsinh Mehta…). Quote the line
   exactly as printed, with IAST for Sanskrit and a short plain meaning. Never film or modern songs (copyright).
   These devotional works count as `ancient` sources so they can be shown.

Only quote lines whose wording you've checked against a text; a line from memory gets a source `note` saying so.

## The word card

Order, top to bottom *(2026-11-17)*:

1. the word (Devanagari)
2. IAST
3. its meaning in this verse
4. the word split, each part with **its own meaning right under it**
5. a preview of the story card on this phrase, with "Read the story →"
6. an `aside`: one or two lines, if the word has one
7. a **theology note on this single word**, if there is one, **at the end** (see below)

There is no grammar section, compound section, sandhi rules, roots or confidence line on the card. That data stays in
the file for the checks; the card doesn't show it.

- **Part meanings are one word** (or a short phrase when one word would mislead): "falling", not "falling, dripping".
  Pick the sense the verse's translation actually uses. No "(cf. …)" or "here …" notes. *(2026-11-17)*
- **Whole-word meanings** stay as natural phrases ("the forest of matted hair").
- **Name who or what is meant.** When a meaning only implies its referent ("Him", "which", "the Reality", "the bee",
  "may (it)…"), add a short clarifier: "in a certain sky-clad Reality, i.e. Śiva", "(in Him, i.e. Śiva) whose head is
  resplendent", "may (my mind) hold". Hindi: "अर्थात् शिव", matching the case ("…नाशक को, अर्थात् शिव को"). Each card
  is read alone, so repeat it on every word that needs it. *(2026-11-17)*

## Story cards (annotations)

- **Earn the card.** A card needs a story, a layered meaning, a picture worth seeing, or a variant that changes the
  sense. If it only explains the image the word already gives, write a 1–2 line `aside` on that word (≤220 chars)
  instead. Example: the v2 *kaṭāha*-cauldron card became an aside on जटाकटाह. *(2026-11-17)*
- **Length:** like verse 1 of Śiva Tāṇḍava: about 300–450 characters per language, one hook and one insight, at most
  two short paragraphs. The validator warns above 500. *(2026-11-17)*
- **Help the reader see.** Describe the picture, its contrasts and what it shows, not the scholarship around it. The
  model is the v2 moon card *(2026-11-17)*:
  > Picture the head this verse has built. Up in the matted locks the Gaṅgā whirls; at the crest rests a *kiśora*
  > moon, a thin young crescent, cool and pale; and just below, on the forehead, a fire crackles and blazes. Water and
  > moon on one side, fire on the other, all on one head…
- **Placement.** A theology note on **one word** (`refs` = that single word) is shown inside that word's card, at the
  end of the card. Notes on a phrase, a line or a general idea stay as cards beside the verse. So when a theological
  point is really about one word, give it `refs: ["wN"]`. *(2026-11-17)*
- **The owner reviews cards one by one** and says keep, cut or rewrite. A cut card's point moves into an `aside`.
  Retarget any links to it (`#v2-a1` → `#verse-2`) and log the change in `review.history`.

## Plain language

- **Everyday words.** Readers are ordinary devotees, often reading English as a second language. Use words a
  12-year-old knows, while keeping the images vivid: golden-brown, not *tawny*; shining, not *resplendent*; offering,
  not *oblation*; directions, not *quarters*; crowd, not *throng*; unmatched, not *peerless*. This applies to
  translations, meanings, cards and asides alike. *(2026-11-17)*

- **No grammar labels in visible text**, in English or Hindi: no locative, accusative, dative, genitive, nominative,
  vocative, bahuvrīhi, tatpuruṣa, dvandva, visarga, avagraha, imperative, optative, participle, neuter/feminine,
  dual, suffix, sūtra numbers; no सप्तमी, द्वितीया, चतुर्थी, विभक्ति, बहुव्रीहि, विसर्ग, लोट्, प्रत्यय, नपुंसक… Say what
  the form *does*: "the *-i* ending means 'on the head'", "the form used for exactly two", "a wish: 'may he…'".
  Sanskrit words in *italics* are fine. *(2026-11-17)*
- Hindi is natural Hindi, not English glosses dropped into Devanagari ('lined up' → 'पंक्तिबद्ध').

## Sources and attribution

- **Cite everything in the data; show only ancient texts on the site.** Monier-Williams, vyakhya.org, shlokam.org,
  sanskritdocuments (its translation page is "Samskrit Academy"), Wikisource, printed editions and other modern
  sources stay in `sources` and `citations` for the checks and provenance. Only sources with `ancient: true` (the hymn
  itself, itihāsa, purāṇa, śāstra such as Pāṇini) are rendered. `lib/public.ts` strips the rest before pages render.
  *(2026-11-17)*
- **Never name a modern source in visible text** (cards, asides, bhāvārtha, meanings), in either script: no "MW",
  "Monier-Williams" / मोनियर-विलियम्स, "vyakhya.org", "Samskrit Academy" / संस्कृत अकादमी, विकिस्रोत, रामकृष्ण मठ.
  *(2026-11-17)*
- **No attributions at all.** Not "says one commentary", "(one commentary: …)", "one translation", "another gloss",
  "in one reading", "एक व्याख्या के अनुसार". State the interpretation plainly as the meaning. Where a word genuinely
  carries two senses, give both as senses of the word ("*prapañca* can mean a heap or the whole manifest world").
  *(2026-11-17)*
  - Variant cards keep the variant itself ("the text is also found as *X*", "most printings have *X*") but never say
    who reads it.
  - Attributing to a **tradition or school** is still right where a reading isn't the plain sense ("tradition
    holds…", "in Śaiva Siddhānta…"); judge T4.5 expects it. What's banned is crediting a specific commentary,
    translator or website.
  - **Don't hedge a plain identification.** When it's simply who or what is meant (the snake on Śiva's neck is
    Vāsuki), say it outright: "a snake: Vāsuki, king of the snakes", not "tradition names it Vāsuki" /
    "परम्परा इसे वासुकि मानती है". Keep "tradition holds" for interpretations. *(2026-11-18)*

## Review status

AI never sets `reviewed` / `scholar_approved`. Any editorial pass after `ai_verified` (like the ones above) is logged
in `review.history`, and the verse should go back through `/stotram-refine` judges before a human signs it off.

## Awadhi texts

- **The library includes Awadhi, starting with the Hanumān Cālīsā.** Same page and same rules as the Sanskrit stotrams. The
  text keeps its Awadhi spelling (*jasu*, *guna*, *bimala*); it is never corrected towards Sanskrit or modern Hindi.
  *(2026-12-25)*
- Working defaults until the owner says otherwise: verses go by their traditional names ("Chaupāī 1", "Closing dohā"), and the
  word card leaves out "Word split" when the word is a single piece.
