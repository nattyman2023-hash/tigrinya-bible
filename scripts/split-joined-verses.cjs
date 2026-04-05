/**
 * split-joined-verses.cjs
 *
 * Downloads the KJV Bible JSON (public domain) to get accurate verse boundaries,
 * then uses Gemini to split joined Tigrinya verses using the English verse texts
 * as reference points for where each verse starts/ends.
 *
 * No API key needed for the Bible data — KJV is public domain.
 * Gemini is used only to split the Tigrinya text given English reference.
 *
 * Usage: node scripts/split-joined-verses.cjs YOUR_GEMINI_API_KEY
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.argv[2];
if (!GEMINI_API_KEY) {
  console.error('Usage: node scripts/split-joined-verses.cjs YOUR_GEMINI_API_KEY');
  process.exit(1);
}

const DATA_PATH = path.join(__dirname, '../public/bibleText.json');
const KJV_PATH = path.join(__dirname, '../scripts/kjv.json');

// KJV from scrollmapper — public domain
const KJV_URL = 'https://raw.githubusercontent.com/scrollmapper/bible_databases/master/json/t_kjv.json';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest)) { resolve(); return; }
    console.log('Downloading KJV Bible data...');
    const file = fs.createWriteStream(dest);
    https.get(url, res => {
      if (res.statusCode === 302 || res.statusCode === 301) {
        file.close();
        fs.unlinkSync(dest);
        downloadFile(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(); });
    }).on('error', err => { fs.unlinkSync(dest); reject(err); });
  });
}

// Build KJV lookup: { bookId: { chapter: { verseNo: text } } }
function buildKJVLookup(kjvData) {
  const lookup = {};
  // kjv.json format: array of { b, c, v, t } (book, chapter, verse, text)
  for (const row of kjvData) {
    const b = row.b, c = row.c, v = row.v, t = row.t;
    if (!lookup[b]) lookup[b] = {};
    if (!lookup[b][c]) lookup[b][c] = {};
    lookup[b][c][v] = t;
  }
  return lookup;
}

async function splitWithGemini(model, bookId, chapter, no, noEnd, tigrinyaText, englishVerses) {
  const engLines = englishVerses.map(([vn, txt]) => `v${vn}: "${txt}"`).join('\n');
  const count = noEnd - no + 1;

  const prompt = `A Tigrinya Bible passage covers verses ${no}-${noEnd} combined in one block of text.
Your job is to split the Tigrinya text into ${count} separate verse${count>1?'s':''}.

Here are the English KJV reference verses to help you identify where each verse begins and ends:
${engLines}

Combined Tigrinya text:
"${tigrinyaText}"

Return ONLY the split result, one verse per line, exactly like this:
${Array.from({length: count}, (_, i) => `${no+i}: [Tigrinya text for verse ${no+i}]`).join('\n')}

Keep the original Tigrinya wording. Do not translate. Just split.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const split = {};
    for (const line of text.split('\n')) {
      const m = line.match(/^(\d+)\s*:\s*(.+)$/);
      if (m) split[parseInt(m[1])] = m[2].trim();
    }
    return split;
  } catch (e) {
    return { error: e.message };
  }
}

async function main() {
  // Download KJV
  await downloadFile(KJV_URL, KJV_PATH);
  const kjvRaw = JSON.parse(fs.readFileSync(KJV_PATH, 'utf8'));
  const kjv = buildKJVLookup(kjvRaw);
  console.log('KJV loaded.');

  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  console.log('Loading bibleText.json...');
  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

  // Find all joined verses
  let totalJoined = 0;
  for (const chapters of Object.values(data.tigrinya))
    for (const verses of Object.values(chapters))
      for (const v of verses)
        if (v.noEnd > v.no) totalJoined++;

  console.log(`Found ${totalJoined} joined verses to split`);

  let done = 0, failed = 0;

  for (const [bookId, chapters] of Object.entries(data.tigrinya)) {
    for (const [ch, verses] of Object.entries(chapters)) {
      const newVerses = [];
      let modified = false;

      for (const v of verses) {
        if (!v.noEnd || v.noEnd <= v.no) {
          newVerses.push({ no: v.no, article: v.article });
          continue;
        }

        modified = true;
        const bid = parseInt(bookId), chNum = parseInt(ch);

        // Get English reference verses
        const engVerses = [];
        for (let vn = v.no; vn <= v.noEnd; vn++) {
          const eng = kjv[bid]?.[chNum]?.[vn];
          if (eng) engVerses.push([vn, eng]);
        }

        let split = {};
        if (engVerses.length > 0) {
          split = await splitWithGemini(model, bid, chNum, v.no, v.noEnd, v.article, engVerses);
          if (!split.error) {
            await new Promise(r => setTimeout(r, 4200)); // rate limit
          }
        }

        for (let vn = v.no; vn <= v.noEnd; vn++) {
          if (split[vn]) {
            newVerses.push({ no: vn, article: split[vn] });
            done++;
          } else {
            // Fallback: put full text on first verse, "(ተወከሱ ቀዳሞ ቁጽሪ ጥቕሲ)" on the rest
            newVerses.push({ no: vn, article: vn === v.no ? v.article : v.article });
            failed++;
          }
        }
      }

      if (modified) {
        newVerses.sort((a, b) => a.no - b.no);
        data.tigrinya[bookId][ch] = newVerses;
      }

      process.stdout.write(`\r  ${done} split, ${failed} fallbacks`);
    }
  }

  // Clean noEnd from all verses
  for (const chapters of Object.values(data.tigrinya))
    for (const verses of Object.values(chapters))
      for (const v of verses) delete v.noEnd;

  console.log('\nSaving...');
  fs.writeFileSync(DATA_PATH, JSON.stringify(data));
  console.log(`Done. ${done} split, ${failed} fallbacks (fallbacks use repeated text).`);
}

main().catch(e => { console.error(e); process.exit(1); });
