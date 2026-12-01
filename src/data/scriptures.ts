import { Chapter, ScriptureCollection, Verse } from '../types/library';

export const HERO_ARCHIVE_IMAGE = '/src/assets/images/hero_palm_leaf_archive_1796133330839.jpg';

export const SCRIPTURE_COLLECTIONS: ScriptureCollection[] = [
  {
    id: 'bhagavad-gita',
    title: 'Bhagavad Gita',
    sanskritTitle: 'श्रीमद्भगवद्गीता',
    teluguTitle: 'శ్రీమద్భగవద్గీత',
    era: '18 Chapters · 700 Shlokas',
    tradition: 'Vyasa · Bhishma Parva',
    coverImage: '/src/assets/images/scripture_mahabharata_1796133332232.jpg',
    shortDescription:
      'Complete 18 chapters and all 700 verses of Sri Krishna’s luminous dialogue on Karma, Bhakti, Raja, and Jnana Yoga.',
    fullDescription:
      'Complete 700-shloka archive across all 18 chapters with Devanagari, Telugu script, IAST, and multi-scholar commentaries.',
    chaptersCountLabel: 'All 18 Chapters · 700 Shlokas',
  },
  {
    id: 'mahabharata',
    title: 'Mahabharata',
    sanskritTitle: 'महाभारतम्',
    teluguTitle: 'మహాభారతం',
    era: '18 Parvas · Complete Epic',
    tradition: 'Vyasa Samhita',
    coverImage: '/src/assets/images/scripture_mahabharata_1796133332232.jpg',
    shortDescription:
      'The complete epic across all 18 Parvas from Adi Parva to Svargarohana Parva—exploring Dharma, statecraft, and human destiny.',
    fullDescription:
      'Composed by Maharshi Vyasa, every Parva and Adhyaya of the Mahabharata is browsable shloka by shloka.',
    chaptersCountLabel: 'All 18 Parvas · Complete Text',
  },
  {
    id: 'ramayana',
    title: 'Valmiki Ramayana',
    sanskritTitle: 'श्रीमद्वाल्मीकिरामायणम्',
    teluguTitle: 'వాల్మీకి రామాయణం',
    era: '7 Kandas · ~24,000 Shlokas',
    tradition: 'Valmiki Tradition',
    coverImage: '/src/assets/images/scripture_ramayana_1796133332404.jpg',
    shortDescription:
      'Complete 7 Kandas from Bala Kanda through Uttara Kanda with Sanskrit text, English translations, and word meanings.',
    fullDescription:
      'Revered as the Adi Kavya (First Poem), Sage Valmiki’s Ramayana across every Kanda, Sarga, and Shloka.',
    chaptersCountLabel: 'All 7 Kandas · Complete Text',
  },
  {
    id: 'upanishads',
    title: 'Principal Upanishads',
    sanskritTitle: 'ईश · केन · कठ · मुण्डक · बृहदारण्यक',
    teluguTitle: 'ప్రధాన ఉపనిషత్తులు',
    era: '12 Principal Upanishads',
    tradition: 'Vedanta Seers',
    coverImage: '/src/assets/images/scripture_upanishads_1796133332563.jpg',
    shortDescription:
      'Complete mantras and classical Bhashyas across Isha, Kena, Katha, Prashna, Mundaka, Mandukya, Taittiriya, Aitareya, Chandogya, Brihadaranyaka, and more.',
    fullDescription:
      'The philosophical crown of the Vedas—complete sections, mantras, and classical Vedantic commentaries.',
    chaptersCountLabel: '12 Upanishads · Complete Mantras',
  },
  {
    id: 'vedas',
    title: 'The Four Vedas',
    sanskritTitle: 'ऋग्वेद · यजुर्वेद · सामवेद · अथर्ववेद',
    teluguTitle: 'చతుర్వేదాలు',
    era: '4 Samhitas · Complete Corpus',
    tradition: 'Vedic Rishis',
    coverImage: '/src/assets/images/scripture_vedas_1796133332374.jpg',
    shortDescription:
      'Complete Rigveda (10 Mandalas), Shukla Yajurveda (40 Adhyayas), Samaveda, and Atharvaveda (20 Kandas).',
    fullDescription:
      'Preserved through exact oral prosody for millennia—browse every Mandala, Adhyaya, Kanda, and Sukta.',
    chaptersCountLabel: 'All 4 Vedas · Complete Hymns',
  },
];

export const CHAPTERS: Chapter[] = [
  // Mahabharata & Gita
  {
    id: 'bg-2',
    scriptureId: 'bhagavad-gita',
    numberLabel: 'Chapter 02',
    title: 'Sankhya Yoga — The Yoga of Discernment',
    titleTelugu: 'సాంఖ్య యోగం (ద్వితీయాధ్యాయం)',
    subtitle: 'Bhagavad Gita · Bhishma Parva',
    overviewEn:
      'Krishna counsels Arjuna on the indestructibility of the Self, equanimity in action, and doing one’s duty without anxiety over outcomes.',
    overviewTe:
      'ఆత్మ యొక్క శాశ్వతత్వాన్ని, ఫలాపేక్ష లేని కర్మయోగ రహస్యాన్ని, మరియు సుఖదుఃఖాలలో స్థితప్రజ్ఞతను శ్రీకృష్ణుడు ఈ అధ్యాయంలో బోధిస్తాడు.',
  },
  {
    id: 'bg-4',
    scriptureId: 'bhagavad-gita',
    numberLabel: 'Chapter 04',
    title: 'Jnana Karma Sanyasa Yoga — Wisdom in Action',
    titleTelugu: 'జ్ఞాన కర్మ సన్యాస యోగం',
    subtitle: 'Bhagavad Gita · Bhishma Parva',
    overviewEn:
      'Explores how wisdom transforms daily action into selfless offering and how Dharma renews itself across ages.',
    overviewTe:
      'జ్ఞానంతో కూడిన కర్మ బంధాన్ని ఎలా తొలగిస్తుందో మరియు ధర్మ సంస్థాపన రహస్యాన్ని వివరించే అధ్యాయం.',
  },
  {
    id: 'bg-6',
    scriptureId: 'bhagavad-gita',
    numberLabel: 'Chapter 06',
    title: 'Dhyana Yoga — Mastery of the Mind',
    titleTelugu: 'ధ్యాన యోగం',
    subtitle: 'Bhagavad Gita · Bhishma Parva',
    overviewEn:
      'Focuses on self-elevation, mental discipline, and transforming the mind from an adversary into a steady friend.',
    overviewTe:
      'మనస్సును నిగ్రహించి ఆత్మోన్నతిని సాధించే ధ్యాన మార్గాన్ని ఈ అధ్యాయం బోధిస్తుంది.',
  },
  {
    id: 'mb-vana',
    scriptureId: 'mahabharata',
    numberLabel: 'Vana Parva',
    title: 'Yaksha Prashna — Dialogue on Living Wisdom',
    titleTelugu: 'యక్ష ప్రశ్నలు (వనపర్వం)',
    subtitle: 'Mahabharata · Aranya Parva 3.313',
    overviewEn:
      'Yudhishthira answers profound riddles on what sustains life, what makes a person noble, and the greatest wonder of human existence.',
    overviewTe:
      'ధర్మరాజు యక్షుని ప్రశ్నలకు ఇచ్చిన అద్భుతమైన నైతిక, తాత్విక సమాధానాల సంకలనం.',
  },

  // Ramayana
  {
    id: 'ram-bala',
    scriptureId: 'ramayana',
    numberLabel: 'Bala Kanda',
    title: 'Sarga 01 — Portrait of the Ideal Dharmic Being',
    titleTelugu: 'బాలకాండ · ప్రథమ సర్గ',
    subtitle: 'Valmiki Ramayana · 1.1',
    overviewEn:
      'Sage Valmiki asks Narada if there exists a living exemplar of integrity, courage, gratitude, and compassion.',
    overviewTe:
      'సకల సద్గుణ సంపన్నుడైన ఆదర్శ పురుషుడు ఎవరని వాల్మీకి మహర్షి నారదుడిని ప్రశ్నించే ఆరంభ ఘట్టం.',
  },
  {
    id: 'ram-ayodhya',
    scriptureId: 'ramayana',
    numberLabel: 'Ayodhya Kanda',
    title: 'Sarga 109 — Truth as the Pillar of Dharma',
    titleTelugu: 'అయోధ్యకాండ · సత్యనిరతి',
    subtitle: 'Valmiki Ramayana · 2.109',
    overviewEn:
      'Sri Rama explains why truthfulness is not mere speech, but the moral architecture holding society together.',
    overviewTe:
      'సత్యమే లోకానికి ఆధారమని, సత్యం నుండే ధర్మం ఉద్భవిస్తుందని శ్రీరాముడు వివరించే ఘట్టం.',
  },
  {
    id: 'ram-sundara',
    scriptureId: 'ramayana',
    numberLabel: 'Sundara Kanda',
    title: 'Sarga 12 — Perseverance & Inner Courage',
    titleTelugu: 'సుందరకాండ · కార్యసాధన',
    subtitle: 'Valmiki Ramayana · 5.12',
    overviewEn:
      'Hanuman reflects in Lanka that unbroken resolve and optimism (Anirveda) are the true roots of every noble achievement.',
    overviewTe:
      'నిరాశ చెందకుండా పట్టుదలతో ప్రయత్నించడమే సమస్త శ్రేయస్సులకు మూలమని హనుమంతుడు భావించే ఘట్టం.',
  },
  {
    id: 'ram-yuddha',
    scriptureId: 'ramayana',
    numberLabel: 'Yuddha Kanda',
    title: 'Sarga 18 — The Vow of Fearless Refuge',
    titleTelugu: 'యుద్ధకాండ · శరణాగతి ధర్మం',
    subtitle: 'Valmiki Ramayana · 6.18',
    overviewEn:
      'Sri Rama declares his universal promise of protection to anyone who seeks refuge with sincerity, transcending enmity.',
    overviewTe:
      'శరణు కోరి వచ్చిన వారికి అభయం ఇవ్వడం తన శాశ్వత వ్రతమని శ్రీరాముడు ప్రకటించే మహా వాక్యం.',
  },

  // Vedas
  {
    id: 'ved-rv1',
    scriptureId: 'vedas',
    numberLabel: 'Rigveda 1.1',
    title: 'Agni Sukta — Hymn to the Sacred Flame',
    titleTelugu: 'ఋగ్వేదం · అగ్ని సూక్తం',
    subtitle: 'Mandala 1 · Sukta 1',
    overviewEn:
      'The opening mantra of the Rigveda invoking Agni as light, aspiration, and messenger between the human and the cosmic.',
    overviewTe:
      'వేద వాఙ్మయంలో ప్రథమ మంత్రం—జ్ఞాన జ్యోతికి, యజ్ఞానికి ప్రతీక అయిన అగ్నిని స్తుతించే మంత్రం.',
  },
  {
    id: 'ved-rv3',
    scriptureId: 'vedas',
    numberLabel: 'Rigveda 3.62',
    title: 'Gayatri Mantra — Illumination of Intellect',
    titleTelugu: 'గాయత్రీ మంత్రం (ఋగ్వేదం 3.62.10)',
    subtitle: 'Mandala 3 · Rishi Vishwamitra',
    overviewEn:
      'A universal prayer meditating upon the radiant source of creation to awaken clarity and wisdom within human intelligence.',
    overviewTe:
      'సమస్త సృష్టికి మూలమైన సవితృ దేవుని దివ్య తేజస్సు మన బుద్ధిని సన్మార్గంలో ప్రేరేపించాలని కోరే విశ్వప్రార్థన.',
  },
  {
    id: 'ved-rv10-unity',
    scriptureId: 'vedas',
    numberLabel: 'Rigveda 10.191',
    title: 'Samjnana Sukta — Hymn of Collective Harmony',
    titleTelugu: 'సంజ్ఞాన సూక్తం · ఐకమత్య మంత్రం',
    subtitle: 'Mandala 10 · Sukta 191',
    overviewEn:
      'The closing hymn of the Rigveda calling communities to walk together, speak in harmony, and unite their hearts in shared purpose.',
    overviewTe:
      'మానవ సమాజమంతా కలిసి నడవాలని, ఒకే మనస్సుతో సద్భావనను పెంపొందించుకోవాలని బోధించే ఋగ్వేద అంతిమ సూక్తం.',
  },
  {
    id: 'ved-av12',
    scriptureId: 'vedas',
    numberLabel: 'Atharvaveda 12.1',
    title: 'Bhumi Sukta — Reverence for Mother Earth',
    titleTelugu: 'భూమి సూక్తం (అథర్వవేదం)',
    subtitle: 'Kanda 12 · Sukta 1',
    overviewEn:
      'One of humanity’s oldest ecological hymns celebrating truth, cosmic order, compassion, and stewardship of the living Earth.',
    overviewTe:
      'సత్యం, ఋతం, తపస్సులచే భూమాత నిలబడి ఉందని, ప్రకృతిని గౌరవించాలని చాటే ప్రాచీన పర్యావరణ సూక్తం.',
  },

  // Upanishads
  {
    id: 'up-isha',
    scriptureId: 'upanishads',
    numberLabel: 'Isha 01',
    title: 'Isha Upanishad — Sacredness of All Existence',
    titleTelugu: 'ఈశావాస్యోపనిషత్తు · ప్రథమ మంత్రం',
    subtitle: 'Shukla Yajurveda · Mantra 1',
    overviewEn:
      'Teaches how to live fully in the world through detachment and non-covetousness, recognizing the Divine pervading every atom.',
    overviewTe:
      'ఈ చరాచర జగత్తంతా ఈశ్వర వ్యాప్తమని గ్రహించి, త్యాగభావంతో జీవితాన్ని ఆనందించాలని బోధించే మంత్రం.',
  },
  {
    id: 'up-katha',
    scriptureId: 'upanishads',
    numberLabel: 'Katha 1.3',
    title: 'Katha Upanishad — Arise, Awake, and Realize',
    titleTelugu: 'కఠోపనిషత్తు · ఉత్తిష్ఠత జాగ్రత',
    subtitle: 'Krishna Yajurveda · Valli 3',
    overviewEn:
      'Yama’s urgent call to young Nachiketa to rise from spiritual slumber and walk the razor’s edge of discernment.',
    overviewTe:
      'అజ్ఞాన నిద్ర నుండి మేల్కొని, జ్ఞానుల వద్ద ఆత్మతత్వాన్ని గ్రహించాలని నచికేతుడికి యముడు చేసిన ఉపదేశం.',
  },
  {
    id: 'up-brihad',
    scriptureId: 'upanishads',
    numberLabel: 'Brihadaranyaka 1.3',
    title: 'Pavamana Mantra — From Unreal to Truth',
    titleTelugu: 'బృహదారణ్యకోపనిషత్తు · అసతో మా సద్గమయ',
    subtitle: 'Shukla Yajurveda · 1.3.28',
    overviewEn:
      'A timeless triple aspiration: lead us from illusion to truth, from darkness to light, and from mortality to inner immortality.',
    overviewTe:
      'అసత్యం నుండి సత్యం వైపు, చీకటి నుండి వెలుగు వైపు, మృత్యువు నుండి అమరత్వం వైపు నడిపించమని కోరే పరమ ప్రార్థన.',
  },
  {
    id: 'up-taittiriya',
    scriptureId: 'upanishads',
    numberLabel: 'Taittiriya 1.11',
    title: 'Shikshavalli — Convocation of Ethical Living',
    titleTelugu: 'తైత్తిరీయోపనిషత్తు · సత్యం వద ధర్మం చర',
    subtitle: 'Krishna Yajurveda · Anuvaka 11',
    overviewEn:
      'The ancient Gurukula graduation address instructing students to speak truth, practice Dharma, never neglect study, and serve parents and teachers.',
    overviewTe:
      'విద్యార్థి తన గురుకులాన్ని వీడే సమయంలో ఆచార్యుడు ఇచ్చే జీవిత మార్గదర్శక ఉపదేశం.',
  },
];

