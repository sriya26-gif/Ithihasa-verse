// Deterministic Devanagari -> Telugu Script and Devanagari -> IAST transliterator
// Covers standard Sanskrit, Epic, Upanishadic, and Vedic Devanagari text.

const DEVANAGARI_VOWELS_TELUGU: Record<string, string> = {
  'अ': 'అ',
  'आ': 'ఆ',
  'इ': 'ఇ',
  'ई': 'ఈ',
  'उ': 'ఉ',
  'ऊ': 'ఊ',
  'ऋ': 'ఋ',
  'ॠ': 'ౠ',
  'ऌ': 'ఌ',
  'ॡ': 'ౡ',
  'ए': 'ఏ',
  'ऐ': 'ఐ',
  'ओ': 'ఓ',
  'औ': 'ఔ',
};

const DEVANAGARI_MATRAS_TELUGU: Record<string, string> = {
  'ा': 'ా',
  'ि': 'ి',
  'ी': 'ీ',
  'ु': 'ు',
  'ू': 'ూ',
  'ृ': 'ృ',
  'ॄ': 'ౄ',
  'ॢ': 'ౢ',
  'ॣ': 'ౣ',
  'े': 'ే',
  'ै': 'ై',
  'ो': 'ో',
  'ौ': 'ౌ',
  '्': '్',
};

const DEVANAGARI_CONSONANTS_TELUGU: Record<string, string> = {
  'क': 'క',
  'ख': 'ఖ',
  'ग': 'గ',
  'घ': 'ఘ',
  'ङ': 'ఙ',
  'च': 'చ',
  'छ': 'ఛ',
  'ज': 'జ',
  'झ': 'ఝ',
  'ञ': 'ఞ',
  'ट': 'ట',
  'ठ': 'ఠ',
  'ड': 'డ',
  'ढ': 'ఢ',
  'ण': 'ణ',
  'त': 'త',
  'थ': 'థ',
  'द': 'ద',
  'ध': 'ధ',
  'न': 'న',
  'प': 'ప',
  'फ': 'ఫ',
  'ब': 'బ',
  'भ': 'భ',
  'म': 'మ',
  'य': 'య',
  'र': 'ర',
  'ऱ': 'ఱ',
  'ल': 'ల',
  'ळ': 'ళ',
  'व': 'వ',
  'श': 'శ',
  'ष': 'ష',
  'स': 'స',
  'ह': 'హ',
};

const DEVANAGARI_MISC_TELUGU: Record<string, string> = {
  'ं': 'ం',
  'ँ': 'ం',
  'ः': 'ః',
  'ऽ': 'ఽ',
  'ॐ': 'ఓం',
  '।': '|',
  '॥': '||',
  '०': '0',
  '१': '1',
  '२': '2',
  '३': '3',
  '४': '4',
  '५': '5',
  '६': '6',
  '७': '7',
  '८': '8',
  '९': '9',
};

const DEVANAGARI_VOWELS_IAST: Record<string, string> = {
  'अ': 'a',
  'आ': 'ā',
  'इ': 'i',
  'ई': 'ī',
  'उ': 'u',
  'ऊ': 'ū',
  'ऋ': 'ṛ',
  'ॠ': 'ṝ',
  'ऌ': 'ḷ',
  'ॡ': 'ḹ',
  'ए': 'e',
  'ऐ': 'ai',
  'ओ': 'o',
  'औ': 'au',
};

const DEVANAGARI_MATRAS_IAST: Record<string, string> = {
  'ा': 'ā',
  'ि': 'i',
  'ी': 'ī',
  'ु': 'u',
  'ू': 'ū',
  'ृ': 'ṛ',
  'ॄ': 'ṝ',
  'ॢ': 'ḷ',
  'ॣ': 'ḹ',
  'े': 'e',
  'ै': 'ai',
  'ो': 'o',
  'ौ': 'au',
};

const DEVANAGARI_CONSONANTS_IAST: Record<string, string> = {
  'क': 'k',
  'ख': 'kh',
  'ग': 'g',
  'घ': 'gh',
  'ङ': 'ṅ',
  'च': 'c',
  'छ': 'ch',
  'ज': 'j',
  'झ': 'jh',
  'ञ': 'ñ',
  'ट': 'ṭ',
  'ठ': 'ṭh',
  'ड': 'ḍ',
  'ढ': 'ḍh',
  'ण': 'ṇ',
  'त': 't',
  'थ': 'th',
  'द': 'd',
  'ध': 'dh',
  'न': 'n',
  'प': 'p',
  'फ': 'ph',
  'ब': 'b',
  'भ': 'bh',
  'म': 'm',
  'य': 'y',
  'र': 'r',
  'ऱ': 'r',
  'ल': 'l',
  'ळ': 'ḷ',
  'व': 'v',
  'श': 'ś',
  'ष': 'ṣ',
  'स': 's',
  'ह': 'h',
};

// Strip Vedic pitch marks (udatta/anudatta/svarita) for clean display/audio when needed
export function stripVedicAccents(text: string): string {
  return text.replace(/[\u0951-\u0954\u1CD0-\u1CFF]/g, '');
}

export function devanagariToTelugu(input: string): string {
  const clean = stripVedicAccents(input);
  let out = '';
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (DEVANAGARI_VOWELS_TELUGU[ch]) {
      out += DEVANAGARI_VOWELS_TELUGU[ch];
    } else if (DEVANAGARI_CONSONANTS_TELUGU[ch]) {
      out += DEVANAGARI_CONSONANTS_TELUGU[ch];
    } else if (DEVANAGARI_MATRAS_TELUGU[ch]) {
      out += DEVANAGARI_MATRAS_TELUGU[ch];
    } else if (DEVANAGARI_MISC_TELUGU[ch]) {
      out += DEVANAGARI_MISC_TELUGU[ch];
    } else {
      out += ch;
    }
  }
  return out;
}

export function devanagariToIast(input: string): string {
  const clean = stripVedicAccents(input);
  let out = '';
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (DEVANAGARI_CONSONANTS_IAST[ch]) {
      const base = DEVANAGARI_CONSONANTS_IAST[ch];
      const next = clean[i + 1];
      if (next === '्') {
        out += base;
        i += 1; // consume virama
      } else if (next && DEVANAGARI_MATRAS_IAST[next]) {
        out += base + DEVANAGARI_MATRAS_IAST[next];
        i += 1; // consume matra
      } else {
        out += base + 'a';
      }
    } else if (DEVANAGARI_VOWELS_IAST[ch]) {
      out += DEVANAGARI_VOWELS_IAST[ch];
    } else if (ch === 'ं' || ch === 'ँ') {
      out += 'ṁ';
    } else if (ch === 'ः') {
      out += 'ḥ';
    } else if (ch === 'ऽ') {
      out += '’';
    } else if (ch === 'ॐ') {
      out += 'oṁ';
    } else if (ch === '।') {
      out += '|';
    } else if (ch === '॥') {
      out += '||';
    } else if (DEVANAGARI_MISC_TELUGU[ch]) {
      out += DEVANAGARI_MISC_TELUGU[ch];
    } else {
      out += ch;
    }
  }
  return out;
}

export function extractSanskritWords(sanskritText: string): string[] {
  return stripVedicAccents(sanskritText)
    .replace(/[।॥|0-9०-९\-–—.,;!?()\[\]]+/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length > 0);
}
