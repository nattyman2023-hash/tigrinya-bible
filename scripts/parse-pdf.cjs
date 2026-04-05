/**
 * Parses TigrignaBible.pdf → public/bibleText.json
 * Strategy: use page footers ("BookName ምዕራፍ N\nPageNum") as reliable anchors
 * to identify which book+chapter each text segment belongs to.
 *
 * Run: node scripts/parse-pdf.cjs
 */
const pdf = require('pdf-parse');
const fs = require('fs');
const path = require('path');

// Exact book names as they appear in the PDF footers, mapped to canonical book IDs
const PDF_BOOK_NAME_TO_ID = {
  'ኦሪት ዘፍጥረት':                                   1,  // Genesis
  'ኦሪት ዘጸአት':                                    2,  // Exodus
  'ኦሪት ዘሌዋውያን':                                   3,  // Leviticus
  'ኦሪት ዘህልቍ':                                    4,  // Numbers
  'ኦሪት ዘዳግም':                                    5,  // Deuteronomy
  'መጽሓፍ ኢያሱ ወልደ ነዌ':                              6,  // Joshua
  'መጽሓፍ መሣፍንቲ':                                   7,  // Judges
  'መጽሓፍ ሩት':                                     8,  // Ruth
  '1ይ መጽሓፍ ሳሙኤል':                                9,  // 1 Samuel
  '2ይ መጽሓፍ ሳሙኤል':                                10, // 2 Samuel
  '1ይ መጽሓፍ ነገስታት':                               11, // 1 Kings
  '2ይ መጽሓፍ ነገስታት':                               12, // 2 Kings
  '1ይ መጽሓፍ ዜና መዋዕል':                             13, // 1 Chronicles
  '2ይ መጽሓፍ ዜና መዋዕል':                             14, // 2 Chronicles
  'መጽሓፍ ዕዝራ':                                    15, // Ezra
  'መጽሓፍ ነህምያ':                                    16, // Nehemiah
  'መጽሓፍ ኣስቴር':                                    17, // Esther
  'መጽሓፍ ኢዮብ':                                    18, // Job
  'መዝሙር ዳዊት':                                    19, // Psalms
  'መጽሓፍ ምሳሌ':                                    20, // Proverbs
  'መጽሓፍ መክብብ':                                    21, // Ecclesiastes
  'መኃልየ መኃልየ ዘሰሎሞን':                              22, // Song of Solomon
  'ትንቢት ኢሳይያስ':                                   23, // Isaiah
  'ትንቢት ኤርምያስ':                                   24, // Jeremiah
  'ሰቆቃው ኤርምያስ':                                   25, // Lamentations
  'ትንቢት ሕዝቅኤል':                                   26, // Ezekiel
  'ትንቢት ዳንኤል':                                    27, // Daniel
  'ትንቢት ሆሴዕ':                                    28, // Hosea
  'ትንቢት ኢዮኤል':                                    29, // Joel
  'ትንቢት አሞጽ':                                    30, // Amos
  'ትንቢት አብድዩ':                                    31, // Obadiah
  'ትንቢት ዮናስ':                                    32, // Jonah
  'ትንቢት ሚክያስ':                                    33, // Micah
  'ትንቢት ናሆም':                                    34, // Nahum
  'ትንቢት ዕንባቆም':                                   35, // Habakkuk
  'ትንቢት ሶፎንያስ':                                   36, // Zephaniah
  'ትንቢት ሐጌ':                                     37, // Haggai
  'ትንቢት ዘካርያስ':                                   38, // Zechariah
  'ትንቢተ ሚልክያ':                                    39, // Malachi
  'ወንጌል ማቴዎስ':                                    40, // Matthew
  'ወንጌል ማርቆስ':                                    41, // Mark
  'ወንጌል ሉቃስ':                                    42, // Luke
  'ወንጌል ዮሐንስ':                                    43, // John
  'ግብረ ሐዋርያት':                                    44, // Acts
  'መልእኽቲ ፓውሎስ ናብ ሰብ ሮሜ':                         45, // Romans
  '1ይ መልእኽቲ ፓውሎስ ናብ ሰብ ቆሮንቶስ':                  46, // 1 Corinthians
  '2ይ መልእኽቲ ፓውሎስ ናብ ሰብ ቆሮንቶስ':                  47, // 2 Corinthians
  'መልእኽቲ ፓውሎስ ናብ ሰብ ገላትያ':                       48, // Galatians
  'መልእኽቲ ፓውሎስ ናብ ሰብ ኤፌሶን':                       49, // Ephesians
  'መልእኽቲ ፓውሎስ ናብ ሰብ ፊልጵስዩስ':                     50, // Philippians
  'መልእኽቲ ፓውሎስ ናብ ሰብ ቆላስይስ':                       51, // Colossians
  '1ይ መልእኽቲ ፓውሎስ ናብ ሰብ ተሰሎንቄ':                   52, // 1 Thessalonians
  '2ይ መልእኽቲ ፓውሎስ ናብ ሰብ ተሰሎንቄ':                   53, // 2 Thessalonians
  '1ይ መልእኽቲ ፓውሎስ ናብ ሰብ ጢሞቴዎስ':                   54, // 1 Timothy
  '2ይ መልእኽቲ ፓውሎስ ናብ ሰብ ጢሞቴዎስ':                   55, // 2 Timothy
  'መልእኽቲ ፓውሎስ ናብ ሰብ ቲቶ':                         56, // Titus
  // Philemon (57) is a 1-chapter book with no footer — handled separately
  'መልእኽቲ ፓውሎስ ናብ ሰብ ዕብራውያን':                      58, // Hebrews
  'መልእኽቲ ያዕቆብ':                                   59, // James
  '1ይ መልእኽቲ ጴጥሮስ':                               60, // 1 Peter
  '2ይ መልእኽቲ ጴጥሮስ':                               61, // 2 Peter
  '1ይ መልእኽቲ ዮሐንስ':                               62, // 1 John
  // 2 John (63), 3 John (64) — very short, no footers
  'መልእኽቲ ይሁዳ':                                   65, // Jude
  'ራእይ ዮሐንስ':                                    66, // Revelation
};

