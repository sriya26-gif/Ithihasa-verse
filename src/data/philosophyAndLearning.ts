import { PhilosophyTopic, QuizQuestion } from '../types/library';

export const PHILOSOPHY_TOPICS: PhilosophyTopic[] = [
  {
    id: 'dharma',
    name: 'Dharma',
    sanskrit: 'धर्मः',
    telugu: 'ధర్మం',
    etymology: 'Derived from √dhṛ — "that which upholds, sustains, and harmonizes."',
    summaryEn:
      'Far deeper than "religion" or rule-following, Dharma is the moral and cosmic principle that holds communities, ecosystems, and inner conscience in balance.',
    summaryTe:
      'ధర్మం అంటే కేవలం మతాచారం కాదు; వ్యక్తులను, సమాజాన్ని, ప్రకృతిని సమన్వయంతో నిలబెట్టే నైతిక మరియు విశ్వనియమమే ధర్మం.',
    corePrinciples: [
      'Truthfulness (Satya) and keeping one’s pledged word',
      'Non-harming (Ahimsa) paired with courage to protect the vulnerable',
      'Context-sensitive duty (Svadharma) adapted to role, capacity, and moment',
    ],
    scripturalArc:
      'Rooted in Vedic Rta (cosmic order), exemplified through lived human choices in the Ramayana and Mahabharata, and distilled in Upanishadic civic ethics.',
  },
  {
    id: 'karma',
    name: 'Karma',
    sanskrit: 'कर्म',
    telugu: 'కర్మ',
    etymology: 'Derived from √kṛ — "to act, create, or craft with intention."',
    summaryEn:
      'Karma reveals that every intentional thought, word, and deed shapes character and future possibilities. Karma Yoga transforms daily work from anxious striving into calm, selfless offering.',
    summaryTe:
      'మనం చేసే ప్రతి సంకల్పయుక్త కార్యం మన వ్యక్తిత్వాన్ని, భవిష్యత్తును తీర్చిదిద్దుతుంది. ఫలాపేక్ష లేకుండా బాధ్యతను నిర్వర్తించడమే కర్మయోగం.',
    corePrinciples: [
      'Moral agency belongs to effort and intention, never anxious clinging to outcomes',
      'Perseverance (Anirveda) without ego-driven attachment',
      'Every ordinary profession becomes sacred when done for collective good',
    ],
    scripturalArc:
      'Evolves from Vedic Yajna (sacred offering) into Bhagavad Gita’s Nishkama Karma—action rooted in inner stillness.',
  },
  {
    id: 'moksha',
    name: 'Moksha',
    sanskrit: 'मोक्षः',
    telugu: 'మోక్షం',
    etymology: 'Derived from √muc — "to release, untie, or liberate."',
    summaryEn:
      'Moksha is inner freedom from fear, craving, and false identity—realizing one’s deepest kinship with enduring Truth while living compassionately in the world.',
    summaryTe:
      'అజ్ఞానం, భయం, మమకార బంధనాల నుండి విముక్తి పొంది, శాశ్వతమైన అంతరంగ శాంతిని మరియు ఆత్మసత్యాన్ని అనుభవించడమే మోక్షం.',
    corePrinciples: [
      'Freedom is attained here and now through clarity (Jivanmukti), not merely after death',
      'Letting go of covetousness ("mā gṛdhaḥ") opens spacious joy',
      'Transcending mortality by recognizing the changeless Witness within',
    ],
    scripturalArc:
      'Expressed in the Pavamana prayer ("Lead me from death to immortality"), Katha Upanishad’s dialogue with Death, and Rama’s vow of fearlessness.',
  },
  {
    id: 'bhakti',
    name: 'Bhakti',
    sanskrit: 'भक्तिः',
    telugu: 'భక్తి',
    etymology: 'Derived from √bhaj — "to share, participate, love, and belong."',
    summaryEn:
      'Bhakti is wholehearted devotion and loving participation with the Divine—channeling human emotion into humility, gratitude, empathy, and fearless trust.',
    summaryTe:
      'భక్తి అంటే నిస్వార్థమైన ప్రేమ, శరణాగతి మరియు విశ్వాసం. ఇది మనిషి హృదయాన్ని కరుణతో, నమ్రతతో వికసింపజేస్తుంది.',
    corePrinciples: [
      'Sincere surrender ("sakṛd eva prapannāya") outweighs ritual complexity',
      'Seeing the Divine equally in every living being',
      'Courage and steadfastness born from trust in a compassionate cosmos',
    ],
    scripturalArc:
      'Shines in Vedic hymns of wonder, Hanuman’s selfless devotion in Sundara Kanda, and Rama’s Abhaya Pradana.',
  },
  {
    id: 'yoga',
    name: 'Yoga',
    sanskrit: 'योगः',
    telugu: 'యోగం',
    etymology: 'Derived from √yuj — "to yoke, integrate, harmonize, and unite."',
    summaryEn:
      'Yoga is the integration of body, breath, emotion, and intellect—cultivating equanimity (Samatva) in both triumph and adversity.',
    summaryTe:
      'శరీరం, మనస్సు, బుద్ధిల సమన్వయమే యోగం. సుఖదుఃఖాలలో, జయాపజయాలలో మనస్సును సమస్థితిలో నిలపడమే నిజమైన యోగం.',
    corePrinciples: [
      'Equanimity in success and failure alike ("samatvaṁ yoga ucyate")',
      'Befriending one’s own mind rather than letting it drift into despair',
      'Skillful, mindful engagement in daily responsibilities',
    ],
    scripturalArc:
      'Unfolds across the Bhagavad Gita’s Sankhya and Dhyana chapters and the Vedic meditation on light.',
  },
  {
    id: 'jnana',
    name: 'Jnana & Truth',
    sanskrit: 'ज्ञानम् · सत्यम्',
    telugu: 'జ్ఞానం · సత్యం',
    etymology: 'Derived from √jñā — "to know directly, discern, and awaken."',
    summaryEn:
      'Jnana is transformative self-knowledge rather than accumulated information—discerning the eternal from the fleeting and living in unshakeable truthfulness.',
    summaryTe:
      'జ్ఞానం అంటే కేవలం పుస్తక సమాచారం కాదు; నిత్యానిత్య వివేకంతో ఆత్మసత్యాన్ని ప్రత్యక్షంగా అనుభూతి చెందడమే పరమ జ్ఞానం.',
    corePrinciples: [
      'Lifelong self-study (Svadhyaya) and fearless questioning',
      'Awakening the discerning intellect ("dhiyaḥ naḥ pracodayāt")',
      'Alignment of thought, word, and action in Satya',
    ],
    scripturalArc:
      'Central to Upanishadic dialogues, the Gayatri Mantra, and Yudhishthira’s answers in Yaksha Prashna.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'In Bhagavad Gita 2.48, how does Krishna explicitly define Yoga ("samatvaṁ yoga ucyate")?',
    sanskritPrompt: 'सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते',
    teluguPrompt: 'సిద్ధ్యసిద్ధ్యోః సమో భూత్వా సమత్వం యోగ ఉచ్యతే',
    options: [
      'Physical flexibility achieved through difficult postures',
      'Equanimity of mind in both success and failure',
      'Complete withdrawal from all social responsibilities',
      'Accumulating merit through secret rituals',
    ],
    correctIndex: 1,
    explanationEn:
      'In Gita 2.48, Samatvam (equanimity—remaining balanced amidst success and failure while acting without attachment) is explicitly defined as Yoga.',
    explanationTe:
      'భగవద్గీత 2.48 ప్రకారం జయాపజయాలలో మనస్సును సమస్థితిలో ఉంచుకోవడమే ("సమత్వం యోగ ఉచ్యతే") నిజమైన యోగం.',
    relatedVerseId: 'bg-2-48',
    topic: 'yoga',
  },
  {
    id: 'q2',
    question: 'What does the Gayatri Mantra (Rigveda 3.62.10) primarily pray for?',
    sanskritPrompt: 'धियो यो नः प्रचोदयात्',
    teluguPrompt: 'ధియో యో నః ప్రచోదయాత్',
    options: [
      'Material wealth and victory over rivals',
      'Long life and physical invincibility',
      'Illumination and awakening of our discerning intellect',
      'Rain and abundant harvests only',
    ],
    correctIndex: 2,
    explanationEn:
      'Rishi Vishwamitra’s Gayatri Mantra asks Savitr to awaken and illumine "dhiyaḥ naḥ"—our collective intellect and wisdom.',
    explanationTe:
      'గాయత్రీ మంత్రం భౌతిక సంపదలను కాకుండా, సమస్త మానవాళి బుద్ధులను సన్మార్గంలో ప్రచోదనం చేయమని ("ధియో యో నః ప్రచోదయాత్") ప్రార్థిస్తుంది.',
    relatedVerseId: 'ved-rv-3-62-10',
    topic: 'jnana',
  },
  {
    id: 'q3',
    question: 'In the Isha Upanishad (Mantra 1), how is one instructed to enjoy life ("tena tyaktena bhuñjīthāḥ")?',
    sanskritPrompt: 'तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम्',
    teluguPrompt: 'తేన త్యక్తేన భుంజీథా మా గృధః కస్యస్విద్ధనమ్',
    options: [
      'Through renunciation, non-greed, and a spirit of stewardship',
      'By competing fiercely to own as much wealth as possible',
      'By rejecting all joy and living in sorrow',
      'By ignoring the material world altogether',
    ],
    correctIndex: 0,
    explanationEn:
      'Recognizing that the Divine pervades everything leads naturally to joyful simplicity—experiencing life through detachment and refusing greed ("mā gṛdhaḥ").',
    explanationTe:
      'ఈశ్వరవ్యాప్తమైన ఈ జగత్తులో దేనిపైనా దురాశ పడకుండా త్యాగభావంతో జీవితాన్ని ఆనందించాలని ఈశావాస్యోపనిషత్తు బోధిస్తుంది.',
    relatedVerseId: 'up-isha-1',
    topic: 'moksha',
  },
  {
    id: 'q4',
    question: 'In Valmiki Ramayana (Sundara Kanda 5.12.10), what quality does Hanuman call the "root of all prosperity and supreme joy"?',
    sanskritPrompt: 'अनिर्वेदः श्रियो मूलमनिर्वेदः परं सुखम्',
    teluguPrompt: 'అనిర్వేదః శ్రియో మూలమనిర్వేదః పరం సుఖమ్',
    options: [
      'Anirveda — freedom from despair and resilient perseverance',
      'Krodha — righteous anger against obstacles',
      'Alaya — retreating to solitude',
      'Lobha — relentless ambition for status',
    ],
    correctIndex: 0,
    explanationEn:
      'Hanuman strengthens his own mind in Lanka by affirming Anirveda (unbroken cheerfulness and refusal to surrender to discouragement).',
    explanationTe:
      'నిరాశ చెందకపోవడం ("అనిర్వేదః") అంటే ఉత్సాహంతో కూడిన పట్టుదల—ఇదే సకల శ్రేయస్సులకు మూలమని హనుమంతుడు నిరూపిస్తాడు.',
    relatedVerseId: 'ram-5-12-10',
    topic: 'karma',
  },
  {
    id: 'q5',
    question: 'According to Yudhishthira in the Yaksha Prashna (Mahabharata 3.313.116), what is the "greatest wonder" in the world?',
    sanskritPrompt: 'शेषाः स्थावरमिच्छन्ति किमाश्चर्यमतः परम्',
    teluguPrompt: 'శేషాః స్థావరమిచ్ఛంతి కిమాశ్చర్యమతః పరమ్',
    options: [
      'That rivers flow continuously into the ocean',
      'That people witness death daily yet live as though they are permanent here',
      'That the sun rises reliably every morning',
      'That sages can memorize thousands of verses',
    ],
    correctIndex: 1,
    explanationEn:
      'Yudhishthira points to the human tendency to observe mortality all around us while still acting as though our own time were unlimited.',
    explanationTe:
      'ప్రతిరోజూ మరణాన్ని చూస్తూ కూడా, మిగిలి ఉన్నవారు తాము శాశ్వతంగా ఇక్కడే ఉంటామని భ్రమపడటమే లోకంలో అత్యంత ఆశ్చర్యకరమైన విషయమని ధర్మరాజు చెప్పాడు.',
    relatedVerseId: 'mb-yaksha',
    topic: 'dharma',
  },
  {
    id: 'q6',
    question: 'Which Upanishad contains the ancient Gurukula convocation advice "Satyam vada, Dharmam cara" (Speak truth, practice Dharma)?',
    sanskritPrompt: 'सत्यं वद । धर्मं चर । स्वाध्यायान्मा प्रमदः',
    teluguPrompt: 'సత్యం వద | ధర్మం చర | స్వాధ్యాయాన్మా ప్రమదః',
    options: [
      'Isha Upanishad',
      'Taittiriya Upanishad (Shikshavalli)',
      'Katha Upanishad',
      'Mandukya Upanishad',
    ],
    correctIndex: 1,
    explanationEn:
      'The Shikshavalli section (1.11) of the Taittiriya Upanishad preserves the graduating student’s ethical charge: truthfulness, Dharma, lifelong learning, and reverence for parents and teachers.',
    explanationTe:
      'తైత్తిరీయోపనిషత్తులోని శిక్షావల్లి (1.11) లో గురుకుల స్నాతకోపదేశంగా "సత్యం వద, ధర్మం చర" అనే మహోపదేశం ఉంది.',
    relatedVerseId: 'up-taittiriya-1-11',
    topic: 'dharma',
  },
];

