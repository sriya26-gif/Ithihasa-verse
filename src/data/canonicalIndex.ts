export interface GitaChapterMeta {
  chapter: number;
  sanskritName: string;
  title: string;
  teluguTitle: string;
  versesCount: number;
  summary: string;
}

export interface ParvaMeta {
  book: number;
  title: string;
  sanskritTitle: string;
  teluguTitle: string;
  summary: string;
}

export interface KandaMeta {
  kanda: number;
  slug: string;
  title: string;
  sanskritTitle: string;
  teluguTitle: string;
  summary: string;
}

export interface UpanishadMeta {
  id: string;
  title: string;
  sanskritTitle: string;
  teluguTitle: string;
  veda: string;
  editionFolder: string;
  summary: string;
}

export interface VedaCollectionMeta {
  id: 'rigveda' | 'yajurveda' | 'samaveda' | 'atharvaveda';
  title: string;
  sanskritTitle: string;
  teluguTitle: string;
  sections: { id: string; label: string; teluguLabel: string }[];
  summary: string;
}

export const GITA_CHAPTERS_META: GitaChapterMeta[] = [
  { chapter: 1, sanskritName: 'अर्जुनविषादयोगः', title: 'Arjuna Vishada Yoga', teluguTitle: 'అర్జున విషాద యోగం', versesCount: 47, summary: 'Arjuna surveys the battlefield and faces moral anguish.' },
  { chapter: 2, sanskritName: 'साङ्ख्ययोगः', title: 'Sankhya Yoga', teluguTitle: 'సాంఖ్య యోగం', versesCount: 72, summary: 'The immortal Self, Nishkama Karma, and Sthitaprajna wisdom.' },
  { chapter: 3, sanskritName: 'कर्मयोगः', title: 'Karma Yoga', teluguTitle: 'కర్మ యోగం', versesCount: 43, summary: 'Selfless action as sacred offering for world harmony.' },
  { chapter: 4, sanskritName: 'ज्ञानकर्मसंन्यासयोगः', title: 'Jnana Karma Sanyasa Yoga', teluguTitle: 'జ్ఞాన కర్మ సన్యాస యోగం', versesCount: 42, summary: 'Wisdom illuminating action and timeless Dharma.' },
  { chapter: 5, sanskritName: 'कर्मसंन्यासयोगः', title: 'Karma Sanyasa Yoga', teluguTitle: 'కర్మ సన్యాస యోగం', versesCount: 29, summary: 'Inner renunciation united with dedicated action.' },
  { chapter: 6, sanskritName: 'आत्मसंयमयोगः', title: 'Dhyana Yoga', teluguTitle: 'ధ్యాన యోగం', versesCount: 47, summary: 'Self-mastery, meditation, and befriending the mind.' },
  { chapter: 7, sanskritName: 'ज्ञानविज्ञानयोगः', title: 'Jnana Vijnana Yoga', teluguTitle: 'జ్ఞాన విజ్ఞాన యోగం', versesCount: 30, summary: 'Direct realization of the Divine pervading nature.' },
  { chapter: 8, sanskritName: 'अक्षरब्रह्मयोगः', title: 'Akshara Brahma Yoga', teluguTitle: 'అక్షర బ్రహ్మ యోగం', versesCount: 28, summary: 'The imperishable Reality and steadfast remembrance.' },
  { chapter: 9, sanskritName: 'राजविद्याराजगुह्ययोगः', title: 'Raja Vidya Raja Guhya Yoga', teluguTitle: 'రాజవిద్యా రాజగుహ్య యోగం', versesCount: 34, summary: 'Sovereign knowledge and loving devotion.' },
  { chapter: 10, sanskritName: 'विभूतियोगः', title: 'Vibhuti Yoga', teluguTitle: 'విభూతి యోగం', versesCount: 42, summary: 'Manifestations of excellence throughout the cosmos.' },
  { chapter: 11, sanskritName: 'विश्वरूपदर्शनयोगः', title: 'Vishvarupa Darshana Yoga', teluguTitle: 'విశ్వరూప దర్శన యోగం', versesCount: 55, summary: 'Vision of the cosmic form encompassing all existence.' },
  { chapter: 12, sanskritName: 'भक्तियोगः', title: 'Bhakti Yoga', teluguTitle: 'భక్తి యోగం', versesCount: 20, summary: 'The path of loving devotion and gentle compassion.' },
  { chapter: 13, sanskritName: 'क्षेत्रक्षेत्रज्ञविभागयोगः', title: 'Kshetra Kshetrajna Vibhaga Yoga', teluguTitle: 'క్షేత్ర క్షేత్రజ్ఞ విభాగ యోగం', versesCount: 35, summary: 'Distinguishing the field of matter from its conscious knower.' },
  { chapter: 14, sanskritName: 'गुणत्रयविभागयोगः', title: 'Gunatraya Vibhaga Yoga', teluguTitle: 'గుణత్రయ విభాగ యోగం', versesCount: 27, summary: 'Understanding Sattva, Rajas, and Tamas.' },
  { chapter: 15, sanskritName: 'पुरुषोत्तमयोगः', title: 'Purushottama Yoga', teluguTitle: 'పురుషోత్తమ యోగం', versesCount: 20, summary: 'The inverted Ashvattha tree and the Supreme Person.' },
  { chapter: 16, sanskritName: 'दैवासुरसम्पद्विभागयोगः', title: 'Daivasura Sampad Vibhaga Yoga', teluguTitle: 'దైవాసుర సంపద్విభాగ యోగం', versesCount: 24, summary: 'Cultivating noble clarity over destructive impulse.' },
  { chapter: 17, sanskritName: 'श्रद्धात्रयविभागयोगः', title: 'Shraddhatraya Vibhaga Yoga', teluguTitle: 'శ్రద్ధాత్రయ విభాగ యోగం', versesCount: 28, summary: 'How faith, nourishment, and charity reflect inner nature.' },
  { chapter: 18, sanskritName: 'मोक्षसंन्यासयोगः', title: 'Moksha Sanyasa Yoga', teluguTitle: 'మోక్ష సన్యాస యోగం', versesCount: 78, summary: 'Synthesis of all teachings and freedom through Dharma.' },
];

