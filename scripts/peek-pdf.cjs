const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const buf = fs.readFileSync('C:/Users/Natty/Desktop/TigrignaBible.pdf');
new PDFParse().parse(buf, { max: 6 }).then(data => {
  console.log('Total pages:', data.numpages);
  console.log('--- Text sample (first 4000 chars) ---');
  console.log(data.text.slice(0, 4000));
}).catch(console.error);