// Escape special regex chars in a string
function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseVerses(chapterText) {
  const text = chapterText.replace(/\r/g, '');
  const verses = [];
  const verseRegex = /\n\s*(\d+(?:-\d+)?)\s*\n([\s\S]*?)(?=\n\s*\d+(?:-\d+)?\s*\n|$)/g;
  let m;
  while ((m = verseRegex.exec('\n' + text)) !== null) {
    const verseNum = m[1];
    const verseText = m[2].replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    if (verseText) {
      const parts = verseNum.split('-');
      const no = parseInt(parts[0]);
      const noEnd = parts.length > 1 ? parseInt(parts[1]) : no;
      // Store range info — noEnd > no means this is a joined/hyphenated verse
      verses.push({ no, noEnd, article: verseText });
    }
  }
  return verses;
}

async function main() {
  console.log('Reading PDF...');
  const buf = fs.readFileSync('C:/Users/Natty/Desktop/TigrignaBible.pdf');
  console.log('Parsing PDF (30-60 seconds)...');
  const data = await pdf(buf);
  console.log(`Pages: ${data.numpages}`);

  const text = data.text;

  // Build a sorted list of all known book name patterns (longest first to avoid partial matches)
  const bookNames = Object.keys(PDF_BOOK_NAME_TO_ID).sort((a, b) => b.length - a.length);

  // Build a regex that matches any footer: "BookName ምዕራፍ N\nPageNumber\n"
  const namePatterns = bookNames.map(n => escapeRegex(n)).join('|');
  const footerRegex = new RegExp(`(${namePatterns})\\s+ምዕራፍ\\s+(\\d+)\\n\\d+\\n?`, 'g');

  // Find all footers and their positions — each footer tells us bookId+chapter for that page segment
  const footers = [];
  let fm;
  while ((fm = footerRegex.exec(text)) !== null) {
    const bookName = fm[1];
    const chapter = parseInt(fm[2]);
    const bookId = PDF_BOOK_NAME_TO_ID[bookName];
    if (bookId) {
      footers.push({ pos: fm.index, end: fm.index + fm[0].length, bookId, chapter });
    }
  }
  console.log(`Found ${footers.length} footers across ${data.numpages} pages`);

  // Accumulate text by [bookId][chapter]
  const segments = {}; // { bookId: { chapter: string[] } }

  function addSegment(bookId, chapter, segText) {
    if (!bookId || !chapter) return;
    if (!segments[bookId]) segments[bookId] = {};
    if (!segments[bookId][chapter]) segments[bookId][chapter] = [];
    segments[bookId][chapter].push(segText);
  }

  // Page layout: [content] → footer → [content] → footer → ...
  // Text BEFORE footer[i] belongs to footer[i]'s book, but may contain multiple chapters.
  // Split each segment on "ምዕራፍ N" headings to correctly assign chapters.
  // The footer's chapter is the LAST chapter on that page; earlier ምዕራፍ headings
  // in the same segment are earlier chapters.
  const chapterHeadingRe = /\n\s*ምዕራፍ\s+(\d+)\s*\n/g;

  for (let i = 0; i < footers.length; i++) {
    const { pos, bookId, chapter: footerChapter } = footers[i];
    const prevEnd = i > 0 ? footers[i - 1].end : 0;
    const seg = text.slice(prevEnd, pos);

    // Split segment at chapter headings within it
    const splits = []; // { chapter, startIdx }
    let m;
    chapterHeadingRe.lastIndex = 0;
    while ((m = chapterHeadingRe.exec(seg)) !== null) {
      splits.push({ chapter: parseInt(m[1]), startIdx: m.index + m[0].length });
    }

    if (splits.length === 0) {
      // No headings found — all content belongs to footerChapter
      addSegment(bookId, footerChapter, seg);
    } else {
      // Text before the first heading → belongs to the chapter that was already in progress
      // (which is footerChapter - 1 or whatever came before, but we use the split info)
      // Text from heading[k] to heading[k+1] → belongs to splits[k].chapter
      // Text after the last heading → belongs to footerChapter (confirmed by the footer)
      const firstHeadingStart = splits[0].startIdx - (seg.indexOf('\nምዕራፍ') !== -1 ? 0 : 0);

      // Content before first ምዕራፍ heading → belongs to the chapter before splits[0].chapter
      const beforeFirst = seg.slice(0, splits[0].startIdx);
      const prevChapter = splits[0].chapter - 1;
      if (prevChapter >= 1) addSegment(bookId, prevChapter, beforeFirst);

      for (let k = 0; k < splits.length; k++) {
        const start = splits[k].startIdx;
        const end = k + 1 < splits.length ? splits[k + 1].startIdx : seg.length;
        addSegment(bookId, splits[k].chapter, seg.slice(start, end));
      }
    }
  }

  // Build output
  const bibleText = { tigrinya: {} };
  let totalBooks = 0, totalChapters = 0, totalVerses = 0;

  for (const [bookIdStr, chapters] of Object.entries(segments)) {
    const bookId = parseInt(bookIdStr);
    bibleText.tigrinya[bookId] = {};
    let bookVerses = 0;
    for (const [chStr, segs] of Object.entries(chapters)) {
      const ch = parseInt(chStr);
      const combined = segs.join('\n');
      const verses = parseVerses(combined);
      bibleText.tigrinya[bookId][ch] = verses;
      bookVerses += verses.length;
      totalChapters++;
      totalVerses += verses.length;
    }
    const chCount = Object.keys(bibleText.tigrinya[bookId]).length;
    console.log(`  Book ${bookId}: ${chCount} chapters, ${bookVerses} verses`);
    totalBooks++;
  }

  console.log(`\nTotal: ${totalBooks} books, ${totalChapters} chapters, ${totalVerses} verses`);

  const outPath = path.join(__dirname, '../public/bibleText.json');
  fs.writeFileSync(outPath, JSON.stringify(bibleText));
  const sizeMB = (fs.statSync(outPath).size / 1024 / 1024).toFixed(1);
  console.log(`Saved → public/bibleText.json (${sizeMB} MB)`);
}

main().catch(err => { console.error(err); process.exit(1); });