export const MAHABHARATA_PARVAS_META: ParvaMeta[] = [
  { book: 1, title: '01. Adi Parva', sanskritTitle: 'आदिपर्व', teluguTitle: 'ఆదిపర్వం', summary: 'Origins of the Bharata lineage, childhood, and foundational legends.' },
  { book: 2, title: '02. Sabha Parva', sanskritTitle: 'सभापर्व', teluguTitle: 'సభాపర్వం', summary: 'The imperial assembly, the dice game, and exile.' },
  { book: 3, title: '03. Vana Parva', sanskritTitle: 'वनपर्व', teluguTitle: 'వనపర్వం', summary: 'Twelve years in the forest, dialogues with sages, and Yaksha Prashna.' },
  { book: 4, title: '04. Virata Parva', sanskritTitle: 'विराटपर्व', teluguTitle: 'విరాటపర్వం', summary: 'The thirteenth year spent incognito in King Virata’s court.' },
  { book: 5, title: '05. Udyoga Parva', sanskritTitle: 'उद्योगपर्व', teluguTitle: 'ఉద్యోగపర్వం', summary: 'Peace embassies, Vidura Niti, and preparations at Kurukshetra.' },
  { book: 6, title: '06. Bhishma Parva', sanskritTitle: 'भीष्मपर्व', teluguTitle: 'భీష్మపర్వం', summary: 'Contains the Bhagavad Gita and the opening ten days of war.' },
  { book: 7, title: '07. Drona Parva', sanskritTitle: 'द्रोणपर्व', teluguTitle: 'ద్రోణపర్వం', summary: 'Dronacharya’s command and intense ethical dilemmas of war.' },
  { book: 8, title: '08. Karna Parva', sanskritTitle: 'कर्णपर्व', teluguTitle: 'కర్ణపర్వం', summary: 'Karna’s leadership, heroism, and tragic destiny.' },
  { book: 9, title: '09. Shalya Parva', sanskritTitle: 'शल्यपर्व', teluguTitle: 'శల్యపర్వం', summary: 'Final day of battle and Balarama’s pilgrimage.' },
  { book: 10, title: '10. Sauptika Parva', sanskritTitle: 'सौप्तिकपर्व', teluguTitle: 'సౌప్తికపర్వం', summary: 'Night raid and sorrowful reckoning after battle.' },
  { book: 11, title: '11. Stri Parva', sanskritTitle: 'स्त्रीपर्व', teluguTitle: 'స్త్రీపర్వం', summary: 'Lament of Gandhari and the women mourning the fallen.' },
  { book: 12, title: '12. Shanti Parva', sanskritTitle: 'शान्तिपर्व', teluguTitle: 'శాంతిపర్వం', summary: 'Bhishma’s vast discourse on statecraft, ethics, and Moksha.' },
  { book: 13, title: '13. Anushasana Parva', sanskritTitle: 'अनुशासनपर्व', teluguTitle: 'అనుశాసనపర్వం', summary: 'Final moral instructions, charity, and Vishnusahasranama.' },
  { book: 14, title: '14. Ashvamedhika Parva', sanskritTitle: 'आश्वमेधिकपर्व', teluguTitle: 'ఆశ్వమేధికపర్వం', summary: 'Anugita teachings and Yudhishthira’s rule.' },
  { book: 15, title: '15. Ashramavasika Parva', sanskritTitle: 'आश्रमवासिकपर्व', teluguTitle: 'ఆశ్రమవాసికపర్వం', summary: 'Retirement of the elders to the forest hermitage.' },
  { book: 16, title: '16. Mausala Parva', sanskritTitle: 'मौसलपर्व', teluguTitle: 'మౌసలపర్వం', summary: 'Passing of the Yadavas and Sri Krishna’s departure.' },
  { book: 17, title: '17. Mahaprasthanika Parva', sanskritTitle: 'महाप्रस्थानिकपर्व', teluguTitle: 'మహాప్రస్థానికపర్వం', summary: 'The Pandavas’ final Himalayan ascent.' },
  { book: 18, title: '18. Svargarohana Parva', sanskritTitle: 'स्वर्गारोहणपर्व', teluguTitle: 'స్వర్గారోహణపర్వం', summary: 'Yudhishthira’s final test of compassion and arrival in heaven.' },
];

