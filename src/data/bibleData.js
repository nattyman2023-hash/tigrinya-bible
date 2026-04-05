// Complete list of Bible books with their IDs for the GeezExperience API
export const BIBLE_BOOKS = [
  // Old Testament
  { id: 1, name: 'ኦሪት ዘፍጥረት', english: 'Genesis', chapters: 50, testament: 'OT' },
  { id: 2, name: 'ኦሪት ዘጸአት', english: 'Exodus', chapters: 40, testament: 'OT' },
  { id: 3, name: 'ኦሪት ዘሌዋውያን', english: 'Leviticus', chapters: 27, testament: 'OT' },
  { id: 4, name: 'ኦሪት ዘኍልቍ', english: 'Numbers', chapters: 36, testament: 'OT' },
  { id: 5, name: 'ኦሪት ዘዳግም', english: 'Deuteronomy', chapters: 34, testament: 'OT' },
  { id: 6, name: 'መጽሐፈ እያሱ', english: 'Joshua', chapters: 24, testament: 'OT' },
  { id: 7, name: 'መጽሐፈ መሳፍንት', english: 'Judges', chapters: 21, testament: 'OT' },
  { id: 8, name: 'መጽሐፈ ሩት', english: 'Ruth', chapters: 4, testament: 'OT' },
  { id: 9, name: 'ቀዳማዊ መጽሐፈ ሳሙኤል', english: '1 Samuel', chapters: 31, testament: 'OT' },
  { id: 10, name: 'ካልኣዊ መጽሐፈ ሳሙኤል', english: '2 Samuel', chapters: 24, testament: 'OT' },
  { id: 11, name: 'ቀዳማዊ መጽሐፈ ነገስት', english: '1 Kings', chapters: 22, testament: 'OT' },
  { id: 12, name: 'ካልኣዊ መጽሐፈ ነገስት', english: '2 Kings', chapters: 25, testament: 'OT' },
  { id: 13, name: 'ቀዳማዊ ዜና መዋዕል', english: '1 Chronicles', chapters: 29, testament: 'OT' },
  { id: 14, name: 'ካልኣዊ ዜና መዋዕል', english: '2 Chronicles', chapters: 36, testament: 'OT' },
  { id: 15, name: 'መጽሐፈ ዕዝራ', english: 'Ezra', chapters: 10, testament: 'OT' },
  { id: 16, name: 'መጽሐፈ ነህምያ', english: 'Nehemiah', chapters: 13, testament: 'OT' },
  { id: 17, name: 'መጽሐፈ አስቴር', english: 'Esther', chapters: 10, testament: 'OT' },
  { id: 18, name: 'መጽሐፈ እዮብ', english: 'Job', chapters: 42, testament: 'OT' },
  { id: 19, name: 'መዝሙር ዳዊት', english: 'Psalms', chapters: 150, testament: 'OT' },
  { id: 20, name: 'ምሳሌ ሰሎሞን', english: 'Proverbs', chapters: 31, testament: 'OT' },
  { id: 21, name: 'መክብብ', english: 'Ecclesiastes', chapters: 12, testament: 'OT' },
  { id: 22, name: 'መኃልየ መኃልይ ዘሰሎሞን', english: 'Song of Solomon', chapters: 8, testament: 'OT' },
  { id: 23, name: 'ትንቢተ ኢሳይያስ', english: 'Isaiah', chapters: 66, testament: 'OT' },
  { id: 24, name: 'ትንቢተ ኤርምያስ', english: 'Jeremiah', chapters: 52, testament: 'OT' },
  { id: 25, name: 'ሰቆቃወ ኤርምያስ', english: 'Lamentations', chapters: 5, testament: 'OT' },
  { id: 26, name: 'ትንቢተ ኤዘቅኤል', english: 'Ezekiel', chapters: 48, testament: 'OT' },
  { id: 27, name: 'ትንቢተ ዳኒኤል', english: 'Daniel', chapters: 12, testament: 'OT' },
  { id: 28, name: 'ትንቢተ ሆሴዕ', english: 'Hosea', chapters: 14, testament: 'OT' },
  { id: 29, name: 'ትንቢተ ዮኤል', english: 'Joel', chapters: 3, testament: 'OT' },
  { id: 30, name: 'ትንቢተ ኣሞጽ', english: 'Amos', chapters: 9, testament: 'OT' },
  { id: 31, name: 'ትንቢተ ኦባዲያ', english: 'Obadiah', chapters: 1, testament: 'OT' },
  { id: 32, name: 'ትንቢተ ዮናስ', english: 'Jonah', chapters: 4, testament: 'OT' },
  { id: 33, name: 'ትንቢተ ሚካ', english: 'Micah', chapters: 7, testament: 'OT' },
  { id: 34, name: 'ትንቢተ ናሆም', english: 'Nahum', chapters: 3, testament: 'OT' },
  { id: 35, name: 'ትንቢተ ሐቡቁቅ', english: 'Habakkuk', chapters: 3, testament: 'OT' },
  { id: 36, name: 'ትንቢተ ሶፎንያ', english: 'Zephaniah', chapters: 3, testament: 'OT' },
  { id: 37, name: 'ትንቢተ ሐጌ', english: 'Haggai', chapters: 2, testament: 'OT' },
  { id: 38, name: 'ትንቢተ ዘካርያስ', english: 'Zechariah', chapters: 14, testament: 'OT' },
  { id: 39, name: 'ትንቢተ ሚልክያስ', english: 'Malachi', chapters: 4, testament: 'OT' },
  // New Testament
  { id: 40, name: 'ወንጌል ማቴዎስ', english: 'Matthew', chapters: 28, testament: 'NT' },
  { id: 41, name: 'ወንጌል ማርቆስ', english: 'Mark', chapters: 16, testament: 'NT' },
  { id: 42, name: 'ወንጌል ሉቃስ', english: 'Luke', chapters: 24, testament: 'NT' },
  { id: 43, name: 'ወንጌል ዮሃንስ', english: 'John', chapters: 21, testament: 'NT' },
  { id: 44, name: 'ግብሪ ሃዋርያት', english: 'Acts', chapters: 28, testament: 'NT' },
  { id: 45, name: 'ሮሜ', english: 'Romans', chapters: 16, testament: 'NT' },
  { id: 46, name: 'ቀዳማዊ ቆሮንቶስ', english: '1 Corinthians', chapters: 16, testament: 'NT' },
  { id: 47, name: 'ካልኣዊ ቆሮንቶስ', english: '2 Corinthians', chapters: 13, testament: 'NT' },
  { id: 48, name: 'ገላትያ', english: 'Galatians', chapters: 6, testament: 'NT' },
  { id: 49, name: 'ኤፌሶን', english: 'Ephesians', chapters: 6, testament: 'NT' },
  { id: 50, name: 'ፊልጵስዩስ', english: 'Philippians', chapters: 4, testament: 'NT' },
  { id: 51, name: 'ቆሎሲ', english: 'Colossians', chapters: 4, testament: 'NT' },
  { id: 52, name: 'ቀዳማዊ ተሰሎንቄ', english: '1 Thessalonians', chapters: 5, testament: 'NT' },
  { id: 53, name: 'ካልኣዊ ተሰሎንቄ', english: '2 Thessalonians', chapters: 3, testament: 'NT' },
  { id: 54, name: 'ቀዳማዊ ጢሞቴዎስ', english: '1 Timothy', chapters: 6, testament: 'NT' },
  { id: 55, name: 'ካልኣዊ ጢሞቴዎስ', english: '2 Timothy', chapters: 4, testament: 'NT' },
  { id: 56, name: 'ቲቶ', english: 'Titus', chapters: 3, testament: 'NT' },
  { id: 57, name: 'ፊሌሞን', english: 'Philemon', chapters: 1, testament: 'NT' },
  { id: 58, name: 'ዕብራውያን', english: 'Hebrews', chapters: 13, testament: 'NT' },
  { id: 59, name: 'መልእኽቲ ያዕቆብ', english: 'James', chapters: 5, testament: 'NT' },
  { id: 60, name: 'ቀዳማዊ ጴጥሮስ', english: '1 Peter', chapters: 5, testament: 'NT' },
  { id: 61, name: 'ካልኣዊ ጴጥሮስ', english: '2 Peter', chapters: 3, testament: 'NT' },
  { id: 62, name: 'ቀዳማዊ ዮሃንስ', english: '1 John', chapters: 5, testament: 'NT' },
  { id: 63, name: 'ካልኣዊ ዮሃንስ', english: '2 John', chapters: 1, testament: 'NT' },
  { id: 64, name: 'ሳልሳዊ ዮሃንስ', english: '3 John', chapters: 1, testament: 'NT' },
  { id: 65, name: 'ይሁዳ', english: 'Jude', chapters: 1, testament: 'NT' },
  { id: 66, name: 'ራእይ ዮሃንስ', english: 'Revelation', chapters: 22, testament: 'NT' },
];

const API_BASE = '/bible-api/server/list_api.php';

let _localData = null;

async function getLocalData() {
  if (_localData !== null) return _localData;
  try {
    const res = await fetch('/bibleText.json');
    _localData = res.ok ? await res.json() : false;
  } catch {
    _localData = false;
  }
  return _localData;
}

export async function fetchChapter(bookId, chapter, language = 'tigrinya') {
  // Use local PDF-extracted data first (no network needed)
  if (language === 'tigrinya') {
    const local = await getLocalData();
    if (local && local.tigrinya?.[bookId]?.[chapter]) {
      return local.tigrinya[bookId][chapter];
    }
  }
  // Fall back to proxied API for English or missing chapters
  const url = `${API_BASE}?language=${language}&book=${bookId}&chapter=${chapter}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch: ${response.status}`);
  return response.json();
}

export function getBookById(id) {
  return BIBLE_BOOKS.find(b => b.id === id);
}
