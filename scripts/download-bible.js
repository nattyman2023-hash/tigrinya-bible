#!/usr/bin/env node
/**
 * Downloads all Tigrinya and English Bible chapters from bible.geezexperience.com
 * and saves them to src/data/bibleText.json
 *
 * Run: node scripts/download-bible.js
 */

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const API_BASE = 'https://bible.geezexperience.com/server/list_api.php';

const BOOKS = [
  { id: 1, chapters: 50 }, { id: 2, chapters: 40 }, { id: 3, chapters: 27 },
  { id: 4, chapters: 36 }, { id: 5, chapters: 34 }, { id: 6, chapters: 24 },
  { id: 7, chapters: 21 }, { id: 8, chapters: 4 },  { id: 9, chapters: 31 },
  { id: 10, chapters: 24 }, { id: 11, chapters: 22 }, { id: 12, chapters: 25 },
  { id: 13, chapters: 29 }, { id: 14, chapters: 36 }, { id: 15, chapters: 10 },
  { id: 16, chapters: 13 }, { id: 17, chapters: 10 }, { id: 18, chapters: 42 },
  { id: 19, chapters: 150 }, { id: 20, chapters: 31 }, { id: 21, chapters: 12 },
  { id: 22, chapters: 8 },  { id: 23, chapters: 66 }, { id: 24, chapters: 52 },
  { id: 25, chapters: 5 },  { id: 26, chapters: 48 }, { id: 27, chapters: 12 },
  { id: 28, chapters: 14 }, { id: 29, chapters: 3 },  { id: 30, chapters: 9 },
  { id: 31, chapters: 1 },  { id: 32, chapters: 4 },  { id: 33, chapters: 7 },
  { id: 34, chapters: 3 },  { id: 35, chapters: 3 },  { id: 36, chapters: 3 },
  { id: 37, chapters: 2 },  { id: 38, chapters: 14 }, { id: 39, chapters: 4 },
  { id: 40, chapters: 28 }, { id: 41, chapters: 16 }, { id: 42, chapters: 24 },
  { id: 43, chapters: 21 }, { id: 44, chapters: 28 }, { id: 45, chapters: 16 },
  { id: 46, chapters: 16 }, { id: 47, chapters: 13 }, { id: 48, chapters: 6 },
  { id: 49, chapters: 6 },  { id: 50, chapters: 4 },  { id: 51, chapters: 4 },
  { id: 52, chapters: 5 },  { id: 53, chapters: 3 },  { id: 54, chapters: 6 },
  { id: 55, chapters: 4 },  { id: 56, chapters: 3 },  { id: 57, chapters: 1 },
  { id: 58, chapters: 13 }, { id: 59, chapters: 5 },  { id: 60, chapters: 5 },
  { id: 61, chapters: 3 },  { id: 62, chapters: 5 },  { id: 63, chapters: 1 },
  { id: 64, chapters: 1 },  { id: 65, chapters: 1 },  { id: 66, chapters: 22 },
];

const LANGUAGES = ['tigrinya', 'english'];

async function fetchChapter(language, bookId, chapter, retries = 3) {
  const url = `${API_BASE}?language=${language}&book=${bookId}&chapter=${chapter}`;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } catch (err) {
      if (attempt === retries) {
        console.warn(`  FAILED after ${retries} attempts: book=${bookId} ch=${chapter} lang=${language}: ${err.message}`);
        return [];
      }
      await new Promise(r => setTimeout(r, 1000 * attempt));
    }
  }
}

async function main() {
  const totalChapters = BOOKS.reduce((sum, b) => sum + b.chapters, 0);
  const totalRequests = totalChapters * LANGUAGES.length;
  console.log(`Downloading ${totalRequests} chapters (${totalChapters} chapters × ${LANGUAGES.length} languages)...`);

  // Structure: { tigrinya: { "1": { "1": [...verses] } }, english: { ... } }
  const bibleText = { tigrinya: {}, english: {} };

  let done = 0;
  for (const { id: bookId, chapters } of BOOKS) {
    for (const language of LANGUAGES) {
      bibleText[language][bookId] = {};
      for (let ch = 1; ch <= chapters; ch++) {
        const verses = await fetchChapter(language, bookId, ch);
        bibleText[language][bookId][ch] = verses;
        done++;
        if (done % 50 === 0 || done === totalRequests) {
          const pct = Math.round((done / totalRequests) * 100);
          process.stdout.write(`\r  Progress: ${done}/${totalRequests} (${pct}%)`);
        }
        // Small delay to be polite to the server
        await new Promise(r => setTimeout(r, 150));
      }
    }
  }

  console.log('\nSaving...');
  const outDir = join(__dirname, '../public');
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, 'bibleText.json');
  writeFileSync(outPath, JSON.stringify(bibleText, null, 0), 'utf8');
  console.log(`Done! Saved to ${outPath}`);

  // Print size
  const bytes = Buffer.byteLength(JSON.stringify(bibleText));
  console.log(`File size: ${(bytes / 1024 / 1024).toFixed(1)} MB`);
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