export interface RootGlossaryItem {
  id: string;
  devanagari: string;
  iast: string;
  telugu: string;
  pronunciationTip: string;
  meaningEn: string;
  meaningTe: string;
  literalRoot: string;
}

export const KEY_TERMS_PRIMER: RootGlossaryItem[] = [
  {
    id: 'term-dharma',
    devanagari: 'धर्म',
    iast: 'dharma',
    telugu: 'ధర్మం',
    pronunciationTip: 'dhar-ma (soft aspirated d + gentle r + ma)',
    meaningEn: 'Righteousness, cosmic order, ethical duty',
    meaningTe: 'సదాచారం, విశ్వాన్ని నిలబెట్టే న్యాయ నియమం',
    literalRoot: '√dhṛ (to uphold / sustain)',
  },
  {
    id: 'term-satya',
    devanagari: 'सत्यम्',
    iast: 'satyam',
    telugu: 'సత్యం',
    pronunciationTip: 'sat-yam (clean dental t, short a)',
    meaningEn: 'Truth, reality, integrity of word and deed',
    meaningTe: 'నిజం, శాశ్వతమైన వాస్తవికత',
    literalRoot: 'sat (that which truly exists)',
  },
  {
    id: 'term-karma',
    devanagari: 'कर्म',
    iast: 'karma',
    telugu: 'కర్మ',
    pronunciationTip: 'kar-ma (not "car-maa"; crisp short vowels)',
    meaningEn: 'Intentional action, work, ethical cause and effect',
    meaningTe: 'చేసే పని, సంకల్పయుక్త కార్యం మరియు దాని ఫలితం',
    literalRoot: '√kṛ (to do / act)',
  },
  {
    id: 'term-atman',
    devanagari: 'आत्मन्',
    iast: 'ātman',
    telugu: 'ఆత్మ',
    pronunciationTip: 'āāt-man (hold the first ā twice as long)',
    meaningEn: 'The innermost conscious Self, beyond body and ego',
    meaningTe: 'శరీరానికి, మనస్సుకు అతీతమైన అంతరంగ చైతన్యం',
    literalRoot: '√an (to breathe / animate)',
  },
  {
    id: 'term-svadhyaya',
    devanagari: 'स्वाध्याय',
    iast: 'svādhyāya',
    telugu: 'స్వాధ్యాయం',
    pronunciationTip: 'svā-dhyā-ya (aspirated dh + long ā)',
    meaningEn: 'Sacred self-study and lifelong reflection',
    meaningTe: 'నిరంతర శాస్త్ర అధ్యయనం మరియు ఆత్మపరిశీలన',
    literalRoot: 'sva (self) + adhyāya (study)',
  },
  {
    id: 'term-abhaya',
    devanagari: 'अभयम्',
    iast: 'abhayam',
    telugu: 'అభయం',
    pronunciationTip: 'a-bha-yam (aspirated bh)',
    meaningEn: 'Fearlessness, protection, safety offered to others',
    meaningTe: 'భయం లేని స్థితి, రక్షణ భరోసా',
    literalRoot: 'a (without) + bhaya (fear)',
  },
  {
    id: 'term-samatva',
    devanagari: 'समत्वम्',
    iast: 'samatvam',
    telugu: 'సమత్వం',
    pronunciationTip: 'sa-mat-vam (even short vowels)',
    meaningEn: 'Equanimity, emotional balance in all outcomes',
    meaningTe: 'సుఖదుఃఖాలలో, జయాపజయాలలో సమబుద్ధి',
    literalRoot: 'sama (equal / balanced) + tva',
  },
  {
    id: 'term-shanti',
    devanagari: 'शान्तिः',
    iast: 'śāntiḥ',
    telugu: 'శాంతిః',
    pronunciationTip: 'shāān-tih (soft palatal sh, light visarga echo)',
    meaningEn: 'Deep inner peace, harmony of mind and environment',
    meaningTe: 'ప్రశాంతత, అంతరంగ మరియు బాహ్య సామరస్యం',
    literalRoot: '√śam (to calm / pacify)',
  },
];