export const RAMAYANA_KANDAS_META: KandaMeta[] = [
  { kanda: 1, slug: '1_balakanda', title: '01. Bala Kanda', sanskritTitle: 'बालकाण्डम्', teluguTitle: 'బాలకాండ', summary: 'Birth of Rama, Vishwamitra’s hermitage, and marriage in Mithila.' },
  { kanda: 2, slug: '2_ayodhyakanda', title: '02. Ayodhya Kanda', sanskritTitle: 'अयोध्याकाण्डम्', teluguTitle: 'అయోధ్యకాండ', summary: 'Exile, Bharata’s devotion, and Rama’s teachings on truth.' },
  { kanda: 3, slug: '3_aranyakanda', title: '03. Aranya Kanda', sanskritTitle: 'अरण्यकाण्डम्', teluguTitle: 'అరణ్యకాండ', summary: 'Forest years, sages of Dandakaranya, and abduction of Sita.' },
  { kanda: 4, slug: '4_kishkindhakanda', title: '04. Kishkindha Kanda', sanskritTitle: 'किष्किन्धाकाण्डम्', teluguTitle: 'కిష్కింధకాండ', summary: 'Alliance with Sugriva, Hanuman, and the search across the south.' },
  { kanda: 5, slug: '5_sundarakanda', title: '05. Sundara Kanda', sanskritTitle: 'सुन्दरकाण्डम्', teluguTitle: 'సుందరకాండ', summary: 'Hanuman’s leap across the ocean and message of hope to Sita.' },
  { kanda: 6, slug: '6_yudhhakanda', title: '06. Yuddha Kanda', sanskritTitle: 'युद्धकाण्डम्', teluguTitle: 'యుద్ధకాండ', summary: 'Vibhishana’s refuge, the bridge to Lanka, and triumph of Dharma.' },
  { kanda: 7, slug: '7_uttarakanda', title: '07. Uttara Kanda', sanskritTitle: 'उत्तरकाण्डम्', teluguTitle: 'ఉత్తరకాండ', summary: 'Rama Rajya, Lava and Kusha’s recitation, and concluding verses.' },
];

