import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DHARMIC_RAW = 'https://raw.githubusercontent.com/bhavykhatri/DharmicData/main';
const GITA_API = 'https://vedicscriptures.github.io';
const GRANTHA_RAW =
  'https://raw.githubusercontent.com/manivaradarajan/grantha-explorer/main/public/data/library/upanishads';

const RAMAYANA_SLUGS: Record<number, string> = {
  1: '1_balakanda',
  2: '2_ayodhyakanda',
  3: '3_aranyakanda',
  4: '4_kishkindhakanda',
  5: '5_sundarakanda',
  6: '6_yudhhakanda',
  7: '7_uttarakanda',
};

const UPANISHAD_EDITIONS: Record<string, string> = {
  isavasya: 'isavasya/isavasya-upanishad-sankara-bhashya',
  kena: 'kena/kena-upanishad',
  katha: 'katha/katha-upanishad',
  prashna: 'prashna/prashna-upanishad',
  mundaka: 'mundaka/mundaka-upanishad',
  mandukya: 'mandukya/mandukya-upanishad-sankara-bhashya',
  taittiriya: 'taittiriya/taittiriya-upanishad',
  aitareya: 'aitareya/aitareya-upanishad',
  chandogya: 'chandogya/chhandogya-upanishad',
  brihadaranyaka: 'brihadaranyaka/brihadaranyaka-upanishad',
  svetasvatara: 'svetasvatara/svetasvatara-upanishad',
  kaushitaki: 'kaushitaki/kaushitaki-upanishad',
};

const cache = new Map<string, unknown>();

async function fetchJsonCached<T>(url: string): Promise<T> {
  if (cache.has(url)) {
    return cache.get(url) as T;
  }
  const response = await fetch(url, {
    headers: { 'User-Agent': 'IthihasaVerse-DigitalLibrary/1.0' },
  });
  if (!response.ok) {
    throw new Error(`Upstream HTTP ${response.status} for ${url}`);
  }
  const data = (await response.json()) as T;
  cache.set(url, data);
  return data;
}

