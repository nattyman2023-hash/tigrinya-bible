/**
 * fill-joined-verses.cjs
 *
 * Finds all hyphenated/joined verses in public/bibleText.json (e.g. v17-18),
 * fetches the English text for each individual verse in the range,
 * translates them to Tigrinya using Gemini, and writes the result back.
 *
 * Usage:
 *   node scripts/fill-joined-verses.cjs YOUR_GEMINI_API_KEY
 */

const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const GEMINI_API_KEY = process.argv[2];
if (!GEMINI_API_KEY) {
  console.error('Usage: node scripts/fill-joined-verses.cjs YOUR_GEMINI_API_KEY');
  process.exit(1);
}

const DATA_PATH = path.join(__dirname, '../public/bibleText.json');

// English book names for display in prompts
const BOOK_ENGLISH = {
  1:'Genesis',2:'Exodus',3:'Leviticus',4:'Numbers',5:'Deuteronomy',
  6:'Joshua',7:'Judges',8:'Ruth',9:'1 Samuel',10:'2 Samuel',
  11:'1 Kings',12:'2 Kings',13:'1 Chronicles',14:'2 Chronicles',
  15:'Ezra',16:'Nehemiah',17:'Esther',18:'Job',19:'Psalms',
  20:'Proverbs',21:'Ecclesiastes',22:'Song of Solomon',23:'Isaiah',
  24:'Jeremiah',25:'Lamentations',26:'Ezekiel',27:'Daniel',
  28:'Hosea',29:'Joel',30:'Amos',31:'Obadiah',32:'Jonah',
  33:'Micah',34:'Nahum',35:'Habakkuk',36:'Zephaniah',37:'Haggai',
  38:'Zechariah',39:'Malachi',40:'Matthew',41:'Mark',42:'Luke',
  43:'John',44:'Acts',45:'Romans',46:'1 Corinthians',47:'2 Corinthians',
  48:'Galatians',49:'Ephesians',50:'Philippians',51:'Colossians',
  52:'1 Thessalonians',53:'2 Thessalonians',54:'1 Timothy',55:'2 Timothy',
  56:'Titus',57:'Philemon',58:'Hebrews',59:'James',60:'1 Peter',
  61:'2 Peter',62:'1 John',63:'2 John',64:'3 John',65:'Jude',66:'Revelation'
};

// Ask Gemini to split a joined Tigrinya verse range into individual verses
async function splitJoinedVerse(model, bookId, chapter, no, noEnd, joinedText) {
  const bookName = BOOK_ENGLISH[bookId];
  const count = noEnd - no + 1;
  const verseList = Array.from({ length: count }, (_, i) => no + i).join(', ');

  const prompt = `You are a Bible scholar. The following is a Tigrinya (ትግርኛ) Bible passage from ${bookName} chapter ${chapter}, verses ${no}-${noEnd}. The verses were combined into one block of text. Please split them into ${count} individual verses (${verseList}).

Combined text: "${joinedText}"

Return ONLY the split verses, one per line, in this exact format:
Verse ${no}: [text]
Verse ${no + 1}: [text]
${count > 2 ? Array.from({length: count - 2}, (_, i) => `Verse ${no + 2 + i}: [text]`).join('\n') : ''}

Keep the original Tigrinya text — do not translate. Just split it accurately based on Bible knowledge.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const split = {};
    for (const line of text.split('\n')) {
      const m = line.match(/^Verse\s+(\d+)\s*:\s*(.+)$/);
      if (m) split[parseInt(m[1])] = m[2].trim();
    }
    return split;
  } catch (e) {
    console.warn(`  Gemini error: ${e.message}`);
    return {};
  }
}

async function main() {
  const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  console.log('Loading bibleText.json...');
  const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'));

  // Find all joined verses grouped by book+chapter for efficient batching
  const jobsByChapter = {}; // key: "bookId_ch" → { bookId, chapter, joinedVerses: [{verseIdx, no, noEnd}] }

  for (const [bookId, chapters] of Object.entries(data.tigrinya)) {
    for (const [ch, verses] of Object.entries(chapters)) {
      for (let i = 0; i < verses.length; i++) {
        const v = verses[i];
        if (v.noEnd > v.no) {
          const key = `${bookId}_${ch}`;
          if (!jobsByChapter[key]) {
            jobsByChapter[key] = { bookId: parseInt(bookId), chapter: parseInt(ch), joinedVerses: [] };
          }
          jobsByChapter[key].joinedVerses.push({ verseIdx: i, no: v.no, noEnd: v.noEnd });
        }
      }
    }
  }

  const totalChapters = Object.keys(jobsByChapter).length;
  const totalJoined = Object.values(jobsByChapter).reduce((s, j) => s + j.joinedVerses.length, 0);
  console.log(`Found ${totalJoined} joined verses across ${totalChapters} chapters`);

  let doneChapters = 0, doneVerses = 0, failedVerses = 0;

  for (const [key, job] of Object.entries(jobsByChapter)) {
    const { bookId, chapter, joinedVerses } = job;
    const chVerses = data.tigrinya[String(bookId)][String(chapter)];
    const newVerses = [];

    for (const v of chVerses) {
      if (v.noEnd > v.no) {
        // Ask Gemini to split the joined Tigrinya text into individual verses
        const split = await splitJoinedVerse(model, bookId, chapter, v.no, v.noEnd, v.article);
        // Rate limit: ~15 req/min on free tier
        await new Promise(r => setTimeout(r, 4200));

        let anySuccess = false;
        for (let vn = v.no; vn <= v.noEnd; vn++) {
          const tigrinya = split[vn];
          if (tigrinya) {
            newVerses.push({ no: vn, article: tigrinya });
            doneVerses++;
            anySuccess = true;
          } else {
            // Fallback: keep combined text on first verse, empty on others
            newVerses.push({ no: vn, article: vn === v.no ? v.article : '' });
            failedVerses++;
          }
        }
      } else {
        newVerses.push({ no: v.no, article: v.article });
      }
    }

    newVerses.sort((a, b) => a.no - b.no);
    data.tigrinya[String(bookId)][String(chapter)] = newVerses;

    doneChapters++;
    process.stdout.write(`\r  Progress: ${doneChapters}/${totalChapters} chapters, ${doneVerses} split, ${failedVerses} fallbacks`);
  }

  // Also clean up noEnd from non-joined verses throughout
  for (const chapters of Object.values(data.tigrinya)) {
    for (const verses of Object.values(chapters)) {
      for (const v of verses) {
        delete v.noEnd;
      }
    }
  }

  console.log('\nSaving...');
  fs.writeFileSync(DATA_PATH, JSON.stringify(data));
  const sizeMB = (fs.statSync(DATA_PATH).size / 1024 / 1024).toFixed(1);
  console.log(`Done! Saved ${DATA_PATH} (${sizeMB} MB)`);
  console.log(`  Translated: ${doneVerses} verses`);
  console.log(`  Fallbacks:  ${failedVerses} verses`);
}

main().catch(e => { console.error(e); process.exit(1); });