export const UPANISHADS_META: UpanishadMeta[] = [
  { id: 'isavasya', title: 'Isha Upanishad', sanskritTitle: 'ईशावास्योपनिषत्', teluguTitle: 'ఈశావాస్యోపనిషత్తు', veda: 'Shukla Yajurveda', editionFolder: 'isavasya/isavasya-upanishad-sankara-bhashya', summary: 'Sacredness of all existence and living through non-greed.' },
  { id: 'kena', title: 'Kena Upanishad', sanskritTitle: 'केनोपनिषत्', teluguTitle: 'కేనోపనిషత్తు', veda: 'Samaveda', editionFolder: 'kena/kena-upanishad', summary: 'What impels the mind, breath, and senses to perceive?' },
  { id: 'katha', title: 'Katha Upanishad', sanskritTitle: 'कठोपनिषत्', teluguTitle: 'కఠోపనిషత్తు', veda: 'Krishna Yajurveda', editionFolder: 'katha/katha-upanishad', summary: 'Young Nachiketa’s fearless inquiry with Yama on immortality.' },
  { id: 'prashna', title: 'Prashna Upanishad', sanskritTitle: 'प्रश्नोपनिषत्', teluguTitle: 'ప్రశ్నోపనిషత్తు', veda: 'Atharvaveda', editionFolder: 'prashna/prashna-upanishad', summary: 'Six seekers question Sage Pippalada on life, prana, and awareness.' },
  { id: 'mundaka', title: 'Mundaka Upanishad', sanskritTitle: 'मुण्डकोपनिषत्', teluguTitle: 'ముండకోపనిషత్తు', veda: 'Atharvaveda', editionFolder: 'mundaka/mundaka-upanishad', summary: 'Higher vs. lower knowledge and "Satyameva Jayate".' },
  { id: 'mandukya', title: 'Mandukya Upanishad', sanskritTitle: 'माण्डूक्योपनिषत्', teluguTitle: 'మాండూక్యోపనిషత్తు', veda: 'Atharvaveda', editionFolder: 'mandukya/mandukya-upanishad-sankara-bhashya', summary: 'The four states of consciousness and the meaning of Om.' },
  { id: 'taittiriya', title: 'Taittiriya Upanishad', sanskritTitle: 'तैत्तिरीयोपनिषत्', teluguTitle: 'తైత్తిరీయోపనిషత్తు', veda: 'Krishna Yajurveda', editionFolder: 'taittiriya/taittiriya-upanishad', summary: 'Five sheaths of personality, ethical convocation, and bliss.' },
  { id: 'aitareya', title: 'Aitareya Upanishad', sanskritTitle: 'ऐतरेयोपनिषत्', teluguTitle: 'ఐతరేయోపనిషత్తు', veda: 'Rigveda', editionFolder: 'aitareya/aitareya-upanishad', summary: 'Consciousness as the foundation of creation (Prajnanam Brahma).' },
  { id: 'chandogya', title: 'Chandogya Upanishad', sanskritTitle: 'छान्दोग्योपनिषत्', teluguTitle: 'ఛాందోగ్యోపనిషత్తు', veda: 'Samaveda', editionFolder: 'chandogya/chhandogya-upanishad', summary: 'Uddalaka’s teaching to Svetaketu: "Tat Tvam Asi" (That Thou Art).' },
  { id: 'brihadaranyaka', title: 'Brihadaranyaka Upanishad', sanskritTitle: 'बृहदारण्यकोपनिषत्', teluguTitle: 'బృహదారణ్యకోపనిషత్తు', veda: 'Shukla Yajurveda', editionFolder: 'brihadaranyaka/brihadaranyaka-upanishad', summary: 'Yajnavalkya, Gargi, Maitreyi, and the Pavamana prayer.' },
  { id: 'svetasvatara', title: 'Svetasvatara Upanishad', sanskritTitle: 'श्वेताश्वतरोपनिषत्', teluguTitle: 'శ్వేతాశ్వతరోపనిషత్తు', veda: 'Krishna Yajurveda', editionFolder: 'svetasvatara/svetasvatara-upanishad', summary: 'Integration of meditation, devotion, and cosmic unity.' },
  { id: 'kaushitaki', title: 'Kaushitaki Upanishad', sanskritTitle: 'कौषीतक्युपनिषत्', teluguTitle: 'కౌషీతకి ఉపనిషత్తు', veda: 'Rigveda', editionFolder: 'kaushitaki/kaushitaki-upanishad', summary: 'Prana as consciousness and the journey of the awakened soul.' },
];