function splitVedicSuktaText(rawText: string): { header: string; mantras: { number: string; text: string }[] } {
  const lines = rawText.split('\n').map((l) => l.trimEnd());
  const firstLine = lines[0]?.trim() ?? '';
  // Rigveda/Atharvaveda headers end with 。 or । without a verse terminator ।।N।।
  const firstLineIsMantra = /(?:॥|।।)\s*[०-९0-9]+\s*(?:॥|।।)/.test(firstLine);
  const header = firstLineIsMantra ? '' : firstLine;
  const body = (firstLineIsMantra ? rawText : lines.slice(1).join('\n')).trim();

  const delimiter = /(?<=(?:॥|।।)\s*[०-९0-9]+\s*(?:॥|।।))\s*/g;
  const blocks = body
    .split(delimiter)
    .map((b) => b.trim())
    .filter(Boolean);

  if (blocks.length <= 1) {
    return {
      header,
      mantras: [{ number: '1', text: body || rawText.trim() }],
    };
  }

  const mantras = blocks.map((block, idx) => {
    const match = block.match(/(?:॥|।।)\s*([०-९0-9]+)\s*(?:॥|।।)\s*$/);
    const num = match ? match[1] : String(idx + 1);
    return { number: num, text: block };
  });

  return { header, mantras };
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // 1. Bhagavad Gita: Complete 18 Chapters, 700 Shlokas
  app.get('/api/archive/gita/:chapter', async (req, res) => {
    try {
      const ch = Number(req.params.chapter);
      if (!Number.isInteger(ch) || ch < 1 || ch > 18) {
        res.status(400).json({ error: 'Chapter must be between 1 and 18' });
        return;
      }
      const url = `${DHARMIC_RAW}/SrimadBhagvadGita/bhagavad_gita_chapter_${ch}.json`;
      const data = await fetchJsonCached<{
        BhagavadGitaChapter: Array<{
          chapter: number;
          verse: number;
          text: string;
          commentaries?: Record<string, string>;
        }>;
      }>(url);

      const verses = (data.BhagavadGitaChapter || []).map((v) => ({
        chapter: v.chapter,
        verse: v.verse,
        text: v.text,
        commentaries: v.commentaries || {},
      }));

      res.json({ chapter: ch, totalVerses: verses.length, verses });
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Gita chapter' });
    }
  });

  // Detailed multi-scholar Bhagavad Gita shloka lookup (Adi Shankara, Ramanuja, Madhva, Sivananda, etc.)
  app.get('/api/archive/gita/:chapter/:verse', async (req, res) => {
    try {
      const ch = Number(req.params.chapter);
      const sl = Number(req.params.verse);
      if (!Number.isInteger(ch) || ch < 1 || ch > 18 || !Number.isInteger(sl) || sl < 1) {
        res.status(400).json({ error: 'Invalid chapter or verse number' });
        return;
      }
      const url = `${GITA_API}/slok/${ch}/${sl}`;
      const detail = await fetchJsonCached<Record<string, unknown>>(url);
      res.json(detail);
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Gita verse details' });
    }
  });

  // 2. Mahabharata: Complete 18 Parvas, all Adhyayas & Shlokas
  app.get('/api/archive/mahabharata/:parva', async (req, res) => {
    try {
      const parva = Number(req.params.parva);
      if (!Number.isInteger(parva) || parva < 1 || parva > 18) {
        res.status(400).json({ error: 'Parva must be between 1 and 18' });
        return;
      }
      const url = `${DHARMIC_RAW}/Mahabharata/mahabharata_book_${parva}.json`;
      const raw = await fetchJsonCached<
        Array<{ book: number; chapter: number; shloka: number; text: string }>
      >(url);

      const chapterMap = new Map<number, Array<{ chapter: number; shloka: number; text: string }>>();
      for (const item of raw) {
        const list = chapterMap.get(item.chapter) || [];
        list.push({ chapter: item.chapter, shloka: item.shloka, text: item.text });
        chapterMap.set(item.chapter, list);
      }

      const chapters = Array.from(chapterMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([chapter, list]) => ({ chapter, count: list.length }));

      const requestedChapter = Number(req.query.chapter) || chapters[0]?.chapter || 1;
      const verses = chapterMap.get(requestedChapter) || [];

      res.json({
        parva,
        totalShlokasInParva: raw.length,
        chapters,
        activeChapter: requestedChapter,
        verses,
      });
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Mahabharata Parva' });
    }
  });

  // 3. Valmiki Ramayana: Complete 7 Kandas, all Sargas & Shlokas
  app.get('/api/archive/ramayana/:kanda', async (req, res) => {
    try {
      const kanda = Number(req.params.kanda);
      const slug = RAMAYANA_SLUGS[kanda];
      if (!slug) {
        res.status(400).json({ error: 'Kanda must be between 1 and 7' });
        return;
      }
      const url = `${DHARMIC_RAW}/ValmikiRamayana/${slug}.json`;
      const raw = await fetchJsonCached<
        Array<{
          kaanda: string;
          sarg: number;
          shloka: number;
          text: string;
          translation?: string;
          word_meanings?: string;
        }>
      >(url);

      const sargaMap = new Map<
        number,
        Array<{ sarg: number; shloka: number; text: string; translation?: string; word_meanings?: string }>
      >();
      for (const item of raw) {
        const list = sargaMap.get(item.sarg) || [];
        list.push({
          sarg: item.sarg,
          shloka: item.shloka,
          text: item.text,
          translation: item.translation,
          word_meanings: item.word_meanings,
        });
        sargaMap.set(item.sarg, list);
      }

      const sargas = Array.from(sargaMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([sarg, list]) => ({ sarg, count: list.length }));

      const requestedSarg = Number(req.query.sarg) || sargas[0]?.sarg || 1;
      const verses = sargaMap.get(requestedSarg) || [];

      res.json({
        kanda,
        totalShlokasInKanda: raw.length,
        sargas,
        activeSarg: requestedSarg,
        verses,
      });
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Ramayana Kanda' });
    }
  });

  // 4. Principal Upanishads: Complete Parts & Mantras + Commentaries
  app.get('/api/archive/upanishads/:id', async (req, res) => {
    try {
      const id = req.params.id;
      const folder = UPANISHAD_EDITIONS[id];
      if (!folder) {
        res.status(400).json({ error: 'Unknown Upanishad identifier' });
        return;
      }
      const envUrl = `${GRANTHA_RAW}/${folder}/envelope.json`;
      const env = await fetchJsonCached<{
        parts?: Array<{ file: string; first_ref?: string }>;
      }>(envUrl);

      const partsMeta = env.parts && env.parts.length > 0 ? env.parts : [{ file: 'part1.json', first_ref: '1' }];
      const requestedPartIdx = Math.max(
        0,
        Math.min(partsMeta.length - 1, Number(req.query.part || 1) - 1)
      );

      const partFile = partsMeta[requestedPartIdx].file;
      const partUrl = `${GRANTHA_RAW}/${folder}/${partFile}`;
      const partData = await fetchJsonCached<{
        part_num?: number;
        prefatory_material?: Array<{
          ref?: string;
          label?: { devanagari?: string };
          content?: { sanskrit?: { devanagari?: string; roman?: string }; english?: string };
        }>;
        passages?: Array<{
          ref?: string;
          kind?: string;
          content?: { sanskrit?: { devanagari?: string; roman?: string }; english?: string };
        }>;
        commentary?: {
          commentary_title?: string;
          commentator?: { devanagari?: string; roman?: string };
          passages?: Array<{
            ref?: string;
            content?: { sanskrit?: { devanagari?: string }; english?: string };
          }>;
        };
      }>(partUrl);

      const commentaryByRef = new Map<string, { sanskrit?: string; english?: string }>();
      if (partData.commentary?.passages) {
        for (const cp of partData.commentary.passages) {
          if (cp.ref) {
            commentaryByRef.set(cp.ref, {
              sanskrit: cp.content?.sanskrit?.devanagari,
              english: cp.content?.english,
            });
          }
        }
      }

      const prefatory = (partData.prefatory_material || []).map((p, idx) => ({
        ref: p.ref || `0.${idx + 1}`,
        kind: p.label?.devanagari || 'Shanti Mantra',
        sanskrit: p.content?.sanskrit?.devanagari || '',
        iast: p.content?.sanskrit?.roman || '',
        english: p.content?.english || '',
        commentary: undefined as { commentator?: string; sanskrit?: string; english?: string } | undefined,
      }));

      const mainPassages = (partData.passages || []).map((p, idx) => {
        const ref = p.ref || String(idx + 1);
        const comm = commentaryByRef.get(ref);
        return {
          ref,
          kind: p.kind || 'Mantra',
          sanskrit: p.content?.sanskrit?.devanagari || '',
          iast: p.content?.sanskrit?.roman || '',
          english: p.content?.english || '',
          commentary: comm
            ? {
                commentator:
                  partData.commentary?.commentator?.roman ||
                  partData.commentary?.commentary_title ||
                  'Classical Bhashya',
                sanskrit: comm.sanskrit,
                english: comm.english,
              }
            : undefined,
        };
      });

      res.json({
        id,
        totalParts: partsMeta.length,
        activePart: requestedPartIdx + 1,
        parts: partsMeta.map((p, i) => ({
          part: i + 1,
          label: p.first_ref ? `Section ${i + 1} (${p.first_ref})` : `Section ${i + 1}`,
        })),
        passages: [...prefatory, ...mainPassages],
      });
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Upanishad' });
    }
  });

  // 5. The Four Vedas: Rigveda (10 Mandalas), Yajurveda (40 Adhyayas), Samaveda, Atharvaveda (20 Kandas)
  app.get('/api/archive/vedas/:veda/:section', async (req, res) => {
    try {
      const { veda, section } = req.params;

      if (veda === 'rigveda') {
        const mandala = Number(section);
        if (!Number.isInteger(mandala) || mandala < 1 || mandala > 10) {
          res.status(400).json({ error: 'Mandala must be 1..10' });
          return;
        }
        const raw = await fetchJsonCached<Array<{ mandala: number; sukta: number; text: string }>>(
          `${DHARMIC_RAW}/Rigveda/rigveda_mandala_${mandala}.json`
        );
        const suktas = raw.map((item) => ({
          id: String(item.sukta),
          label: `Sukta ${item.sukta}`,
        }));
        const activeSuktaId = String(req.query.sub || suktas[0]?.id || '1');
        const target = raw.find((item) => String(item.sukta) === activeSuktaId) || raw[0];
        const parsed = target ? splitVedicSuktaText(target.text) : { header: '', mantras: [] };

        res.json({
          veda,
          section,
          subSections: suktas,
          activeSubSection: activeSuktaId,
          header: parsed.header,
          verses: parsed.mantras.map((m) => ({
            ref: `${mandala}.${activeSuktaId}.${m.number}`,
            sanskrit: m.text,
            english: '',
          })),
        });
        return;
      }

      if (veda === 'yajurveda') {
        const adhyaya = Number(section);
        if (!Number.isInteger(adhyaya) || adhyaya < 1 || adhyaya > 40) {
          res.status(400).json({ error: 'Adhyaya must be 1..40' });
          return;
        }
        const raw = await fetchJsonCached<Array<{ adhyaya: number; text: string }>>(
          `${DHARMIC_RAW}/Yajurveda/vajasneyi_madhyadina_samhita.json`
        );
        const target = raw.find((item) => item.adhyaya === adhyaya) || raw[0];
        const parsed = target ? splitVedicSuktaText(target.text) : { header: '', mantras: [] };
        res.json({
          veda,
          section,
          subSections: [{ id: String(adhyaya), label: `Adhyaya ${adhyaya}` }],
          activeSubSection: String(adhyaya),
          header: parsed.header,
          verses: parsed.mantras.map((m) => ({
            ref: `${adhyaya}.${m.number}`,
            sanskrit: m.text,
            english: '',
          })),
        });
        return;
      }

      if (veda === 'samaveda') {
        const part = decodeURIComponent(section);
        const raw = await fetchJsonCached<{
          verses: Array<{
            id: string;
            part: string;
            book: string;
            chapter: string;
            section: string;
            hymn: number;
            deity: string;
            verse: number;
            text: string;
          }>;
        }>(`${DHARMIC_RAW}/Samaveda/Samaveda.json`);

        const filtered = raw.verses.filter((v) => v.part === part);
        const chapterKeys = Array.from(new Set(filtered.map((v) => `${v.book} · ${v.chapter}`)));
        const activeSub = String(req.query.sub || chapterKeys[0] || '');
        const subVerses = filtered.filter((v) => `${v.book} · ${v.chapter}` === activeSub);

        res.json({
          veda,
          section: part,
          subSections: chapterKeys.map((k) => ({ id: k, label: k })),
          activeSubSection: activeSub,
          header: `${part} — ${activeSub} (Ralph T.H. Griffith Translation)`,
          verses: subVerses.map((v) => ({
            ref: `${v.id} (Hymn ${v.hymn}.${v.verse} · ${v.deity})`,
            sanskrit: '',
            english: v.text,
          })),
        });
        return;
      }

      if (veda === 'atharvaveda') {
        const kaanda = Number(section);
        if (!Number.isInteger(kaanda) || kaanda < 1 || kaanda > 20) {
          res.status(400).json({ error: 'Kaanda must be 1..20' });
          return;
        }
        const raw = await fetchJsonCached<Array<{ kaanda: number; sukta: number; text: string }>>(
          `${DHARMIC_RAW}/AtharvaVeda/atharvaveda_kaanda_${kaanda}.json`
        );
        const suktas = raw.map((item) => ({
          id: String(item.sukta),
          label: `Sukta ${item.sukta}`,
        }));
        const activeSuktaId = String(req.query.sub || suktas[0]?.id || '1');
        const target = raw.find((item) => String(item.sukta) === activeSuktaId) || raw[0];
        const parsed = target ? splitVedicSuktaText(target.text) : { header: '', mantras: [] };

        res.json({
          veda,
          section,
          subSections: suktas,
          activeSubSection: activeSuktaId,
          header: parsed.header,
          verses: parsed.mantras.map((m) => ({
            ref: `${kaanda}.${activeSuktaId}.${m.number}`,
            sanskrit: m.text,
            english: '',
          })),
        });
        return;
      }

      res.status(400).json({ error: 'Unsupported Veda collection' });
    } catch (err) {
      res.status(502).json({ error: err instanceof Error ? err.message : 'Failed to load Veda section' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ithihasa Verse library server listening on port ${PORT}`);
  });
}

void startServer();