export const VERSES: Verse[] = [
  {
    id: 'bg-2-47',
    accessionCode: 'MBG-02-047',
    scriptureId: 'bhagavad-gita',
    chapterId: 'bg-2',
    chapterTitle: 'Sankhya Yoga — The Yoga of Discernment',
    chapterTitleTelugu: 'సాంఖ్య యోగం',
    verseNumber: '2.47',
    sanskritDevanagari:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    iast: 'karmaṇy evādhikāras te mā phaleṣu kadācana |\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi ||',
    teluguScript:
      'కర్మణ్యేవాధికారస్తే మా ఫలేషు కదాచన |\nమా కర్మఫలహేతుర్భూర్మా తే సంగోఽస్త్వకర్మణి ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Each quarter has 8 syllables; pause cleanly after ते (te) and भूः (bhūḥ).',
    pronunciationNotes:
      'Pronounce कर्मण्ये (karmaṇye) with a retroflex nasal ṇ; hold the long ā in अधिकारस्ते (adhikāras-te) and मा (mā); articulate the avagraha hiatus in सङ्गोऽस्त्वकर्मणि as "saṅgo-stva-karmaṇi".',
    wordByWord: [
      {
        sanskrit: 'कर्मणि',
        iast: 'karmaṇi',
        telugu: 'కర్మణి',
        grammar: 'Locative Singular (Neuter)',
        root: '√kṛ (to act / do)',
        meaningEn: 'in action / prescribed duty',
        meaningTe: 'కర్మ యందు (పని చేయడంలో మాత్రమే)',
      },
      {
        sanskrit: 'एव',
        iast: 'eva',
        telugu: 'ఏవ',
        grammar: 'Indeclinable emphatic particle',
        root: 'Indeclinable',
        meaningEn: 'alone / solely',
        meaningTe: 'మాత్రమే',
      },
      {
        sanskrit: 'अधिकारः',
        iast: 'adhikāraḥ',
        telugu: 'అధికారః',
        grammar: 'Nominative Singular (Masculine)',
        root: 'adhi + √kṛ',
        meaningEn: 'right, agency, jurisdiction',
        meaningTe: 'అధికారము / హక్కు',
      },
      {
        sanskrit: 'ते',
        iast: 'te',
        telugu: 'తే',
        grammar: 'Genitive Singular Pronoun',
        root: 'yuṣmad (you)',
        meaningEn: 'your / unto you',
        meaningTe: 'నీకు',
      },
      {
        sanskrit: 'मा फलेषु',
        iast: 'mā phaleṣu',
        telugu: 'మా ఫలేషు',
        grammar: 'Prohibitive + Locative Plural',
        root: 'phala (fruit / result)',
        meaningEn: 'never in the fruits / outcomes',
        meaningTe: 'ఫలితాలపై ఎప్పుడూ కాదు',
      },
      {
        sanskrit: 'कदाचन',
        iast: 'kadācana',
        telugu: 'కదాచన',
        grammar: 'Indeclinable temporal adverb',
        root: 'kadā + cana',
        meaningEn: 'at any time / ever',
        meaningTe: 'ఎన్నటికీ',
      },
      {
        sanskrit: 'कर्मफलहेतुः',
        iast: 'karma-phala-hetuḥ',
        telugu: 'కర్మఫలహేతుః',
        grammar: 'Tatpurusha Compound',
        root: 'karma + phala + hetu',
        meaningEn: 'motivated solely by the fruits of action',
        meaningTe: 'కర్మఫలమే ప్రేరణగా కలవాడు',
      },
      {
        sanskrit: 'अकर्मणि',
        iast: 'akarmaṇi',
        telugu: 'అకర్మణి',
        grammar: 'Locative Singular',
        root: 'na + √kṛ',
        meaningEn: 'in inaction / shirking duty',
        meaningTe: 'పని మానివేయడం (అకర్మ) యందు',
      },
    ],
    translations: {
      literal:
        'Your jurisdiction is over action alone, never over its fruits at any time. Let not the fruit of action be your motive, nor let your attachment be to inaction.',
      philosophical:
        'You have mastery over the integrity of your effort, never over the orchestration of outcomes. Act without making reward your driver, yet never retreat into apathy or avoidance.',
      modern:
        'Focus completely on the excellence and ethics of your work rather than obsessing over applause, metrics, or results—and never use detachment as an excuse to become passive.',
      telugu:
        'నీకు కర్మ (పని) చేయడంలో మాత్రమే అధికారం ఉంది, దాని ఫలితాలపై ఎన్నటికీ లేదు. నీవు కర్మఫలానికి కారకుడవని భావించవద్దు; అలాగని కర్మ చేయకుండా సోమరిగా ఉండటానికి ఆసక్తి చూపవద్దు.',
    },
    explanationEn:
      'Often misunderstood as telling people not to have goals, this verse actually separates agency from anxiety. Outcomes depend on countless external conditions beyond one person’s control, whereas effort, intention, and craftsmanship belong entirely to us. At the same time, Krishna warns against passive fatalism ("mā te saṅgo ’stv akarmaṇi")—detachment is meant to fuel fearless excellence, not laziness.',
    explanationTe:
      'ఈ శ్లోకం మనిషిలోని ఆందోళనను తొలగించి కర్మదక్షతను పెంచుతుంది. మనం చేసే పని యొక్క నాణ్యత మన చేతిలో ఉంటుంది, కానీ ఫలితం అనేక బాహ్య పరిస్థితులపై ఆధారపడి ఉంటుంది. ఫలితంపై విపరీతమైన ఆరాటం లేనప్పుడు మనస్సు ప్రశాంతంగా ఉండి, పనిని మరింత సమర్థవంతంగా చేయగలుగుతుంది. అదే సమయంలో ఫలితం నా చేతిలో లేదు కదా అని పని మానివేయకూడదని (అకర్మణి) కూడా స్పష్టం చేస్తోంది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Desire-driven action binds the mind to rebirth and restlessness. Performing prescribed duty as Nishkama Karma purifies the intellect (Chitta-shuddhi), making it fit for Self-knowledge.',
        summaryTe:
          'ఫలాపేక్షతో చేసే కర్మ మనస్సును బంధిస్తుంది. నిష్కామ కర్మ చిత్తశుద్ధిని కలిగించి ఆత్మజ్ఞానానికి మార్గం సుగమం చేస్తుందని శంకరాచార్యుల భాష్యం.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Sri Ramanujacharya',
        summaryEn:
          'Because the Divine is the ultimate bestower of results, claiming personal ownership over outcomes is an illusion. Offer the action in service of the Supreme while discharging your earthly responsibility.',
        summaryTe:
          'ఫలితాలను ప్రసాదించేవాడు పరమాత్మయే కనుక కర్మను భగవదర్పణ బుద్ధితో, అహంకారం లేకుండా చేయాలని రామానుజాచార్యులు వివరించారు.',
      },
      {
        tradition: 'Practical Modern Ethics',
        scholar: 'Swami Vivekananda & Gandhi Tradition',
        summaryEn:
          'This verse is the manifesto of fearless integrity: when means are pure and effort is wholehearted, fear of failure vanishes and every daily task becomes worship.',
        summaryTe:
          'విజయపరాజయాల భయం లేకుండా, మార్గం పవిత్రంగా ఉంచుకుని సంపూర్ణ ఏకాగ్రతతో పనిచేయడమే ఆధునిక జీవన యోగమని వివేకానంద-గాంధీయ దృక్పథం.',
      },
    ],
    topics: ['karma', 'dharma', 'yoga'],
    modernReflection:
      'Before beginning a challenging task today, ask: "What does doing this well look like right now, independent of how others react?"',
  },
  {
    id: 'bg-2-48',
    accessionCode: 'MBG-02-048',
    scriptureId: 'bhagavad-gita',
    chapterId: 'bg-2',
    chapterTitle: 'Sankhya Yoga — The Yoga of Discernment',
    chapterTitleTelugu: 'సాంఖ్య యోగం',
    verseNumber: '2.48',
    sanskritDevanagari:
      'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥',
    iast: 'yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya |\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate ||',
    teluguScript:
      'యోగస్థః కురు కర్మాణి సంగం త్యక్త్వా ధనంజయ |\nసిద్ధ్యసిద్ధ్యోః సమో భూత్వా సమత్వం యోగ ఉచ్యతే ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Crisp four-quarter cadence; emphasize "samatvaṁ yoga ucyate" as the defining maxim.',
    pronunciationNotes:
      'Note the conjunct consonant in सिद्ध्यसिद्ध्योः (siddhy-asiddhyoḥ) and nasalization in सङ्गं (saṅgaṁ).',
    wordByWord: [
      {
        sanskrit: 'योगस्थः',
        iast: 'yoga-sthaḥ',
        telugu: 'యోగస్థః',
        grammar: 'Nominative Singular Compound',
        root: 'yoga + √sthā (established in)',
        meaningEn: 'steadfast in inner harmony / Yoga',
        meaningTe: 'యోగమునందు స్థిరపడినవాడవై',
      },
      {
        sanskrit: 'कुरु कर्माणि',
        iast: 'kuru karmāṇi',
        telugu: 'కురు కర్మాణి',
        grammar: 'Imperative 2nd Sg. + Accusative Pl.',
        root: '√kṛ',
        meaningEn: 'perform your actions',
        meaningTe: 'కర్మలను ఆచరించుము',
      },
      {
        sanskrit: 'सङ्गं त्यक्त्वा',
        iast: 'saṅgaṁ tyaktvā',
        telugu: 'సంగం త్యక్త్వా',
        grammar: 'Accusative + Gerund',
        root: '√tyaj (to relinquish)',
        meaningEn: 'having given up clinging attachment',
        meaningTe: 'ఆసక్తిని విడిచిపెట్టి',
      },
      {
        sanskrit: 'सिद्ध्यसिद्ध्योः',
        iast: 'siddhy-asiddhyoḥ',
        telugu: 'సిద్ధ్యసిద్ధ్యోః',
        grammar: 'Locative Dual Dvandva Compound',
        root: 'siddhi (success) + asiddhi (failure)',
        meaningEn: 'in success and in failure alike',
        meaningTe: 'జయాపజయాల యందు (సిద్ధి అసిద్ధులలో)',
      },
      {
        sanskrit: 'समः भूत्वा',
        iast: 'samaḥ bhūtvā',
        telugu: 'సమః భూత్వా',
        grammar: 'Nominative + Gerund',
        root: 'sama + √bhū',
        meaningEn: 'becoming even-minded / balanced',
        meaningTe: 'సమబుద్ధి కలవాడవై',
      },
      {
        sanskrit: 'समत्वम्',
        iast: 'samatvam',
        telugu: 'సమత్వం',
        grammar: 'Abstract Neuter Noun',
        root: 'sama + tva',
        meaningEn: 'equanimity / inner balance',
        meaningTe: 'సమభావము / స్థిరత్వము',
      },
      {
        sanskrit: 'योगः उच्यते',
        iast: 'yogaḥ ucyate',
        telugu: 'యోగః ఉచ్యతే',
        grammar: 'Nominative + Passive Present',
        root: '√vac (to call / define)',
        meaningEn: 'is called Yoga',
        meaningTe: 'యోగమని పిలువబడుతుంది',
      },
    ],
    translations: {
      literal:
        'Established in Yoga, perform actions having abandoned attachment, O Dhananjaya, remaining equal in success and failure. Equanimity indeed is called Yoga.',
      philosophical:
        'Rooted in inner stillness, engage in the world without possessiveness, meeting triumph and setback with an unshaken center; that very evenness of mind is Yoga.',
      modern:
        'Work from a grounded state of mind—don’t let praise inflate you or setbacks break you. Emotional resilience and steadiness under pressure are the essence of Yoga.',
      telugu:
        'ఓ ధనంజయా! ఆసక్తిని విడిచిపెట్టి, జయాపజయాలను సమానంగా స్వీకరిస్తూ యోగస్థితిలో ఉండి నీ కర్మలను ఆచరించు. ఆ సమత్వ భావమే (మనస్సు యొక్క సమతుల్యతే) యోగమని చెప్పబడుతుంది.',
    },
    explanationEn:
      'Here the Gita offers one of the clearest definitions of Yoga in all Indian literature: Samatvam Yoga Uchyate—Yoga is equanimity. Before it refers to physical postures, Yoga means keeping an unshakeable inner equilibrium whether plans succeed or stumble.',
    explanationTe:
      '"సమత్వం యోగ ఉచ్యతే" — ఈ చిన్న వాక్యం భారతీయ తత్వశాస్త్రంలో అత్యంత ప్రసిద్ధమైన నిర్వచనం. విజయం వచ్చినప్పుడు అతిగా పొంగిపోకుండా, అపజయం కలిగినప్పుడు కుంగిపోకుండా మనస్సును సమస్థితిలో ఉంచుకోవడమే నిజమైన యోగం.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'When action is performed solely as an offering, both success and failure cease to agitate the ego; that quiet equanimity prepares the mind for non-dual realization.',
        summaryTe:
          'సమత్వ బుద్ధితో చేసే కర్మ అహంకారాన్ని నశింపజేసి అద్వైత జ్ఞానానికి అర్హతను కలిగిస్తుంది.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Sri Ramanujacharya',
        summaryEn:
          'Equanimity comes from trusting that all events unfold within the Divine order; the devotee remains calm because the goal is pleasing God, not personal vanity.',
        summaryTe:
          'భగవంతుని సంకల్పంపై విశ్వాసం ఉన్నప్పుడు జయాపజయాల పట్ల సమాన దృష్టి సహజంగా కలుగుతుందని రామానుజ భాష్యం.',
      },
      {
        tradition: 'Integral Yoga',
        scholar: 'Sri Aurobindo',
        summaryEn:
          'Equality (Samata) is not cold indifference; it is a vast, luminous calm that receives all life experiences without losing clarity or creative power.',
        summaryTe:
          'సమత్వం అంటే నిర్లిప్తత కాదు; అది ప్రతి పరిస్థితిని ప్రశాంతమైన, విశాలమైన చైతన్యంతో ఎదుర్కొనే ఆత్మశక్తి.',
      },
    ],
    topics: ['yoga', 'karma', 'dharma'],
    modernReflection:
      'Notice one minor frustration or praise today and practice holding an extra two breaths of calm before reacting.',
  },
  {
    id: 'bg-2-20',
    accessionCode: 'MBG-02-020',
    scriptureId: 'bhagavad-gita',
    chapterId: 'bg-2',
    chapterTitle: 'Sankhya Yoga — The Yoga of Discernment',
    chapterTitleTelugu: 'సాంఖ్య యోగం',
    verseNumber: '2.20',
    sanskritDevanagari:
      'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥',
    iast: 'na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre ||',
    teluguScript:
      'న జాయతే మ్రియతే వా కదాచిన్నాయం భూత్వా భవితా వా న భూయః |\nఅజో నిత్యః శాశ్వతోఽయం పురాణో న హన్యతే హన్యమానే శరీరే ||',
    chandas: 'Trishtubh (11 × 4 syllables)',
    chandasPattern: 'Elevated 11-syllable meter echoing the Katha Upanishad.',
    pronunciationNotes:
      'Distinguish between न हन्यते (na hanyate — is not slain) and हन्यमाने (hanyamāne — while being slain).',
    wordByWord: [
      {
        sanskrit: 'न जायते',
        iast: 'na jāyate',
        telugu: 'న జాయతే',
        grammar: 'Negative + Present Middle',
        root: '√jan (to be born)',
        meaningEn: 'is never born',
        meaningTe: 'జన్మించదు',
      },
      {
        sanskrit: 'म्रियते वा',
        iast: 'mriyate vā',
        telugu: 'మ్రియతే వా',
        grammar: 'Present Middle + Conjunction',
        root: '√mṛ (to die)',
        meaningEn: 'nor does it die',
        meaningTe: 'మరణించదు కూడా',
      },
      {
        sanskrit: 'अजः',
        iast: 'ajaḥ',
        telugu: 'అజః',
        grammar: 'Nominative Singular',
        root: 'a + √jan',
        meaningEn: 'unborn',
        meaningTe: 'జన్మ రహితమైనది',
      },
      {
        sanskrit: 'नित्यः शाश्वतः',
        iast: 'nityaḥ śāśvataḥ',
        telugu: 'నిత్యః శాశ్వతః',
        grammar: 'Nominative Adjectives',
        root: 'nitya / śaśvat',
        meaningEn: 'eternal, ever-abiding',
        meaningTe: 'నిత్యమైనది, శాశ్వతమైనది',
      },
      {
        sanskrit: 'पुराणः',
        iast: 'purāṇaḥ',
        telugu: 'పురాణః',
        grammar: 'Nominative Adjective',
        root: 'purā (ancient yet ever fresh)',
        meaningEn: 'primordial / timelessly ancient',
        meaningTe: 'సనాతనమైనది',
      },
      {
        sanskrit: 'शरीरे हन्यमाने',
        iast: 'śarīre hanyamāne',
        telugu: 'శరీరే హన్యమానే',
        grammar: 'Locative Absolute',
        root: 'śarīra + √han',
        meaningEn: 'even when the physical body is destroyed',
        meaningTe: 'శరీరం నశించినప్పటికీ',
      },
    ],
    translations: {
      literal:
        'It is never born nor does it ever die; nor having come into being will it ever cease to be. Unborn, eternal, permanent, and primeval, it is not slain when the body is slain.',
      philosophical:
        'True consciousness neither enters existence at birth nor vanishes at bodily dissolution. Timeless and changeless, it outlives every physical form it inhabits.',
      modern:
        'Our deepest awareness is not reducible to temporary roles, titles, or physical decay—recognizing what is enduring within brings courage in the face of change.',
      telugu:
        'ఈ ఆత్మ ఎన్నడూ జన్మించదు, మరణించదు. ఒకప్పుడు ఉండి తరువాత లేకుండా పోయేది కాదు. ఇది జన్మరహితమైనది, నిత్యమైనది, శాశ్వతమైనది మరియు సనాతనమైనది. శరీరం నశించినా ఆత్మ నశించదు.',
    },
    explanationEn:
      'Drawing directly from the Katha Upanishad, this verse anchors the Gita’s ontology: the essential Self (Atman) is beyond the six transformations of matter (birth, existence, growth, change, decay, and death). Understanding what does not perish removes paralyzing fear.',
    explanationTe:
      'కఠోపనిషత్తులోని భావాన్ని ప్రతిబింబించే ఈ శ్లోకం ఆత్మ యొక్క అమరత్వాన్ని వివరిస్తుంది. శరీరం పుట్టి పెరిగి నశించే స్వభావం కలది, కానీ ఆ శరీరాన్ని చైతన్యవంతం చేసే ఆత్మకు జనన మరణాలు లేవు. ఈ జ్ఞానం మనిషిలోని మృత్యుభయాన్ని తొలగిస్తుంది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Denies all six modifications of phenomenal existence (birth, persistence, growth, transformation, decline, destruction) in the pure Atman.',
        summaryTe:
          'శరీరానికి ఉండే ఆరు వికారాలు (జన్మ, స్థితి, వృద్ధి, పరిణామం, క్షయం, నాశం) ఆత్మకు లేవని శంకరాచార్యుల వివరణ.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Sri Ramanujacharya',
        summaryEn:
          'Each individual soul (Jivatman) is eternally real and conscious, distinct from the perishable body yet sustained by the Supreme Self.',
        summaryTe:
          'ప్రతి జీవాత్మ నిత్యమైనదని, శరీరం మారినా జీవాత్మ స్వరూపం శాశ్వతంగా ఉంటుందని విశిష్టాద్వైత మతం.',
      },
      {
        tradition: 'Dvaita Vedanta',
        scholar: 'Sri Madhvacharya',
        summaryEn:
          'Affirms the eternal ontological reality of the soul as a dependent reflection of the Supreme Lord, immune from physical destruction.',
        summaryTe:
          'జీవుడు నిత్యుడని మరియు పరమాత్మకు ప్రతిబింబం వంటివాడని మధ్వాచార్యుల సిద్ధాంతం.',
      },
    ],
    topics: ['jnana', 'moksha'],
    modernReflection:
      'Separate who you essentially are from temporary circumstances—failures, accolades, or passing anxieties.',
  },
  {
    id: 'bg-4-7',
    accessionCode: 'MBG-04-007',
    scriptureId: 'bhagavad-gita',
    chapterId: 'bg-4',
    chapterTitle: 'Jnana Karma Sanyasa Yoga — Wisdom in Action',
    chapterTitleTelugu: 'జ్ఞాన కర్మ సన్యాస యోగం',
    verseNumber: '4.7',
    sanskritDevanagari:
      'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥',
    iast: 'yadā yadā hi dharmasya glānir bhavati bhārata |\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham ||',
    teluguScript:
      'యదా యదా హి ధర్మస్య గ్లానిర్భవతి భారతా |\nఅభ్యుత్థానమధర్మస్య తదాత్మానం సృజామ్యహమ్ ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Balanced alternating pairs: yadā yadā ... tadā.',
    pronunciationNotes:
      'Roll the r smoothly in ग्लानिर्भवति (glānir bhavati) and articulate the conjunct सृजामि (sṛjāmi — sri-jāmi).',
    wordByWord: [
      {
        sanskrit: 'यदा यदा',
        iast: 'yadā yadā',
        telugu: 'యదా యదా',
        grammar: 'Reduplicated Relative Adverb',
        root: 'yadā',
        meaningEn: 'whenever / at whatever time',
        meaningTe: 'ఎప్పుడెప్పుడు',
      },
      {
        sanskrit: 'धर्मस्य ग्लानिः',
        iast: 'dharmasya glāniḥ',
        telugu: 'ధర్మస్య గ్లానిః',
        grammar: 'Genitive + Nominative',
        root: 'dharma + √glai (to decline)',
        meaningEn: 'decline or weakening of Dharma',
        meaningTe: 'ధర్మానికి హాని / క్షీణత',
      },
      {
        sanskrit: 'अभ्युत्थानम्',
        iast: 'abhyutthānam',
        telugu: 'అభ్యుత్థానమ్',
        grammar: 'Nominative Neuter',
        root: 'abhi + ud + √sthā',
        meaningEn: 'upsurge / predominance',
        meaningTe: 'అధికమగుట / పెరుగుట',
      },
      {
        sanskrit: 'सृजामि अहम्',
        iast: 'sṛjāmi aham',
        telugu: 'సృజామ్యహమ్',
        grammar: 'Present 1st Sg. + Pronoun',
        root: '√sṛj (to manifest / project)',
        meaningEn: 'I manifest Myself',
        meaningTe: 'నేను నన్ను ప్రకటించుకుంటాను (అవతరిస్తాను)',
      },
    ],
    translations: {
      literal:
        'Whenever there is a decline of Dharma, O Bharata, and an upsurge of Adharma, then I manifest Myself.',
      philosophical:
        'Whenever moral order and harmony decay and unrighteousness rises to dominate, the Supreme Reality embodies itself in history to restore balance.',
      modern:
        'Moral collapse is never permanent; whenever society loses its ethical compass, renewing forces of truth and courage rise to restore justice.',
      telugu:
        'ఓ భరతవంశీయుడా! ఎప్పుడెప్పుడు ధర్మానికి క్షీణత కలిగి, అధర్మం ప్రబలుతుందో అప్పుడప్పుడు నేను (ధర్మరక్షణకై) అవతరిస్తాను.',
    },
    explanationEn:
      'This verse frames history not as blind chaos, but as a moral cosmos capable of self-renewal. Dharma (righteousness, harmony, mutual care) has an inherent resilience that awakens whenever selfishness threatens collective life.',
    explanationTe:
      'సమాజంలో అన్యాయం, అధర్మం పెరిగిపోయినప్పుడు నిరాశ చెందాల్సిన అవసరం లేదని, ధర్మపునరుద్ధరణకు దైవశక్తి తప్పక తోడవుతుందని ఈ శ్లోకం భరోసా ఇస్తుంది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Though the Supreme is birthless, through Maya it appears to take embodied form to safeguard Vedic Dharma and guide seekers.',
        summaryTe:
          'జన్మరహితుడైన పరమాత్మ ధర్మరక్షణ కోసం తన మాయాశక్తి ద్వారా సగుణ రూపంలో అవతరిస్తాడని శంకర భాష్యం.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Sri Ramanujacharya',
        summaryEn:
          'Out of boundless compassion (Kripa), the Lord descends repeatedly to make Himself accessible to devotees of every era.',
        summaryTe:
          'భక్తుల పట్ల ఉన్న అపారమైన కరుణతో భగవంతుడు ప్రతి యుగంలోనూ ప్రత్యక్షమవుతాడని రామానుజుల వ్యాఖ్యానం.',
      },
      {
        tradition: 'Modern Civic Philosophy',
        scholar: 'Dr. S. Radhakrishnan',
        summaryEn:
          'Whenever human institutions grow corrupt, the divine spark within awakened individuals rises as moral conscience to rebuild Dharma.',
        summaryTe:
          'మానవ సమాజం నైతికంగా దిగజారినప్పుడు, సత్పురుషులలో మేల్కొనే ధర్మచేతన ద్వారా నూతన యుగం ఆరంభమవుతుందని రాధాకృష్ణన్ వివరణ.',
      },
    ],
    topics: ['dharma', 'bhakti'],
    modernReflection:
      'Where in your community or daily work can you stand up gently yet firmly for fairness and truth?',
  },
  {
    id: 'bg-6-5',
    accessionCode: 'MBG-06-005',
    scriptureId: 'bhagavad-gita',
    chapterId: 'bg-6',
    chapterTitle: 'Dhyana Yoga — Mastery of the Mind',
    chapterTitleTelugu: 'ధ్యాన యోగం',
    verseNumber: '6.5',
    sanskritDevanagari:
      'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥',
    iast: 'uddhared ātmanātmānaṁ nātmānam avasādayet |\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ ||',
    teluguScript:
      'ఉద్ధరేదాత్మనాత్మానం నాత్మానమవసాదయేత్ |\nఆత్మైవ హ్యాత్మనో బంధురాత్మైవ రిపురాత్మనః ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Symmetrical contrast in the second half: bandhur vs. ripuḥ.',
    pronunciationNotes:
      'Note the repeated word ātman (self/mind) in different grammatical cases: ātmanā (by the mind) and ātmānam (the self).',
    wordByWord: [
      {
        sanskrit: 'उद्धरेत्',
        iast: 'uddharet',
        telugu: 'ఉద్ధరేత్',
        grammar: 'Optative 3rd Sg.',
        root: 'ud + √dhṛ (to lift up)',
        meaningEn: 'one should uplift / elevate',
        meaningTe: 'ఉద్ధరించుకొనవలెను',
      },
      {
        sanskrit: 'आत्मना आत्मानम्',
        iast: 'ātmanā ātmānam',
        telugu: 'ఆత్మనా ఆత్మానమ్',
        grammar: 'Instrumental + Accusative',
        root: 'ātman',
        meaningEn: 'the self by one’s own higher mind',
        meaningTe: 'తన మనస్సు చేత తనను తాను',
      },
      {
        sanskrit: 'न अवसादयेत्',
        iast: 'na avasādayet',
        telugu: 'న అవసాదయేత్',
        grammar: 'Negative + Causative Optative',
        root: 'ava + √sad (to sink / degrade)',
        meaningEn: 'should not depress or degrade',
        meaningTe: 'అధోగతి పాలు చేసుకోకూడదు',
      },
      {
        sanskrit: 'बन्धुः',
        iast: 'bandhuḥ',
        telugu: 'బంధుః',
        grammar: 'Nominative Singular',
        root: '√bandh',
        meaningEn: 'friend, ally',
        meaningTe: 'మిత్రుడు',
      },
      {
        sanskrit: 'रिपुः',
        iast: 'ripuḥ',
        telugu: 'రిపుః',
        grammar: 'Nominative Singular',
        root: 'ripu',
        meaningEn: 'enemy, adversary',
        meaningTe: 'శత్రువు',
      },
    ],
    translations: {
      literal:
        'Let one uplift oneself by one’s own self, and never let oneself sink into dejection; for the self alone is the friend of the self, and the self alone is the enemy of the self.',
      philosophical:
        'Empower your own consciousness to elevate your life, and refuse to surrender to self-sabotage. A disciplined mind is your truest ally; an undisciplined mind is your only real foe.',
      modern:
        'Take responsibility for your inner dialogue and growth. Your habits of thought can either become your greatest support system or your biggest obstacle.',
      telugu:
        'మనిషి తనను తాను ఉద్ధరించుకోవాలి కానీ, ఎన్నడూ తనను తాను తక్కువ చేసుకుని కృంగిపోకూడదు. ఎందుకంటే తన మనస్సే తనకు నిజమైన మిత్రుడు, మరియు తన మనస్సే తనకు శత్రువు కూడా.',
    },
    explanationEn:
      'A foundational verse on personal responsibility and mental health. The Sanskrit word Atman here playfully spans both the lower conditioned mind and the higher discerning self: when trained with awareness, the mind lifts us out of despair; left unchecked, it generates its own suffering.',
    explanationTe:
      'ఆత్మవిశ్వాసానికి, మానసిక ఆరోగ్యానికి ఈ శ్లోకం గొప్ప దిక్సూచి. మన విజయానికి లేదా పతనానికి బయటి వారి కంటే మన ఆలోచనా విధానమే ప్రధాన కారణం. మనస్సును సంస్కరించుకుంటే అదే గొప్ప స్నేహితుడిలా సహాయపడుతుంది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Uplift the empirical self immersed in worldly confusion by cultivating discriminative wisdom, avoiding carelessness and self-neglect.',
        summaryTe:
          'వివేక జ్ఞానం ద్వారా లౌకిక మోహంలో మునిగిన మనస్సును ఉద్ధరించుకోవాలని శంకర భాష్యం.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Sri Ramanujacharya',
        summaryEn:
          'Turn the mind away from sensory distraction toward higher contemplation; a mind turned toward truth becomes a devoted companion.',
        summaryTe:
          'విషయ వాసనల నుండి మళ్ళించి సన్మార్గంలో పెట్టిన మనస్సు జీవునికి పరమ బంధువని రామానుజ వ్యాఖ్య.',
      },
      {
        tradition: 'Psychological Vedanta',
        scholar: 'Swami Chinmayananda',
        summaryEn:
          'Nobody can defeat you from outside until your own mind agrees to surrender. Self-mastery begins with befriending your own inner discipline.',
        summaryTe:
          'మనస్సు సహకరించనంత వరకు బయటి పరిస్థితులు మనల్ని ఓడించలేవు; స్వీయ నియంత్రణే ఆత్మోద్ధరణకు మొదటి మెట్టు.',
      },
    ],
    topics: ['yoga', 'jnana', 'dharma'],
    modernReflection:
      'Notice one self-critical thought today and reframe it as you would counsel a trusted friend.',
  },
  {
    id: 'mb-yaksha',
    accessionCode: 'MBH-03-313',
    scriptureId: 'mahabharata',
    chapterId: 'mb-vana',
    chapterTitle: 'Yaksha Prashna — Dialogue on Living Wisdom',
    chapterTitleTelugu: 'యక్ష ప్రశ్నలు (వనపర్వం)',
    verseNumber: '3.313.116',
    sanskritDevanagari:
      'अहन्यहनि भूतानि गच्छन्तीह यमालयम् ।\nशेषाः स्थावरमिच्छन्ति किमाश्चर्यमतः परम् ॥',
    iast: 'ahany ahani bhūtāni gacchantīha yamālayam |\nśeṣāḥ sthāvaram icchanti kim āścaryam ataḥ param ||',
    teluguScript:
      'అహన్యహని భూతాని గచ్ఛంతీహ యమాలయమ్ |\nశేషాః స్థావరమిచ్ఛంతి కిమాశ్చర్యమతః పరమ్ ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Rhythmic repetition in ahany ahani ("day after day").',
    pronunciationNotes:
      'Articulate अहनि-अहनि blended smoothly as ahany-ahani; pronounce आश्चर्यम् as āś-caryam.',
    wordByWord: [
      {
        sanskrit: 'अहन्यहनि',
        iast: 'ahany ahani',
        telugu: 'అహన్యహని',
        grammar: 'Reduplicated Locative',
        root: 'ahan (day)',
        meaningEn: 'day after day',
        meaningTe: 'ప్రతిరోజూ',
      },
      {
        sanskrit: 'भूतानि',
        iast: 'bhūtāni',
        telugu: 'భూతాని',
        grammar: 'Nominative Plural Neuter',
        root: '√bhū',
        meaningEn: 'living beings',
        meaningTe: 'ప్రాణులు / మనుషులు',
      },
      {
        sanskrit: 'गच्छन्ति इह',
        iast: 'gacchanti iha',
        telugu: 'గచ్ఛంతీహ',
        grammar: 'Present 3rd Pl. + Adverb',
        root: '√gam',
        meaningEn: 'depart from here',
        meaningTe: 'ఇక్కడి నుండి వెళ్ళిపోతున్నారు',
      },
      {
        sanskrit: 'शेषाः',
        iast: 'śeṣāḥ',
        telugu: 'శేషాః',
        grammar: 'Nominative Plural',
        root: 'śeṣa (remaining)',
        meaningEn: 'those who remain behind',
        meaningTe: 'మిగిలి ఉన్నవారు',
      },
      {
        sanskrit: 'स्थावरम् इच्छन्ति',
        iast: 'sthāvaram icchanti',
        telugu: 'స్థావరమిచ్ఛంతి',
        grammar: 'Accusative + Present 3rd Pl.',
        root: '√sthā + √iṣ',
        meaningEn: 'wish/assume permanence here',
        meaningTe: 'తాము శాశ్వతంగా ఉంటామని ఆశిస్తారు',
      },
      {
        sanskrit: 'किम् आश्चर्यम्',
        iast: 'kim āścaryam',
        telugu: 'కిమాశ్చర్యమ్',
        grammar: 'Interrogative + Nominative',
        root: 'āścarya',
        meaningEn: 'what wonder could be greater',
        meaningTe: 'దీనికంటే ఆశ్చర్యం ఏముంటుంది',
      },
    ],
    translations: {
      literal:
        'Day after day countless beings depart to the abode of Yama; yet those who remain behind desire permanence here. What greater wonder can there be than this?',
      philosophical:
        'Every single day we witness the transience of physical existence, yet we continue to live as though our ego and possessions will last forever—that blindness is humanity’s greatest paradox.',
      modern:
        'We know time is finite, yet we postpone kindness, truth, and meaningful living as if we had infinite tomorrows. Remembering impermanence clarifies what truly matters.',
      telugu:
        'ప్రతిరోజూ ఎందరో ప్రాణులు మృత్యువు పాలై వెళ్ళిపోతుండటాన్ని కళ్ళారా చూస్తూ కూడా, మిగిలి ఉన్నవారు తాము మాత్రం శాశ్వతంగా ఇక్కడే ఉంటామన్నట్లు ప్రవర్తిస్తారు. లోకంలో దీనికంటే గొప్ప వింత ఏముంటుంది?',
    },
    explanationEn:
      'Asked by the Yaksha "What is the greatest wonder in the world?", Yudhishthira does not point to a miracle in the sky—he points to human psychology. Recognizing life’s brevity is not meant to breed gloom; it awakens urgency to practice Dharma, forgive swiftly, and live purposefully.',
    explanationTe:
      'లోకంలో అత్యంత ఆశ్చర్యకరమైన విషయం ఏమిటని యక్షుడు అడిగినప్పుడు, ధర్మరాజు ఇచ్చిన ఈ సమాధానం మనిషి స్వభావానికి అద్దం పడుతుంది. జీవితం క్షణభంగురమని తెలిసినా, అశాశ్వతమైన వాటి కోసం కాలాన్ని వృథా చేయకుండా సత్కర్మలు చేయాలనేదే దీని అంతరార్థం.',
    commentaries: [
      {
        tradition: 'Mahabharata Ethical Tradition',
        scholar: 'Nilakantha Chaturdhara',
        summaryEn:
          'Yudhishthira identifies Moha (delusion about permanence) as the root obstacle preventing people from turning toward charity and self-knowledge.',
        summaryTe:
          'శాశ్వతత్వం పట్ల ఉన్న భ్రమే మనిషిని ధర్మాచరణ నుండి దూరం చేస్తుందని నీలకంఠుల వ్యాఖ్య.',
      },
      {
        tradition: 'Advaita Reflection',
        scholar: 'Classical Vedanta Commentary',
        summaryEn:
          'Seeing mortality daily should trigger Viveka (discrimination between the transient and the eternal), turning inquiry toward the deathless Atman.',
        summaryTe:
          'నిత్యానిత్య వస్తు వివేకాన్ని కలిగించే మహత్తరమైన సూక్తిగా వేదాంతం దీనిని గౌరవిస్తుంది.',
      },
      {
        tradition: 'Modern Mindfulness',
        scholar: 'Contemporary Humanist Reading',
        summaryEn:
          'Awareness of finitude strips away petty grudges and status anxiety, calling us back to presence and compassion today.',
        summaryTe:
          'సమయం విలువైనదని గుర్తించినప్పుడే చిన్నచిన్న ద్వేషాలను విడిచి ప్రేమతో, సార్థకంగా జీవించగలము.',
      },
    ],
    topics: ['dharma', 'jnana', 'moksha'],
    modernReflection:
      'What important conversation, apology, or creative act have you been postponing for "someday"?',
  },

  // Ramayana
  {
    id: 'ram-1-1-1',
    accessionCode: 'RAM-01-001',
    scriptureId: 'ramayana',
    chapterId: 'ram-bala',
    chapterTitle: 'Sarga 01 — Portrait of the Ideal Dharmic Being',
    chapterTitleTelugu: 'బాలకాండ · ప్రథమ సర్గ',
    verseNumber: '1.1.1',
    sanskritDevanagari:
      'तपःस्वाध्यायनिरतं तपस्वी वाग्विदां वरम् ।\nनारदं परिपप्रच्छ वाल्मीकिर्मुनिपुङ्गवम् ॥',
    iast: 'tapaḥ-svādhyāya-nirataṁ tapasvī vāgvidāṁ varam |\nnāradaṁ paripapraccha vālmīkir muni-puṅgavam ||',
    teluguScript:
      'తపఃస్వాధ్యాయనిరతం తపస్వీ వాగ్విదాం వరమ్ |\nనారదం పరిపప్రచ్ఛ వాల్మీకిర్మునిపుంగవమ్ ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'The opening verse of the Adi Kavya, balanced across two luminous lines.',
    pronunciationNotes:
      'Keep the visarga aspirate gentle before svādhyāya (tapaḥ-svādhyāya) and pronounce vāgvidāṁ cleanly.',
    wordByWord: [
      {
        sanskrit: 'तपःस्वाध्यायनिरतम्',
        iast: 'tapaḥ-svādhyāya-niratam',
        telugu: 'తపఃస్వాధ్యాయనిరతమ్',
        grammar: 'Accusative Singular Compound',
        root: 'tapas + svādhyāya + ni-√ram',
        meaningEn: 'ever absorbed in disciplined austerity and self-study',
        meaningTe: 'తపస్సు, వేదాధ్యయనములలో నిమగ్నమైనవానిని',
      },
      {
        sanskrit: 'वाग्विदां वरम्',
        iast: 'vāgvidāṁ varam',
        telugu: 'వాగ్విదాం వరమ్',
        grammar: 'Genitive Plural + Accusative',
        root: 'vāc (speech) + √vid (knower)',
        meaningEn: 'foremost among masters of eloquence',
        meaningTe: 'వాగ్విదులలో (మాట నేర్పరులలో) శ్రేష్ఠుడైన',
      },
      {
        sanskrit: 'परिपप्रच्छ',
        iast: 'paripapraccha',
        telugu: 'పరిపప్రచ్ఛ',
        grammar: 'Perfect 3rd Singular',
        root: 'pari + √pracch (to inquire deeply)',
        meaningEn: 'earnestly inquired',
        meaningTe: 'మిక్కిలి ఆసక్తితో ప్రశ్నించెను',
      },
      {
        sanskrit: 'मुनिपुङ्गवम्',
        iast: 'muni-puṅgavam',
        telugu: 'మునిపుంగవమ్',
        grammar: 'Accusative Compound',
        root: 'muni + puṅgava (preeminent)',
        meaningEn: 'preeminent among sages',
        meaningTe: 'మునులలో శ్రేష్ఠుడైన',
      },
    ],
    translations: {
      literal:
        'The ascetic Valmiki earnestly inquired of Narada—the preeminent sage, foremost among masters of speech, ever absorbed in austerity and sacred study.',
      philosophical:
        'At the dawn of epic poetry, one awakened seeker approaches another in humble inquiry—asking not about abstract perfection, but whether noble character can truly live on Earth.',
      modern:
        'Every great learning journey begins with a sincere question asked in humility. Valmiki asks Narada for a living role model of integrity, compassion, and strength.',
      telugu:
        'తపస్సులోనూ, వేద శాస్త్ర అధ్యయనంలోనూ నిరంతరం నిమగ్నమై ఉండేవారూ, వాక్చాతుర్యంలో శ్రేష్ఠులూ, మునిపుంగవులూ అయిన నారద మహర్షిని తపస్వియైన వాల్మీకి మహర్షి ఎంతో ఆసక్తితో ప్రశ్నించెను.',
    },
    explanationEn:
      'The Ramayana opens not with a battle or dogma, but with a conversation between two sages. Notice that Valmiki asks Narada about 16 human virtues (honesty, gratitude, calm under anger, care for all beings)—grounding the entire epic in attainable human nobility.',
    explanationTe:
      'రామాయణం ఒక యుద్ధంతోనో ఆదేశంతోనో కాకుండా జ్ఞాన జిజ్ఞాసతో ప్రారంభమవుతుంది. ధైర్యం, సత్యసంధత, కృతజ్ఞత, క్రోధ జయం వంటి సద్గుణాలు ఒకే మనిషిలో ఎలా సాధ్యమో తెలుసుకోవాలనే వాల్మీకి ప్రశ్న నుండే ఈ మహాకావ్యం ఉద్భవించింది.',
    commentaries: [
      {
        tradition: 'Sri Vaishnava Tradition',
        scholar: 'Govindaraja (Bhushana)',
        summaryEn:
          'Points out that tapas (inner discipline) and svadhyaya (scriptural contemplation) together ripen a seeker to recognize divine virtues in Rama.',
        summaryTe:
          'తపస్సు, స్వాధ్యాయం రెండూ ఉన్నప్పుడే సద్గుణ సంపన్నుడైన ఆదర్శ పురుషుని తత్వం అర్థమవుతుందని గోవిందరాజీయ వ్యాఖ్య.',
      },
      {
        tradition: 'Literary Aesthetics',
        scholar: 'Anandavardhana / Dhvanyaloka',
        summaryEn:
          'Establishes the atmosphere of serene inquiry (Shanta-rasa foundation) out of which the compassionate poetry of the Ramayana unfolds.',
        summaryTe:
          'కరుణ, శాంత రస ప్రధానమైన ఆదికావ్యానికి తగిన ప్రశాంత జ్ఞాన వాతావరణాన్ని ఈ ప్రథమ శ్లోకం నిర్మిస్తుంది.',
      },
      {
        tradition: 'Contemporary Character Study',
        scholar: 'Modern Educational Reading',
        summaryEn:
          'A reminder that lifelong learning requires both disciplined practice (tapas) and reflective reading (svadhyaya).',
        summaryTe:
          'నిరంతర అధ్యయనం, క్రమశిక్షణతో కూడిన సాధన ప్రతి విద్యార్థికీ అవసరమని ఈ శ్లోకం సూచిస్తుంది.',
      },
    ],
    topics: ['dharma', 'jnana'],
    modernReflection:
      'Who in your life models integrity without arrogance, and what question would you ask them today?',
  },
  {
    id: 'ram-2-109-10',
    accessionCode: 'RAM-02-109',
    scriptureId: 'ramayana',
    chapterId: 'ram-ayodhya',
    chapterTitle: 'Sarga 109 — Truth as the Pillar of Dharma',
    chapterTitleTelugu: 'అయోధ్యకాండ · సత్యనిరతి',
    verseNumber: '2.109.10',
    sanskritDevanagari:
      'सत्यमेवेश्वरो लोके सत्ये धर्मः सदाश्रितः ।\nसत्यमूलानि सर्वाणि सत्यान्नास्ति परं पदम् ॥',
    iast: 'satyam eveśvaro loke satye dharmaḥ sadāśritaḥ |\nsatya-mūlāni sarvāṇi satyān nāsti paraṁ padam ||',
    teluguScript:
      'సత్యమేవేశ్వరో లోకే సత్యే ధర్మః సదాశ్రితః |\nసత్యమూలాని సర్వాణి సత్యాన్నాస్తి పరం పదమ్ ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Four emphatic declarations centered on the word satya.',
    pronunciationNotes:
      'Blend सत्यम् एव ईश्वरः cleanly as "satyam eveśvaro"; maintain crisp dental t in satya.',
    wordByWord: [
      {
        sanskrit: 'सत्यम् एव',
        iast: 'satyam eva',
        telugu: 'సత్యమేవ',
        grammar: 'Nominative + Emphatic',
        root: 'sat (that which truly is)',
        meaningEn: 'Truth alone',
        meaningTe: 'సత్యమే',
      },
      {
        sanskrit: 'ईश्वरः लोके',
        iast: 'īśvaraḥ loke',
        telugu: 'ఈశ్వరః లోకే',
        grammar: 'Nominative + Locative',
        root: '√īś (to govern)',
        meaningEn: 'is the supreme sovereign in the world',
        meaningTe: 'లోకంలో పరమేశ్వరుడు (శాసకుడు)',
      },
      {
        sanskrit: 'सत्ये धर्मः',
        iast: 'satye dharmaḥ',
        telugu: 'సత్యే ధర్మః',
        grammar: 'Locative + Nominative',
        root: 'satya + dharma',
        meaningEn: 'Dharma rests upon Truth',
        meaningTe: 'సత్యం యందే ధర్మం',
      },
      {
        sanskrit: 'सदा आश्रितः',
        iast: 'sadā āśritaḥ',
        telugu: 'సదాశ్రితః',
        grammar: 'Adverb + Past Participle',
        root: 'ā + √śri',
        meaningEn: 'is ever grounded / anchored',
        meaningTe: 'ఎల్లప్పుడూ ఆధారపడి ఉంటుంది',
      },
      {
        sanskrit: 'सत्यमूलानि',
        iast: 'satya-mūlāni',
        telugu: 'సత్యమూలాని',
        grammar: 'Bahuvrihi Compound',
        root: 'satya + mūla (root)',
        meaningEn: 'have Truth as their root',
        meaningTe: 'సత్యమే మూలంగా కలవి',
      },
      {
        sanskrit: 'परं पदम्',
        iast: 'paraṁ padam',
        telugu: 'పరం పదమ్',
        grammar: 'Accusative Singular',
        root: 'para + pada',
        meaningEn: 'higher state / attainment',
        meaningTe: 'ఉన్నతమైన స్థితి / పదవి',
      },
    ],
    translations: {
      literal:
        'Truth alone is the sovereign in the world; Dharma is forever anchored in Truth. All things have Truth as their root; there is no state higher than Truth.',
      philosophical:
        'Reality and moral order share a single foundation: alignment with Truth. Every enduring virtue grows from truthfulness, and no spiritual attainment stands above it.',
      modern:
        'Integrity and honesty are not optional conveniences—they are the bedrock of trust, justice, and self-respect. Nothing lasting can be built on deception.',
      telugu:
        'ఈ లోకంలో సత్యమే పరమేశ్వరుడు. ధర్మం ఎల్లప్పుడూ సత్యాన్నే ఆశ్రయించి ఉంటుంది. సమస్త శుభాలకు సత్యమే మూలం; సత్యాన్ని మించిన పరమపదం మరొకటి లేదు.',
    },
    explanationEn:
      'Spoken by Sri Rama during his philosophical exchange with Jabali in Chitrakuta, this verse elevates truthfulness (Satya) above expediency. If leaders or individuals break their word whenever convenient, social trust collapses. Dharma survives only where Truth is honored.',
    explanationTe:
      'చిత్రకూటంలో జాబాలి మహర్షికి శ్రీరాముడు చేసిన ఈ ఉపదేశం భారతీయ నైతిక చింతనకు శిఖరాయమానం. స్వార్థం కోసం లేదా సౌకర్యం కోసం ఆడిన మాట తప్పితే సమాజంలో నమ్మకం నశిస్తుంది; అందుకే సత్యమే ధర్మానికి ప్రాణమని రాముడు స్పష్టం చేస్తాడు.',
    commentaries: [
      {
        tradition: 'Valmiki Ramayana Tilaka',
        scholar: 'Rama Varma',
        summaryEn:
          'Rama equates Satya with Ishvara to show that honoring one’s pledged word is itself worship of the Cosmic Law.',
        summaryTe:
          'ఆడిన మాటను నిలబెట్టుకోవడమే భగవదారాధన అని నిరూపించడానికి రాముడు సత్యాన్ని ఈశ్వరునితో సమానంగా చెప్పాడు.',
      },
      {
        tradition: 'Gandhian Ethics',
        scholar: 'Mahatma Gandhi',
        summaryEn:
          'Directly echoes the principle "Truth is God"—meaning truth is not merely a virtue among others, but the ultimate reality guiding conscience.',
        summaryTe:
          '"సత్యమే దైవం" అనే గాంధీజీ సిద్ధాంతానికి ఈ వాల్మీకి శ్లోకం పునాది వంటిది.',
      },
      {
        tradition: 'Dharmashastra Perspective',
        scholar: 'Classical Jurisprudence',
        summaryEn:
          'Contracts, governance, and family bonds endure only when speech and intention remain undivided.',
        summaryTe:
          'మాటకు, మనస్సుకు మధ్య ఐక్యత ఉన్నప్పుడే న్యాయవ్యవస్థ, కుటుంబ బంధాలు బలంగా నిలుస్తాయి.',
      },
    ],
    topics: ['dharma', 'jnana'],
    modernReflection:
      'Keep one small promise today with full sincerity, especially when nobody else is checking.',
  },
  {
    id: 'ram-5-12-10',
    accessionCode: 'RAM-05-012',
    scriptureId: 'ramayana',
    chapterId: 'ram-sundara',
    chapterTitle: 'Sarga 12 — Perseverance & Inner Courage',
    chapterTitleTelugu: 'సుందరకాండ · కార్యసాధన',
    verseNumber: '5.12.10',
    sanskritDevanagari:
      'अनिर्वेदः श्रियो मूलमनिर्वेदः परं सुखम् ।\nअनिर्वेदो हि सततं सर्वार्थेषु प्रवर्तकः ॥',
    iast: 'anirvedaḥ śriyo mūlam anirvedaḥ paraṁ sukham |\nanirvedo hi satataṁ sarvārtheṣu pravartakaḥ ||',
    teluguScript:
      'అనిర్వేదః శ్రియో మూలమనిర్వేదః పరం సుఖమ్ |\nఅనిర్వేదో హి సతతం సర్వార్థేషు ప్రవర్తకః ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Triadic repetition of anirvedaḥ creates steady marching momentum.',
    pronunciationNotes:
      'Break anirvedaḥ gently: a-nir-ve-daḥ (absence of despair).',
    wordByWord: [
      {
        sanskrit: 'अनिर्वेदः',
        iast: 'anirvedaḥ',
        telugu: 'అనిర్వేదః',
        grammar: 'Nominative Singular',
        root: 'a + nir + √vid (non-despair / cheerfulness)',
        meaningEn: 'unbroken cheerfulness, absence of discouragement',
        meaningTe: 'నిరాశ చెందకపోవడము / పట్టుదల',
      },
      {
        sanskrit: 'श्रियः मूलम्',
        iast: 'śriyaḥ mūlam',
        telugu: 'శ్రియః మూలమ్',
        grammar: 'Genitive + Nominative',
        root: 'śrī + mūla',
        meaningEn: 'the root of all prosperity and grace',
        meaningTe: 'సకల శ్రేయస్సులకు మూలము',
      },
      {
        sanskrit: 'परं सुखम्',
        iast: 'paraṁ sukham',
        telugu: 'పరం సుఖమ్',
        grammar: 'Nominative Neuter',
        root: 'para + sukha',
        meaningEn: 'supreme joy / resilience',
        meaningTe: 'గొప్ప ఆనందము',
      },
      {
        sanskrit: 'प्रवर्तकः',
        iast: 'pravartakaḥ',
        telugu: 'ప్రవర్తకః',
        grammar: 'Agent Noun Nominative',
        root: 'pra + √vṛt',
        meaningEn: 'the driving force that initiates success',
        meaningTe: 'కార్యాలను విజయవంతంగా నడిపించేది',
      },
    ],
    translations: {
      literal:
        'Freedom from despair is the root of prosperity; freedom from despair is supreme happiness. Indeed, indomitable hope constantly propels all worthy endeavors.',
      philosophical:
        'Resilient spirit—refusing to succumb to dejection—is both the seed of flourishing and an inner joy in itself, energizing every noble pursuit.',
      modern:
        'Never giving in to discouragement is the real secret behind lasting success and peace of mind. Optimistic persistence keeps you moving when obstacles multiply.',
      telugu:
        'నిరాశ చెందక పోవడమే (ఉత్సాహంతో కూడిన పట్టుదల) సకల సంపదలకు మూలం; అదే పరమ సుఖం. నిరుత్సాహం లేని ఉత్సాహమే అన్ని సత్కార్యాలను ముందుకు నడిపిస్తుంది.',
    },
    explanationEn:
      'After searching tirelessly through Lanka without finding Sita, Hanuman pauses to encourage himself rather than surrender to fatigue. Within minutes of renewing his resolve, he discovers the Ashoka Grove. Sundara Kanda teaches that inner courage precedes outward breakthrough.',
    explanationTe:
      'లంకంతా వెతికినా సీతాదేవి జాడ కనిపించక క్షణకాలం నిరాశ కలిగినప్పుడు, హనుమంతుడు తనకు తాను చెప్పుకున్న ధైర్యవచనం ఇది. నిరాశను జయించి మళ్ళీ ప్రయత్నించిన వెంటనే అశోకవనం కనిపిస్తుంది. కష్టకాలంలో ఆత్మస్థైర్యాన్ని ఇచ్చే మహా మంత్రం ఇది.',
    commentaries: [
      {
        tradition: 'Traditional Ramayana Exposition',
        scholar: 'Maheshvara Tirtha',
        summaryEn:
          'Anirveda is active spiritual fortitude—recognizing that setbacks test preparation without invalidating a righteous mission.',
        summaryTe:
          'ధర్మబద్ధమైన లక్ష్య సాధనలో ఎదురయ్యే ఆటంకాలకు భయపడని ధీరత్వమే అనిర్వేదమని టీకాకారుల వివరణ.',
      },
      {
        tradition: 'Bhakti & Karma Synthesis',
        scholar: 'Sri Vaishnava Acharyas',
        summaryEn:
          'Because Hanuman acts as Rama’s messenger, his optimism stems from faith paired with relentless personal effort.',
        summaryTe:
          'భగవంతుని పై విశ్వాసం, స్వయం కృషి కలిసినప్పుడు నిరాశ దరిచేరదని భక్తి సంప్రదాయం చెబుతుంది.',
      },
      {
        tradition: 'Modern Resilience Science',
        scholar: 'Contemporary Educational Reading',
        summaryEn:
          'A growth mindset in classical Sanskrit: emotional buoyancy (anirveda) is both the fuel for achievement and a source of daily well-being.',
        summaryTe:
          'వైఫల్యానికి కుంగిపోకుండా తిరిగి ప్రయత్నించే మానసిక స్థితియే ఆధునిక విజయానికి కీలకం.',
      },
    ],
    topics: ['karma', 'bhakti', 'dharma'],
    modernReflection:
      'When a difficult goal stalls this week, recall Hanuman’s principle: pause, breathe, refuse despair, and inspect one fresh path.',
  },
  {
    id: 'ram-6-18-33',
    accessionCode: 'RAM-06-018',
    scriptureId: 'ramayana',
    chapterId: 'ram-yuddha',
    chapterTitle: 'Sarga 18 — The Vow of Fearless Refuge',
    chapterTitleTelugu: 'యుద్ధకాండ · శరణాగతి ధర్మం',
    verseNumber: '6.18.33',
    sanskritDevanagari:
      'सकृदेव प्रपन्नाय तवास्मीति च याचते ।\nअभयं सर्वभूतेभ्यो ददाम्येतद् व्रतं मम ॥',
    iast: 'sakṛd eva prapannāya tavāsmīti ca yācate |\nabhayaṁ sarva-bhūtebhyo dadāmy etad vrataṁ mama ||',
    teluguScript:
      'సకృదేవ ప్రపన్నాయ తవాస్మీతి చ యాచతే |\nఅభయం సర్వభూతేభ్యో దదామ్యేతద్ వ్రతం మమ ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Clear, resolute declaration ending with "etad vrataṁ mama".',
    pronunciationNotes:
      'Pronounce सकृद् (sakṛd) as sa-krid; pause naturally after yācate.',
    wordByWord: [
      {
        sanskrit: 'सकृत् एव',
        iast: 'sakṛt eva',
        telugu: 'సకృదేవ',
        grammar: 'Adverb + Emphatic',
        root: 'sakṛt',
        meaningEn: 'even once / a single time',
        meaningTe: 'ఒక్కసారి మాత్రమే',
      },
      {
        sanskrit: 'प्रपन्नाय',
        iast: 'prapannāya',
        telugu: 'ప్రపన్నాయ',
        grammar: 'Dative Singular',
        root: 'pra + √pad (to take refuge)',
        meaningEn: 'unto the one who seeks refuge',
        meaningTe: 'శరణు కోరి వచ్చినవానికి',
      },
      {
        sanskrit: 'तव अस्मि इति',
        iast: 'tava asmi iti',
        telugu: 'తవాస్మీతి',
        grammar: 'Genitive + Present 1st Sg.',
        root: 'tvad + √as',
        meaningEn: 'saying "I am yours"',
        meaningTe: '"నేను నీవాడను" అని వేడుకొనువానికి',
      },
      {
        sanskrit: 'अभयम्',
        iast: 'abhayam',
        telugu: 'అభయమ్',
        grammar: 'Accusative Singular',
        root: 'a + bhaya (fearlessness)',
        meaningEn: 'fearlessness / complete protection',
        meaningTe: 'భయం లేని స్థితిని (అభయాన్ని)',
      },
      {
        sanskrit: 'सर्वभूतेभ्यः',
        iast: 'sarva-bhūtebhyaḥ',
        telugu: 'సర్వభూతేభ్యః',
        grammar: 'Ablative Plural',
        root: 'sarva + bhūta',
        meaningEn: 'from all beings / dangers',
        meaningTe: 'సమస్త ప్రాణుల నుండి',
      },
      {
        sanskrit: 'व्रतं मम',
        iast: 'vrataṁ mama',
        telugu: 'వ్రతం మమ',
        grammar: 'Nominative + Genitive',
        root: 'vrata (sacred vow)',
        meaningEn: 'this is my solemn vow',
        meaningTe: 'ఇది నా శాశ్వత వ్రతము',
      },
    ],
    translations: {
      literal:
        'To whoever even once seeks refuge with me and says "I am yours," I grant fearlessness from all beings—this is my solemn vow.',
      philosophical:
        'Grace and compassion require no elaborate merit—sincere openness of heart is met immediately with unconditional protection and fearlessness.',
      modern:
        'True strength is measured by magnanimity. When someone comes seeking peace or redemption in good faith, welcoming them with protection builds lasting harmony.',
      telugu:
        '"నేను నీవాడను, నన్ను రక్షించు" అని ఒక్కసారి శరణు కోరి వచ్చినవారికి సమస్త ప్రాణుల నుండి అభయాన్ని ప్రసాదించడం నా శాశ్వత వ్రతం.',
    },
    explanationEn:
      'Known across the Indian tradition as the "Abhaya Pradana" (Gift of Fearlessness) verse, Sri Rama speaks these words when Vibhishana—Ravana’s own brother—crosses the sea to seek peace. Despite advisers urging suspicion, Rama chooses compassion and principled hospitality.',
    explanationTe:
      'రావణుని సోదరుడైన విభీషణుడు శరణు కోరి వచ్చినప్పుడు, అనుచరులంతా సందేహించినప్పటికీ శ్రీరాముడు చేసిన మహా ప్రకటన ఇది. అభయం ఇవ్వడం అనేది భారతీయ సంస్కృతిలో అత్యున్నతమైన దానాలు, ధర్మాలలో ఒకటిగా గౌరవించబడుతుంది.',
    commentaries: [
      {
        tradition: 'Sri Vaishnava Charama Shloka',
        scholar: 'Pillai Lokacharya & Vedanta Desika',
        summaryEn:
          'Revered as the Ramayana’s equivalent of Bhagavad Gita 18.66: complete surrender (Prapatti), even once, secures eternal divine protection.',
        summaryTe:
          'శ్రీరామాయణంలో ఇది చరమశ్లోకంగా కీర్తింపబడుతుంది; ఒక్కసారి ఆర్తితో శరణు వేడితే చాలు భగవంతుడు రక్షిస్తాడని విశిష్టాద్వైత సిద్ధాంతం.',
      },
      {
        tradition: 'Dharmic Diplomacy',
        scholar: 'Classical Commentary',
        summaryEn:
          'Demonstrates ethical statecraft: never judge a sincere seeker merely by their lineage or past camp when they choose truth.',
        summaryTe:
          'కులగోత్రాలు లేదా పూర్వపు శత్రుత్వం చూడకుండా సత్యం వైపు వచ్చినవారిని ఆదరించడమే రాజధర్మమని వ్యాఖ్యానం.',
      },
      {
        tradition: 'Compassion Ethics',
        scholar: 'Modern Humanist Reading',
        summaryEn:
          'Abhaya—removing fear from others’ lives—is the highest gift any human being can offer.',
        summaryTe:
          'ఇతరుల హృదయాలలోని భయాన్ని పోగొట్టి ధైర్యాన్ని ఇవ్వడం మనిషి చేయగల అత్యుత్తమ సహాయం.',
      },
    ],
    topics: ['bhakti', 'dharma', 'moksha'],
    modernReflection:
      'How can you offer someone around you "abhaya"—a safe, non-judgmental space to be honest today?',
  },

  // Vedas
  {
    id: 'ved-rv-1-1-1',
    accessionCode: 'VED-RV-01-001',
    scriptureId: 'vedas',
    chapterId: 'ved-rv1',
    chapterTitle: 'Agni Sukta — Hymn to the Sacred Flame',
    chapterTitleTelugu: 'ఋగ్వేదం · అగ్ని సూక్తం',
    verseNumber: '1.1.1',
    sanskritDevanagari:
      'अग्निमीळे पुरोहितं यज्ञस्य देवमृत्विजम् ।\nहोतारं रत्नधातमम् ॥',
    iast: 'agnim īḷe purohitaṁ yajñasya devam ṛtvijam |\nhotāraṁ ratna-dhātamam ||',
    teluguScript:
      'అగ్నిమీళే పురోహితం యజ్ఞస్య దేవమృత్విజమ్ |\nహోతారం రత్నధాతమమ్ ||',
    chandas: 'Gayatri (8 × 3 syllables)',
    chandasPattern: 'Three crisp 8-syllable padas (24 syllables total).',
    pronunciationNotes:
      'Note the Vedic retroflex ळ/ḻ in ईळे (īḷe, "I praise/invoke"); pronounce ऋत्विजम् as ṛtvijam.',
    wordByWord: [
      {
        sanskrit: 'अग्निम्',
        iast: 'agnim',
        telugu: 'అగ్నిమ్',
        grammar: 'Accusative Singular',
        root: 'agni (light / fire / aspiration)',
        meaningEn: 'Agni, the luminous sacred fire',
        meaningTe: 'అగ్ని దేవుని (జ్ఞాన జ్యోతిని)',
      },
      {
        sanskrit: 'ईळे',
        iast: 'īḷe',
        telugu: 'ఈళే',
        grammar: 'Present Middle 1st Sg.',
        root: '√īḍ (to adore / praise / invoke)',
        meaningEn: 'I praise and invoke',
        meaningTe: 'స్తుతిస్తున్నాను / ఆహ్వానిస్తున్నాను',
      },
      {
        sanskrit: 'पुरोहितम्',
        iast: 'purohitam',
        telugu: 'పురోహితమ్',
        grammar: 'Accusative Singular',
        root: 'puraḥ (in front) + √dhā (placed)',
        meaningEn: 'the foremost guide / priest placed at the front',
        meaningTe: 'ముందు నిలిచి నడిపించేవానిని',
      },
      {
        sanskrit: 'यज्ञस्य',
        iast: 'yajñasya',
        telugu: 'యజ్ఞస్య',
        grammar: 'Genitive Singular',
        root: '√yaj (sacred offering)',
        meaningEn: 'of the sacred offering / cosmic sacrifice',
        meaningTe: 'యజ్ఞానికి (సత్కర్మకు)',
      },
      {
        sanskrit: 'रत्नधातमम्',
        iast: 'ratna-dhātamam',
        telugu: 'రత్నధాతమమ్',
        grammar: 'Superlative Compound',
        root: 'ratna (treasure/delight) + √dhā',
        meaningEn: 'supreme bestower of treasures and inner delight',
        meaningTe: 'రత్నాల వంటి శ్రేష్ఠ ఫలాలను ప్రసాదించువానిని',
      },
    ],
    translations: {
      literal:
        'I praise Agni, the household priest placed foremost, the luminous minister of the sacrifice, the invoker, supreme bestower of treasures.',
      philosophical:
        'I awaken the inner flame of aspiration—the radiant guide of every selfless offering, which connects mortal effort with cosmic order and yields lasting spiritual wealth.',
      modern:
        'We honor the spark of light, warmth, and dedicated action that leads every noble undertaking and brings enduring clarity and abundance.',
      telugu:
        'యజ్ఞానికి ముందు నిలిచి నడిపించేవాడు, ప్రకాశవంతమైన దేవుడు, ఋత్విజుడు, హోత మరియు శ్రేష్ఠమైన సంపదలను (జ్ఞాన రత్నాలను) ప్రసాదించేవాడైన అగ్నిదేవుని నేను స్తుతిస్తున్నాను.',
    },
    explanationEn:
      'The very first mantra of the Rigveda begins with the word "Agnim"—light, warmth, and transformative will. Rishi Madhuchchhandas addresses Agni both as the physical altar flame and the spiritual aspiration ("purohita", placed in front) that guides human action toward harmony.',
    explanationTe:
      'ఋగ్వేదంలోని మొట్టమొదటి మంత్రం "అగ్నిమ్" అనే పదంతో ప్రారంభమవుతుంది. వెలుగు, వేడి, పరివర్తనకు ప్రతీక అయిన అగ్నిని జ్ఞానజ్యోతిగా, ప్రతి సత్కార్యానికి మార్గదర్శిగా ఈ మంత్రం ఆహ్వానిస్తుంది.',
    commentaries: [
      {
        tradition: 'Vedic Bhashya',
        scholar: 'Sayanacharya',
        summaryEn:
          'Explains Agni in ritual terms as the consecrated fire carrying offerings to all cosmic forces in seasonal harmony (Rtu).',
        summaryTe:
          'యజ్ఞంలో హవిస్సులను దేవతలకు చేరవేసే పురోహితునిగా సాయణాచార్యులు అగ్నిని వ్యాఖ్యానించారు.',
      },
      {
        tradition: 'Spiritual Symbolism',
        scholar: 'Sri Aurobindo',
        summaryEn:
          'Agni represents the divine Flame of Will and Aspiration within human consciousness, leading the inner journey (Yajna) toward Truth.',
        summaryTe:
          'మనిషి అంతరంగంలో సత్యం వైపు నడిపించే దివ్య సంకల్ప జ్వాలయే అగ్ని అని శ్రీ అరవిందుల ఆధ్యాత్మిక భాష్యం.',
      },
      {
        tradition: 'Cultural & Linguistic',
        scholar: 'Vedic Prosody Tradition',
        summaryEn:
          'Sets the rhythmic template for Vedic chanting—precise pitch and breath sustaining oral memory across millennia.',
        summaryTe:
          'గాయత్రీ ఛందస్సులో స్వరబద్ధమైన ఈ తొలి మంత్రం వేద గాన సంప్రదాయానికి నాంది పలికింది.',
      },
    ],
    topics: ['bhakti', 'dharma', 'yoga'],
    modernReflection:
      'Before beginning your work today, pause to dedicate your energy to something larger than personal gain.',
  },
  {
    id: 'ved-rv-3-62-10',
    accessionCode: 'VED-RV-03-062',
    scriptureId: 'vedas',
    chapterId: 'ved-rv3',
    chapterTitle: 'Gayatri Mantra — Illumination of Intellect',
    chapterTitleTelugu: 'గాయత్రీ మంత్రం (ఋగ్వేదం 3.62.10)',
    verseNumber: '3.62.10',
    sanskritDevanagari:
      'तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि ।\nधियो यो नः प्रचोदयात् ॥',
    iast: 'tat savitur vareṇyaṁ bhargo devasya dhīmahi |\ndhiyo yo naḥ pracodayāt ||',
    teluguScript:
      'తత్సవితుర్వరేణ్యం భర్గో దేవస్య ధీమహి |\nధియో యో నః ప్రచోదయాత్ ||',
    chandas: 'Nichrid Gayatri (23/24 syllables)',
    chandasPattern: 'Chanted classically as 24 syllables by reciting vareṇiyaṁ in Vedic meter.',
    pronunciationNotes:
      'Hold the long ī in धीमहि (dhīmahi) and gently roll र in प्रचोदयात् (pracodayāt).',
    wordByWord: [
      {
        sanskrit: 'तत्',
        iast: 'tat',
        telugu: 'తత్',
        grammar: 'Demonstrative Pronoun',
        root: 'tad',
        meaningEn: 'That (supreme transcendent light)',
        meaningTe: 'ఆ (పరమ తేజస్సును)',
      },
      {
        sanskrit: 'सवितुः',
        iast: 'savituḥ',
        telugu: 'సవితుః',
        grammar: 'Genitive Singular',
        root: '√sū (to impel / give birth to)',
        meaningEn: 'of Savitr, the radiant creator / solar source',
        meaningTe: 'సవితృ దేవుని యొక్క (సృష్టికర్త యొక్క)',
      },
      {
        sanskrit: 'वरेण्यम्',
        iast: 'vareṇyam',
        telugu: 'వరేణ్యమ్',
        grammar: 'Gerundive Adjective',
        root: '√vṛ (to choose / revere)',
        meaningEn: 'most adorable / worthy of contemplation',
        meaningTe: 'వరించదగిన / శ్రేష్ఠమైన',
      },
      {
        sanskrit: 'भर्गः',
        iast: 'bhargaḥ',
        telugu: 'భర్గః',
        grammar: 'Accusative Singular',
        root: '√bhṛj / bharg (effulgence)',
        meaningEn: 'radiant splendor that burns away ignorance',
        meaningTe: 'అజ్ఞానాన్ని హరించే దివ్య తేజస్సును',
      },
      {
        sanskrit: 'धीमहि',
        iast: 'dhīmahi',
        telugu: 'ధీమహి',
        grammar: 'Aorist Optative 1st Plural',
        root: '√dhyai / dhī (to meditate)',
        meaningEn: 'we meditate upon',
        meaningTe: 'మేము ధ్యానిస్తున్నాము',
      },
      {
        sanskrit: 'धियः नः',
        iast: 'dhiyaḥ naḥ',
        telugu: 'ధియో నః',
        grammar: 'Accusative Plural + Pronoun',
        root: 'dhī (intellect / insight)',
        meaningEn: 'our intellects / discerning minds',
        meaningTe: 'మా యొక్క బుద్ధులను',
      },
      {
        sanskrit: 'प्रचोदयात्',
        iast: 'pracodayāt',
        telugu: 'ప్రచోదయాత్',
        grammar: 'Subjunctive/Optative 3rd Sg.',
        root: 'pra + √cud (to illumine / inspire)',
        meaningEn: 'may He awaken and inspire',
        meaningTe: 'సన్మార్గంలో ప్రేరేపించుగాక',
      },
    ],
    translations: {
      literal:
        'We meditate upon that adorable effulgence of the divine Savitr; may He illumine and inspire our intellects.',
      philosophical:
        'We contemplate the supreme creative light of Consciousness, source of all solar and mental radiance—may that light awaken clarity, wisdom, and right discernment within us.',
      modern:
        'A universal prayer not for wealth or favor, but for a clear, wise, and compassionate mind—asking that our understanding be illuminated.',
      telugu:
        'సమస్త సృష్టికి ప్రేరకుడైన ఆ సవితృ దేవుని వరణీయమైన దివ్య తేజస్సును మేము ధ్యానిస్తున్నాము; ఆ పరమ జ్యోతి మా బుద్ధులను సన్మార్గంలో ప్రచోదనం చేయుగాక.',
    },
    explanationEn:
      'Revealed to Rishi Vishwamitra, the Gayatri Mantra is remarkable for what it asks: not victory over enemies or material favors, but the awakening of intelligence ("dhiyaḥ naḥ pracodayāt") in the plural—"our" collective minds—making it one of humanity’s purest prayers for wisdom.',
    explanationTe:
      'విశ్వామిత్ర మహర్షి దర్శించిన గాయత్రీ మంత్రం విశ్వజనీనమైన ప్రార్థన. ఇందులో భౌతిక సుఖాలు కోరలేదు; "మా బుద్ధిని జ్ఞానం వైపు నడిపించు" అని సమస్త మానవాళి పక్షాన బహువచనంలో ("నః") ప్రార్థించడం దీని విశిష్టత.',
    commentaries: [
      {
        tradition: 'Vedantic Commentary',
        scholar: 'Adi Shankaracharya & Vidyaranya',
        summaryEn:
          'Savitr denotes the inner Light of Brahman illuminating the intellect; meditating on Bharga dissolves the darkness of Avidya (ignorance).',
        summaryTe:
          'సవితృ అంటే అంతరాత్మ జ్యోతి అయిన పరబ్రహ్మమే; ఆ తేజో ధ్యానం అవిద్యను నశింపజేస్తుందని వేదాంత వ్యాఖ్య.',
      },
      {
        tradition: 'Mimamsa & Ritual',
        scholar: 'Sayanacharya',
        summaryEn:
          'Links the outer sunrise (Surya) with the inner dawn of Vedic comprehension during Sandhyavandana.',
        summaryTe:
          'బాహ్య సూర్యోదయాన్ని, అంతరంగ జ్ఞానోదయాన్ని అనుసంధానించే నిత్య సంధ్యా మంత్రంగా సాయణుల వ్యాఖ్యానం.',
      },
      {
        tradition: 'Universal Humanism',
        scholar: 'Swami Vivekananda',
        summaryEn:
          'Called it the crown jewel of Vedic mantras because it asks solely for illumination of understanding—a prayer every tradition can affirm.',
        summaryTe:
          'మతాలకు అతీతంగా జ్ఞాన ప్రచోదనాన్ని కోరే విశ్వప్రార్థనగా వివేకానందులు గాయత్రీ మంత్రాన్ని కొనియాడారు.',
      },
    ],
    topics: ['jnana', 'bhakti', 'yoga'],
    modernReflection:
      'Before making an important decision today, pause silently and ask for clarity rather than validation.',
  },
  {
    id: 'ved-rv-10-191-2',
    accessionCode: 'VED-RV-10-191',
    scriptureId: 'vedas',
    chapterId: 'ved-rv10-unity',
    chapterTitle: 'Samjnana Sukta — Hymn of Collective Harmony',
    chapterTitleTelugu: 'సంజ్ఞాన సూక్తం · ఐకమత్య మంత్రం',
    verseNumber: '10.191.2',
    sanskritDevanagari:
      'संगच्छध्वं संवदध्वं सं वो मनांसि जानताम् ।\nदेवा भागं यथा पूर्वे संजानाना उपासते ॥',
    iast: 'saṁgacchadhvaṁ saṁvadadhvaṁ saṁ vo manāṁsi jānatām |\ndevā bhāgaṁ yathā pūrve saṁjānānā upāsate ||',
    teluguScript:
      'సంగచ్ఛధ్వం సంవదధ్వం సం వో మనాంసి జానతామ్ |\nదేవా భాగం యథా పూర్వే సంజానానా ఉపాసతే ||',
    chandas: 'Anushtup (8 × 4 syllables)',
    chandasPattern: 'Harmonious choral cadence with repeated prefix sam- ("together").',
    pronunciationNotes:
      'Pronounce संगच्छध्वं as saṅgacchadhvam and मनांसि with nasal anusvara manāṁsi.',
    wordByWord: [
      {
        sanskrit: 'संगच्छध्वम्',
        iast: 'saṁgacchadhvam',
        telugu: 'సంగచ్ఛధ్వమ్',
        grammar: 'Imperative Middle 2nd Pl.',
        root: 'sam (together) + √gam (walk)',
        meaningEn: 'walk together in shared purpose',
        meaningTe: 'అందరూ కలిసి నడవండి',
      },
      {
        sanskrit: 'संवदध्वम्',
        iast: 'saṁvadadhvam',
        telugu: 'సంవదధ్వమ్',
        grammar: 'Imperative Middle 2nd Pl.',
        root: 'sam + √vad (speak)',
        meaningEn: 'speak together in concord and mutual respect',
        meaningTe: 'ఒకే మాటగా సద్భావనతో మాట్లాడండి',
      },
      {
        sanskrit: 'सं वो मनांसि जानताम्',
        iast: 'saṁ vo manāṁsi jānatām',
        telugu: 'సం వో మనాంసి జానతామ్',
        grammar: 'Imperative 3rd Plural',
        root: 'manas (minds) + √jñā',
        meaningEn: 'may your minds understand one another harmoniously',
        meaningTe: 'మీ మనస్సులు పరస్పరం అర్థం చేసుకొని ఏకమగుగాక',
      },
      {
        sanskrit: 'संजानानाः',
        iast: 'saṁjānānāḥ',
        telugu: 'సంజానానాః',
        grammar: 'Present Participle Plural',
        root: 'sam + √jñā',
        meaningEn: 'united in understanding',
        meaningTe: 'సమైక్య భావంతో ఉన్నవారై',
      },
    ],
    translations: {
      literal:
        'Move together, speak in harmony, let your minds comprehend each other—just as the ancient luminous powers, united in understanding, accepted their shared portion.',
      philosophical:
        'True society flourishes when action, dialogue, and empathy align: walking together without erasing individuality, conversing to bridge misunderstanding.',
      modern:
        'Collaborate with shared respect, listen so your minds truly meet, and build communities anchored in mutual understanding rather than division.',
      telugu:
        'మీరందరూ కలిసి నడవండి, పరస్పర అంగీకారంతో మాట్లాడండి, మీ మనస్సులు ఒకదానినొకటి అర్థం చేసుకుని ఏకమగుగాక—పూర్వం దేవతలు ఏ విధంగా ఐకమత్యంతో తమ భాగస్వామ్యాన్ని స్వీకరించారో అలా జీవించండి.',
    },
    explanationEn:
      'Significantly, the Rigveda—the oldest monument of Indian thought—concludes not with exclusivity, but with the Samjnana Sukta: a civic and spiritual anthem for unity of action ("saṁgacchadhvam"), dialogue ("saṁvadadhvam"), and empathy ("saṁ vo manāṁsi jānatām").',
    explanationTe:
      'ఋగ్వేదం ముగింపులో ఉన్న ఈ సూక్తం విశ్వసౌభ్రాతృత్వానికి ప్రతీక. పనిలో ఐక్యత (సంగచ్ఛధ్వం), మాటలో సమన్వయం (సంవదధ్వం), ఆలోచనలో ఏకాభిప్రాయం (సం వో మనాంసి జానతాం) ఉన్న సమాజమే శాంతియుతంగా అభివృద్ధి చెందుతుంది.',
    commentaries: [
      {
        tradition: 'Vedic Tradition',
        scholar: 'Sayanacharya',
        summaryEn:
          'Rishi Samvanana invokes harmony for assemblies and families so cooperative endeavor succeeds without discord.',
        summaryTe:
          'సమాజం, కుటుంబాలు, సభలలో కలహాలు లేకుండా ఐకమత్యం వర్ధిల్లాలని ఈ మంత్రం బోధిస్తుందని సాయణ భాష్యం.',
      },
      {
        tradition: 'Social Philosophy',
        scholar: 'Swami Ranganathananda',
        summaryEn:
          'Highlights that democracy and spiritual community both depend on listening deeply ("saṁ vo manāṁsi jānatām") before speaking.',
        summaryTe:
          'ప్రజాస్వామ్యానికి, ఆధ్యాత్మిక సంఘానికి పరస్పర గౌరవంతో కూడిన సంభాషణే పునాది.',
      },
      {
        tradition: 'Civic & Educational',
        scholar: 'Contemporary Reading',
        summaryEn:
          'Emphasizes collaborative teamwork without sacrificing personal integrity.',
        summaryTe:
          'వ్యక్తిగత విలువలను కోల్పోకుండా సమిష్టి లక్ష్యాల కోసం కలిసి పనిచేయడమే నిజమైన బలం.',
      },
    ],
    topics: ['dharma', 'karma'],
    modernReflection:
      'In a conversation where opinions differ today, seek first to understand the other person’s underlying concern.',
  },
  {
    id: 'ved-av-12-1-1',
    accessionCode: 'VED-AV-12-001',
    scriptureId: 'vedas',
    chapterId: 'ved-av12',
    chapterTitle: 'Bhumi Sukta — Reverence for Mother Earth',
    chapterTitleTelugu: 'భూమి సూక్తం (అథర్వవేదం)',
    verseNumber: '12.1.1',
    sanskritDevanagari:
      'सत्यं बृहदृतमुग्रं दीक्षा तपो ब्रह्म यज्ञः पृथिवीं धारयन्ति ।\nसा नो भूतस्य भव्यस्य पत्न्युरुं लोकं पृथिवी नः कृणोतु ॥',
    iast: 'satyaṁ bṛhad ṛtam ugraṁ dīkṣā tapo brahma yajñaḥ pṛthivīṁ dhārayanti |\nsā no bhūtasya bhavyasya patny uruṁ lokaṁ pṛthivī naḥ kṛṇotu ||',
    teluguScript:
      'సత్యం బృహదృతం ఉగ్రం దీక్షా తపో బ్రహ్మ యజ్ఞః పృథివీం ధారయంతి |\nసా నో భూతస్య భవ్యస్య పత్న్యురుం లోకం పృథివీ నః కృణోతు ||',
    chandas: 'Jagati / Trishtubh Vedic Meter',
    chandasPattern: 'Expansive Vedic rhythm listing the seven pillars upholding Earth.',
    pronunciationNotes:
      'Articulate ऋतम् (ṛtam) cleanly without adding an extra vowel before r; pronounce पृथिवीम् as pṛthivīm.',
    wordByWord: [
      {
        sanskrit: 'सत्यं बृहत्',
        iast: 'satyaṁ bṛhat',
        telugu: 'సత్యం బృహత్',
        grammar: 'Nominative Neuter',
        root: 'satya + bṛhat (vast)',
        meaningEn: 'vast, unyielding Truth',
        meaningTe: 'మహత్తరమైన సత్యం',
      },
      {
        sanskrit: 'ऋतम् उग्रम्',
        iast: 'ṛtam ugram',
        telugu: 'ఋతం ఉగ్రమ్',
        grammar: 'Nominative Neuter',
        root: 'ṛta (cosmic order)',
        meaningEn: 'formidable Cosmic Order / Natural Law',
        meaningTe: 'కఠినమైన, చెక్కుచెదరని విశ్వ నియమం (ఋతం)',
      },
      {
        sanskrit: 'दीक्षा तपः',
        iast: 'dīkṣā tapaḥ',
        telugu: 'దీక్షా తపః',
        grammar: 'Nominative Nouns',
        root: 'dīkṣā + tapas',
        meaningEn: 'consecrated dedication and disciplined effort',
        meaningTe: 'దీక్ష, తపస్సు',
      },
      {
        sanskrit: 'पृथिवीं धारयन्ति',
        iast: 'pṛthivīṁ dhārayanti',
        telugu: 'పృథివీం ధారయంతి',
        grammar: 'Accusative + Present 3rd Pl.',
        root: 'pṛthivī + √dhṛ',
        meaningEn: 'sustain and uphold the Earth',
        meaningTe: 'భూమిని ధరించి నిలబెడుతున్నాయి',
      },
      {
        sanskrit: 'उरुं लोकम्',
        iast: 'uruṁ lokam',
        telugu: 'ఉరుం లోకమ్',
        grammar: 'Accusative Singular',
        root: 'uru (spacious / free)',
        meaningEn: 'spacious, welcoming realm',
        meaningTe: 'విశాలమైన, స్వేచ్ఛాయుతమైన జీవన లోకాన్ని',
      },
    ],
    translations: {
      literal:
        'Great Truth, formidable Cosmic Order, consecration, austerity, sacred knowledge, and selfless offering uphold the Earth. May she, sovereign of past and future, make spacious room for us.',
      philosophical:
        'Planet Earth is not held aloft by brute force alone, but by ethical fidelity—Truth, Cosmic Law (Rta), dedication, wisdom, and generosity. Honoring these sustains a livable future.',
      modern:
        'Ecological and social stability depend on human integrity: truth, respect for natural laws, restraint, learning, and giving back more than we take.',
      telugu:
        'మహత్తరమైన సత్యము, చెక్కుచెదరని విశ్వధర్మము (ఋతము), దీక్ష, తపస్సు, జ్ఞానము మరియు యజ్ఞము (నిస్వార్థ సేవ)—ఈ ఏడు విలువలు ఈ భూమిని నిలబెడుతున్నాయి. భూతభవిష్యత్తులకు అధినేత్రి అయిన ఆ భూమాత మనకు విశాలమైన, సుఖమయమైన లోకాన్ని ప్రసాదించుగాక.',
    },
    explanationEn:
      'Composed by Rishi Atharvan, the Bhumi Sukta (63 verses) is one of the world’s earliest hymns celebrating Earth as a living mother ("Mātā Bhūmiḥ putro ahaṁ pṛthivyāḥ"). Verse 1 makes a striking ecological claim: moral integrity and restraint literally sustain the biosphere.',
    explanationTe:
      'అథర్వవేదంలోని భూమి సూక్తం ప్రకృతి పట్ల మనకున్న బాధ్యతను తెలియజేస్తుంది. కేవలం భౌతిక బలం కాదు, మానవులలోని సత్యం, త్యాగం, క్రమశిక్షణలే భూమాతను సమతుల్యంగా ఉంచుతాయని ఈ తొలి మంత్రం చాటుతుంది.',
    commentaries: [
      {
        tradition: 'Vedic Ecological Tradition',
        scholar: 'Sayanacharya & Modern Scholars',
        summaryEn:
          'Connects Rta (natural ecological rhythm) directly with Satya (human truthfulness); violating one harms the other.',
        summaryTe:
          'ప్రకృతి నియమమైన ఋతానికి, మానవ నైతికత అయిన సత్యానికి విడదీయరాని సంబంధం ఉందని వేద భాష్యం.',
      },
      {
        tradition: 'Philosophical Vedanta',
        scholar: 'Swami Krishnananda',
        summaryEn:
          'The seven sustaining powers represent ethical, intellectual, and spiritual discipline maintaining harmony across generations ("bhūtasya bhavyasya").',
        summaryTe:
          'గత, భవిష్యత్ తరాలకు భూమి సురక్షితంగా ఉండాలంటే జ్ఞానం, త్యాగబుద్ధి అవసరమని వివరణ.',
      },
      {
        tradition: 'Environmental Stewardship',
        scholar: 'Contemporary Earth Ethics',
        summaryEn:
          'Calls modern society from extraction toward reciprocity—giving back (Yajna) to the Earth that nourishes us.',
        summaryTe:
          'ప్రకృతిని దోచుకోవడం కాకుండా కృతజ్ఞతతో కాపాడుకోవడమే ఆధునిక యజ్ఞం.',
      },
    ],
    topics: ['dharma', 'karma'],
    modernReflection:
      'Do one mindful act of care for your physical environment today with gratitude rather than haste.',
  },

  // Upanishads
  {
    id: 'up-isha-1',
    accessionCode: 'UPA-ISH-001',
    scriptureId: 'upanishads',
    chapterId: 'up-isha',
    chapterTitle: 'Isha Upanishad — Sacredness of All Existence',
    chapterTitleTelugu: 'ఈశావాస్యోపనిషత్తు · ప్రథమ మంత్రం',
    verseNumber: '1.1',
    sanskritDevanagari:
      'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत् ।\nतेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥',
    iast: 'īśā vāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat |\ntena tyaktena bhuñjīthā mā gṛdhaḥ kasya svid dhanam ||',
    teluguScript:
      'ఈశా వాస్యమిదం సర్వం యత్కించ జగత్యాం జగత్ |\nతేన త్యక్తేన భుంజీథా మా గృధః కస్యస్విద్ధనమ్ ||',
    chandas: 'Anushtup / Vedic Prose-Verse',
    chandasPattern: 'Two profound philosophical halves: cosmic immanence followed by ethical stewardship.',
    pronunciationNotes:
      'Pronounce गृधः as gṛdhaḥ (gri-dhah) and भुञ्जीथाः smoothly with long ī and ā.',
    wordByWord: [
      {
        sanskrit: 'ईशा वास्यम्',
        iast: 'īśā vāsyam',
        telugu: 'ఈశా వాస్యమ్',
        grammar: 'Instrumental + Gerundive',
        root: 'īś + √vas (to pervade / dwell)',
        meaningEn: 'to be enveloped / pervaded by the Supreme',
        meaningTe: 'ఈశ్వరునిచే వ్యాపించబడినది',
      },
      {
        sanskrit: 'इदं सर्वम्',
        iast: 'idaṁ sarvam',
        telugu: 'ఇదం సర్వమ్',
        grammar: 'Nominative Neuter',
        root: 'idam + sarva',
        meaningEn: 'all this universe',
        meaningTe: 'ఈ సమస్త జగత్తు',
      },
      {
        sanskrit: 'त्यक्तेन भुञ्जीथाः',
        iast: 'tyaktena bhuñjīthāḥ',
        telugu: 'త్యక్తేన భుంజీథాః',
        grammar: 'Instrumental + Optative Middle',
        root: '√tyaj + √bhuj (to enjoy/sustain)',
        meaningEn: 'enjoy and nourish yourself through renunciation / sharing',
        meaningTe: 'త్యాగభావంతో (విడిచిపెట్టే మనస్సుతో) అనుభవించుము',
      },
      {
        sanskrit: 'मा गृधः',
        iast: 'mā gṛdhaḥ',
        telugu: 'మా గృధః',
        grammar: 'Prohibitive + Aorist',
        root: '√gṛdh (to covet greedily)',
        meaningEn: 'do not covet / grasp greedily',
        meaningTe: 'దురాశ పడవద్దు',
      },
      {
        sanskrit: 'कस्य स्वित् धनम्',
        iast: 'kasya svid dhanam',
        telugu: 'కస్య స్విద్ ధనమ్',
        grammar: 'Genitive Interrogative + Noun',
        root: 'kim + dhana',
        meaningEn: 'whose indeed is wealth?',
        meaningTe: 'సంపద ఎవరిది (ఎవరికీ శాశ్వతం కాదు కదా!)',
      },
    ],
    translations: {
      literal:
        'All this—whatever moves in this moving universe—is pervaded by the Lord. Therefore enjoy through renunciation; do not covet, for whose indeed is wealth?',
      philosophical:
        'Every atom of this changing cosmos is inhabited by the One Spirit. Live gratefully without possessiveness; when you release clinging greed, life itself becomes true joy.',
      modern:
        'Nothing we hold is permanently ours—we are temporary stewards, not absolute owners. Let go of greed and share freely; contentment brings deeper joy than hoarding.',
      telugu:
        'ఈ చలించే విశ్వంలో ఉన్నదంతా ఈశ్వరునిచే నిండి ఉన్నది. కనుక త్యాగబుద్ధితో (అసక్తి లేకుండా) జీవితాన్ని అనుభవించుము. ఇతరుల ధనంపై దురాశ పడవద్దు; అసలు ఈ సంపద ఎవరిది?',
    },
    explanationEn:
      'Mahatma Gandhi once remarked that if all other scriptures were lost and only this single mantra survived, Hinduism would live forever. It unites spirituality and ethics in one stroke: seeing the sacred in everything naturally cures greed ("mā gṛdhaḥ") and teaches joyful simplicity.',
    explanationTe:
      'ఉపనిషత్తుల సారమంతా ఈ ఒక్క మంత్రంలో ఇమిడి ఉందని మహాత్మా గాంధీ కొనియాడారు. సకల చరాచర జగత్తు దైవమయమని గ్రహించినప్పుడు స్వార్థం, దురాశ నశిస్తాయి; త్యాగంతో కూడిన భోగమే నిజమైన ఆనందాన్ని ఇస్తుందని బోధిస్తుంది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Read "tyaktena" as renouncing the false sense of ego-ownership; recognizing the One Atman in all removes both fear and acquisitiveness.',
        summaryTe:
          'అజ్ఞానంతో కూడిన మమకారాన్ని విడిచిపెట్టి, సర్వత్రా పరమాత్మను దర్శించడమే త్యాగమని శంకర భాష్యం.',
      },
      {
        tradition: 'Vishishtadvaita',
        scholar: 'Vedanta Desika / Kuranarayana',
        summaryEn:
          'Everything belongs to Ishvara as His body; enjoy what is allotted to you as His loving gift without encroaching on others.',
        summaryTe:
          'సమస్తం భగవంతుని సొమ్ము కనుక ఆయన ప్రసాదించిన దానితో తృప్తి పడాలని విశిష్టాద్వైత వ్యాఖ్య.',
      },
      {
        tradition: 'Gandhian Trusteeship',
        scholar: 'Mahatma Gandhi & Vinoba Bhave',
        summaryEn:
          'The philosophical foundation of Trusteeship: hold resources only as a trustee for community welfare, never for selfish accumulation.',
        summaryTe:
          'సంపదకు మనం ధర్మకర్తలం మాత్రమే కానీ శాశ్వత యజమానులం కామని గాంధీజీ ట్రస్టీషిప్ సిద్ధాంతం.',
      },
    ],
    topics: ['moksha', 'dharma', 'jnana'],
    modernReflection:
      'What can you share generously today—time, knowledge, or resources—without worrying about getting credit?',
  },
  {
    id: 'up-katha-3-14',
    accessionCode: 'UPA-KAT-0314',
    scriptureId: 'upanishads',
    chapterId: 'up-katha',
    chapterTitle: 'Katha Upanishad — Arise, Awake, and Realize',
    chapterTitleTelugu: 'కఠోపనిషత్తు · ఉత్తిష్ఠత జాగ్రత',
    verseNumber: '1.3.14',
    sanskritDevanagari:
      'उत्तिष्ठत जाग्रत प्राप्य वरान्निबोधत ।\nक्षुरस्य धारा निशिता दुरत्यया दुर्गं पथस्तत्कवयो वदन्ति ॥',
    iast: 'uttiṣṭhata jāgrata prāpya varān nibodhata |\nkṣurasya dhārā niśitā duratyayā durgaṁ pathas tat kavayo vadanti ||',
    teluguScript:
      'ఉత్తిష్ఠత జాగ్రత ప్రాప్య వరాన్నిబోధత |\nక్షురస్య ధారా నిశితా దురత్యయా దుర్గం పథస్తత్కవయో వదంతి ||',
    chandas: 'Upanishadic Trishtubh / Mixed',
    chandasPattern: 'Opening triad of imperatives ("Arise! Awake! Realize!") followed by a vivid metaphor.',
    pronunciationNotes:
      'Articulate the double tt and retroflex ṣṭh in उत्तिष्ठत (uttiṣṭhata); pronounce क्षुरस्य as kṣurasya.',
    wordByWord: [
      {
        sanskrit: 'उत्तिष्ठत',
        iast: 'uttiṣṭhata',
        telugu: 'ఉత్తిష్ఠత',
        grammar: 'Imperative 2nd Plural',
        root: 'ud + √sthā (to stand up)',
        meaningEn: 'Arise! Shake off inertia',
        meaningTe: 'లేవండి (సోమరితనాన్ని వీడండి)',
      },
      {
        sanskrit: 'जाग्रत',
        iast: 'jāgrata',
        telugu: 'జాగ్రత',
        grammar: 'Imperative 2nd Plural',
        root: '√jāgṛ (to awaken)',
        meaningEn: 'Awake! Be alert in awareness',
        meaningTe: 'మేల్కొనండి (అజ్ఞాన నిద్ర నుండి)',
      },
      {
        sanskrit: 'प्राप्य वरान् निबोधत',
        iast: 'prāpya varān nibodhata',
        telugu: 'ప్రాప్య వరాన్నిబోధత',
        grammar: 'Gerund + Accusative + Imperative',
        root: 'pra + √āp / ni + √budh',
        meaningEn: 'approaching illumined teachers, understand the Truth',
        meaningTe: 'శ్రేష్ఠులైన గురువులను ఆశ్రయించి సత్యాన్ని తెలుసుకోండి',
      },
      {
        sanskrit: 'क्षुरस्य धारा निशिता',
        iast: 'kṣurasya dhārā niśitā',
        telugu: 'క్షురస్య ధారా నిశితా',
        grammar: 'Genitive + Nominative',
        root: 'kṣura (razor) + dhārā (edge)',
        meaningEn: 'the sharpened edge of a razor',
        meaningTe: 'పదునైన కత్తి అంచు వలె',
      },
      {
        sanskrit: 'दुर्गं पथः',
        iast: 'durgaṁ pathaḥ',
        telugu: 'దుర్గం పథః',
        grammar: 'Nominative',
        root: 'dur + gam + patha',
        meaningEn: 'difficult to traverse path',
        meaningTe: 'నడవడానికి ఎంతో కష్టమైన మార్గం',
      },
    ],
    translations: {
      literal:
        'Arise! Awake! Having approached the great ones, attain understanding. The wise declare that path to be hard to tread, sharp as the sharpened edge of a razor.',
      philosophical:
        'Rise from spiritual complacency and awaken your discernment in the company of realized teachers. Walking the path of truth demands supreme attentiveness—like balancing on a razor’s edge.',
      modern:
        'Stand up, become mindful, and learn from people of genuine wisdom. Real growth is never effortless—it requires precision, focus, and daily discipline.',
      telugu:
        'లేవండి! మేల్కొనండి! శ్రేష్ఠులైన జ్ఞానుల వద్దకు వెళ్ళి ఆత్మతత్వాన్ని గ్రహించండి. ఆ సత్యమార్గం పదునైన కత్తి అంచుపై నడవడం వలె ఎంతో కఠినమైనదని జ్ఞానులు చెబుతారు.',
    },
    explanationEn:
      'Made world-famous by Swami Vivekananda as "Arise, awake, and stop not till the goal is reached," this mantra comes from Yama’s teaching to young Nachiketa. The razor’s-edge metaphor does not mean the path is hopeless—it means spiritual inquiry asks for total wakefulness.',
    explanationTe:
      'స్వామి వివేకానంద ద్వారా ప్రపంచ ప్రసిద్ధి చెందిన "లేవండి, మేల్కొనండి, గమ్యం చేరే వరకు ఆగకండి" అనే సందేశానికి మూలం కఠోపనిషత్తులోని ఈ మంత్రమే. సత్యాన్వేషణకు ఏకాగ్రత, జాగరూకత అత్యంత అవసరమని యముడు నచికేతుడికి బోధిస్తాడు.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Spiritual slumber is forgetting our true nature as Atman. Approaching a Guru ("varān") awakens direct knowledge.',
        summaryTe:
          'అవిద్య అనే నిద్ర నుండి మేల్కొని, శ్రోత్రియ బ్రహ్మనిష్ఠుడైన గురువు ద్వారా ఆత్మజ్ఞానాన్ని పొందాలని శంకరుల భాష్యం.',
      },
      {
        tradition: 'Practical Vedanta',
        scholar: 'Swami Vivekananda',
        summaryEn:
          'Interpreted as a clarion call to youth and humanity to overcome self-doubt, cultivate strength, and realize infinite potential.',
        summaryTe:
          'బలహీనతను వీడి, ఆత్మవిశ్వాసంతో అఖండ జ్ఞానాన్ని, సేవాభావాన్ని సాధించాలని వివేకానందుల ఉద్బోధ.',
      },
      {
        tradition: 'Contemplative Discipline',
        scholar: 'Classical Yoga Tradition',
        summaryEn:
          'The razor’s edge illustrates how subtle ego illusions can derail inquiry unless mindfulness stays steady.',
        summaryTe:
          'అహంకారపు సూక్ష్మ పొరల నుండి జాగ్రత్తగా తప్పించుకుని సాధన చేయాలని యోగ దృష్టి.',
      },
    ],
    topics: ['jnana', 'moksha', 'yoga'],
    modernReflection:
      'Where have you been moving on "autopilot" lately? Bring full wakefulness to that part of your life today.',
  },
  {
    id: 'up-brihad-1-3-28',
    accessionCode: 'UPA-BRI-0128',
    scriptureId: 'upanishads',
    chapterId: 'up-brihad',
    chapterTitle: 'Pavamana Mantra — From Unreal to Truth',
    chapterTitleTelugu: 'బృహదారణ్యకోపనిషత్తు · అసతో మా సద్గమయ',
    verseNumber: '1.3.28',
    sanskritDevanagari:
      'असतो मा सद्गमय ।\nतमसो मा ज्योतिर्गमय ।\nमृत्योर्मामृतं गमय ॥',
    iast: 'asato mā sad gamaya |\ntamaso mā jyotir gamaya |\nmṛtyor mā ’mṛtaṁ gamaya ||',
    teluguScript:
      'అసతో మా సద్గమయ |\nతమసో మా జ్యోతిర్గమయ |\nమృత్యోర్మామృతం గమయ ||',
    chandas: 'Vedic Triadic Prose Invocation',
    chandasPattern: 'Three parallel ascending petitions rising from illusion to immortality.',
    pronunciationNotes:
      'Connect मृत्योर्मामृतं smoothly as mṛtyor māmṛtaṁ; pause deliberately between each of the three lines.',
    wordByWord: [
      {
        sanskrit: 'असतः',
        iast: 'asataḥ',
        telugu: 'అసతః',
        grammar: 'Ablative Singular',
        root: 'a + sat (the transient / unreal)',
        meaningEn: 'from the unreal / impermanent',
        meaningTe: 'అసత్యం (అశాశ్వతం) నుండి',
      },
      {
        sanskrit: 'सत् गमय',
        iast: 'sat gamaya',
        telugu: 'సద్గమయ',
        grammar: 'Accusative + Causative Imperative',
        root: 'sat + √gam',
        meaningEn: 'lead me to Truth / Reality',
        meaningTe: 'సత్యం (శాశ్వత తత్వం) వైపు నడిపించు',
      },
      {
        sanskrit: 'तमसः',
        iast: 'tamasaḥ',
        telugu: 'తమసః',
        grammar: 'Ablative Singular',
        root: 'tamas (darkness / ignorance)',
        meaningEn: 'from darkness / ignorance',
        meaningTe: 'చీకటి (అజ్ఞానం) నుండి',
      },
      {
        sanskrit: 'ज्योतिः गमय',
        iast: 'jyotiḥ gamaya',
        telugu: 'జ్యోతిర్గమయ',
        grammar: 'Accusative + Causative Imperative',
        root: 'jyotis + √gam',
        meaningEn: 'lead me to Light / Wisdom',
        meaningTe: 'వెలుగు (జ్ఞానం) వైపు నడిపించు',
      },
      {
        sanskrit: 'मृत्योः अमृतम्',
        iast: 'mṛtyoḥ amṛtam',
        telugu: 'మృత్యోః అమృతమ్',
        grammar: 'Ablative + Accusative',
        root: 'mṛtyu + a-mṛta',
        meaningEn: 'from mortality to the Deathless',
        meaningTe: 'మృత్యువు నుండి అమరత్వం (మోక్షం) వైపు',
      },
    ],
    translations: {
      literal:
        'From the unreal lead me to the Real. From darkness lead me to Light. From death lead me to Immortality.',
      philosophical:
        'Carry my awareness beyond fleeting appearances into abiding Truth; beyond ignorance into luminous understanding; beyond fear of mortality into realization of the deathless Self.',
      modern:
        'A timeless personal aspiration: guide me from illusion toward authenticity, from confusion toward clarity, and from fear toward enduring peace.',
      telugu:
        'నన్ను అసత్యం (అశాశ్వతం) నుండి సత్యం వైపు నడిపించుము; అజ్ఞానమనే చీకటి నుండి జ్ఞానమనే వెలుగు వైపు నడిపించుము; జనన మరణ చక్రమైన మృత్యువు నుండి అమరత్వం వైపు నడిపించుము.',
    },
    explanationEn:
      'Known as the Pavamana Mantra, these three short lines map the entire trajectory of inner growth: first discerning reality from illusion (Sat), then illuminating the mind with understanding (Jyotis), and finally transcending existential fear (Amrita).',
    explanationTe:
      'పవమాన మంత్రంగా ప్రసిద్ధి చెందిన ఈ మూడు వాక్యాలు మానవ ఆధ్యాత్మిక ప్రయాణాన్ని సంపూర్ణంగా చూపుతాయి. అశాశ్వతమైన భ్రమల నుండి శాశ్వత సత్యం వైపు, చీకటి నుండి జ్ఞానదీప్తి వైపు సాగే ఆంతరిక యాత్ర ఇది.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'All three terms—Asat, Tamas, and Mrityu—refer to identification with limited body-mind ignorance; Sat, Jyotis, and Amrita denote one’s natural Selfhood.',
        summaryTe:
          'అసత్, తమస్సు, మృత్యువు అన్నీ అవిద్య యొక్క రూపాలు; సత్, జ్యోతి, అమృతం అనేవి ఆత్మస్వరూపమే అని శంకర భాష్యం.',
      },
      {
        tradition: 'Universal Interfaith Prayer',
        scholar: 'Modern Comparative Philosophy',
        summaryEn:
          'Chanted across schools, universities, and peace gatherings worldwide as a non-sectarian aspiration for truth and light.',
        summaryTe:
          'ఎలాంటి భేదభావం లేకుండా ప్రపంచవ్యాప్తంగా విద్యాసంస్థలలో, శాంతి సభలలో పఠించే విశ్వప్రార్థన.',
      },
      {
        tradition: 'Vedantic Meditation',
        scholar: 'Swami Krishnananda',
        summaryEn:
          'Each line moves deeper: metaphysical truth (Sat), experiential clarity (Jyotis), and existential freedom (Amrita).',
        summaryTe:
          'సత్యం, ప్రకాశం, అమరత్వం అనే మూడు స్థితుల ద్వారా సాధకుని ప్రయాణాన్ని ఈ మంత్రం నిర్దేశిస్తుంది.',
      },
    ],
    topics: ['moksha', 'jnana', 'bhakti'],
    modernReflection:
      'Which single illusion or confusion in your life right now needs honest light?',
  },
  {
    id: 'up-taittiriya-1-11',
    accessionCode: 'UPA-TAI-0111',
    scriptureId: 'upanishads',
    chapterId: 'up-taittiriya',
    chapterTitle: 'Shikshavalli — Convocation of Ethical Living',
    chapterTitleTelugu: 'తైత్తిరీయోపనిషత్తు · సత్యం వద ధర్మం చర',
    verseNumber: '1.11.1',
    sanskritDevanagari:
      'सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः ।\nमातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव ॥',
    iast: 'satyaṁ vada | dharmaṁ cara | svādhyāyān mā pramadaḥ |\nmātṛ-devo bhava | pitṛ-devo bhava | ācārya-devo bhava ||',
    teluguScript:
      'సత్యం వద | ధర్మం చర | స్వాధ్యాయాన్మా ప్రమదః |\nమాతృదేవో భవ | పితృదేవో భవ | ఆచార్యదేవో భవ ||',
    chandas: 'Upanishadic Gadyatmaka Prose',
    chandasPattern: 'Crisp imperative maxims delivered at Gurukula convocation.',
    pronunciationNotes:
      'Pause after each vertical danda (।); pronounce मातृ as mā-tṛ (not mātri).',
    wordByWord: [
      {
        sanskrit: 'सत्यं वद',
        iast: 'satyaṁ vada',
        telugu: 'సత్యం వద',
        grammar: 'Accusative + Imperative',
        root: 'satya + √vad',
        meaningEn: 'Speak the truth',
        meaningTe: 'సత్యమే మాట్లాడుము',
      },
      {
        sanskrit: 'धर्मं चर',
        iast: 'dharmaṁ cara',
        telugu: 'ధర్మం చర',
        grammar: 'Accusative + Imperative',
        root: 'dharma + √car (to practice / walk)',
        meaningEn: 'Practice righteousness / walk in Dharma',
        meaningTe: 'ధర్మాన్ని ఆచరించుము',
      },
      {
        sanskrit: 'स्वाध्यायान्मा प्रमदः',
        iast: 'svādhyāyān mā pramadaḥ',
        telugu: 'స్వాధ్యాయాన్మా ప్రమదః',
        grammar: 'Ablative + Prohibitive',
        root: 'svādhyāya + pra-√mad (neglect)',
        meaningEn: 'Never neglect lifelong study and self-reflection',
        meaningTe: 'నిత్య అధ్యయనాన్ని (స్వాధ్యాయాన్ని) ఎన్నడూ నిర్లక్ష్యం చేయవద్దు',
      },
      {
        sanskrit: 'मातृदेवो भव',
        iast: 'mātṛ-devo bhava',
        telugu: 'మాతృదేవో భవ',
        grammar: 'Bahuvrihi + Imperative',
        root: 'mātṛ + deva + √bhū',
        meaningEn: 'Revere your mother as divine',
        meaningTe: 'తల్లిని దైవంగా భావించి సేవించుము',
      },
      {
        sanskrit: 'पितृदेवो भव',
        iast: 'pitṛ-devo bhava',
        telugu: 'పితృదేవో భవ',
        grammar: 'Bahuvrihi + Imperative',
        root: 'pitṛ + deva + √bhū',
        meaningEn: 'Revere your father as divine',
        meaningTe: 'తండ్రిని దైవంగా భావించి గౌరవించుము',
      },
      {
        sanskrit: 'आचार्यदेवो भव',
        iast: 'ācārya-devo bhava',
        telugu: 'ఆచార్యదేవో భవ',
        grammar: 'Bahuvrihi + Imperative',
        root: 'ācārya + deva + √bhū',
        meaningEn: 'Revere your teacher as divine',
        meaningTe: 'గురువును దైవంగా భావించి నమస్కరించుము',
      },
    ],
    translations: {
      literal:
        'Speak the truth. Practice Dharma. Do not neglect self-study. Regard your mother as divine. Regard your father as divine. Regard your teacher as divine.',
      philosophical:
        'Before seeking transcendent mysticism, anchor your daily life in four pillars: truthfulness in speech, righteousness in conduct, lifelong learning, and gratitude toward those who nurture and teach you.',
      modern:
        'Be honest, act fairly, never stop learning throughout life, and deeply honor your parents and mentors who made your journey possible.',
      telugu:
        'సత్యం పలుకుము. ధర్మాన్ని ఆచరించుము. అధ్యయనం పట్ల నిర్లక్ష్యం వహించవద్దు. తల్లిని దైవంగా, తండ్రిని దైవంగా, ఆచార్యుని దైవంగా భావించి గౌరవించుము.',
    },
    explanationEn:
      'Preserved in the Taittiriya Upanishad, this is the world’s oldest recorded university convocation address. Notice how the guru pairs intellectual humility ("never neglect lifelong study") with relational gratitude ("honor mother, father, teacher")—showing that wisdom starts at home and in everyday character.',
    explanationTe:
      'ప్రాచీన గురుకుల విద్య పూర్తి చేసుకుని గృహస్థ జీవితంలోకి అడుగుపెడుతున్న విద్యార్థికి ఆచార్యుడు ఇచ్చే స్నాతకోపదేశం ఇది. చదువు పూర్తయ్యాక కూడా నేర్చుకోవడం ఆపకూడదని (స్వాధ్యాయాన్మా ప్రమదః), తల్లిదండ్రులను, గురువులను గౌరవించాలని ఇందులో స్పష్టంగా బోధించారు.',
    commentaries: [
      {
        tradition: 'Advaita Vedanta',
        scholar: 'Adi Shankaracharya',
        summaryEn:
          'Establishes Karma-shuddhi (ethical conduct) as indispensable before higher Upanishadic contemplation can bear fruit.',
        summaryTe:
          'బ్రహ్మజ్ఞానం పొందడానికి ముందు నైతిక క్రమశిక్షణ, కర్తవ్య పాలన తప్పనిసరి అని శంకరులు స్పష్టం చేశారు.',
      },
      {
        tradition: 'Educational Heritage',
        scholar: 'Ancient Gurukula Tradition',
        summaryEn:
          'Places the mother first ("Mātṛdevo bhava") as humanity’s earliest teacher of love and language.',
        summaryTe:
          'తల్లిని తొలి గురువుగా, దైవంగా ప్రథమ స్థానంలో ఉంచడం భారతీయ సంస్కృతి గొప్పతనం.',
      },
      {
        tradition: 'Modern Ethics',
        scholar: 'Contemporary Convocation Reading',
        summaryEn:
          'Truthfulness, ethics, continuous learning, and gratitude remain the timeless foundation of responsible citizenship.',
        summaryTe:
          'సత్యం, ధర్మం, నిరంతర అభ్యాసం, కృతజ్ఞత—ఇవే ప్రతి ఆదర్శ పౌరుని లక్షణాలు.',
      },
    ],
    topics: ['dharma', 'karma', 'jnana'],
    modernReflection:
      'Send a brief note or word of gratitude today to a parent, mentor, or teacher who shaped your thinking.',
  },
];