export const VEDAS_META: VedaCollectionMeta[] = [
  {
    id: 'rigveda',
    title: 'Rigveda Samhita',
    sanskritTitle: 'ऋग्वेदसंहिता',
    teluguTitle: 'ఋగ్వేద సంహిత',
    summary: 'All 10 Mandalas (1,028 Suktas) of foundational Vedic hymns.',
    sections: Array.from({ length: 10 }, (_, i) => ({
      id: String(i + 1),
      label: `Mandala ${i + 1}`,
      teluguLabel: `మండలం ${i + 1}`,
    })),
  },
  {
    id: 'yajurveda',
    title: 'Yajurveda (Vajasneyi)',
    sanskritTitle: 'यजुर्वेदः (वाजसनेयि संहिता)',
    teluguTitle: 'యజుర్వేదం (వాజసనేయి సంహిత)',
    summary: 'All 40 Adhyayas of Shukla Yajurveda Samhita including Isha Upanishad.',
    sections: Array.from({ length: 40 }, (_, i) => ({
      id: String(i + 1),
      label: `Adhyaya ${i + 1}`,
      teluguLabel: `అధ్యాయం ${i + 1}`,
    })),
  },
  {
    id: 'samaveda',
    title: 'Samaveda Samhita',
    sanskritTitle: 'सामवेदसंहिता',
    teluguTitle: 'సామవేద సంహిత',
    summary: 'Complete hymnal corpus organized by Books and Chapters.',
    sections: [
      { id: 'FIRST PART', label: 'Part I — Purvarchika', teluguLabel: 'ప్రథమ భాగం (పూర్వార్చిక)' },
      { id: 'SECOND PART', label: 'Part II — Uttararchika', teluguLabel: 'ద్వితీయ భాగం (ఉత్తరార్చిక)' },
    ],
  },
  {
    id: 'atharvaveda',
    title: 'Atharvaveda (Shaunaka)',
    sanskritTitle: 'अथर्ववेदः (शौनक संहिता)',
    teluguTitle: 'అథర్వవేదం (శౌనక సంహిత)',
    summary: 'All 20 Kandas including healing, wisdom, and Bhumi Sukta hymns.',
    sections: Array.from({ length: 20 }, (_, i) => ({
      id: String(i + 1),
      label: `Kanda ${i + 1}`,
      teluguLabel: `కాండం ${i + 1}`,
    })),
  },
];
