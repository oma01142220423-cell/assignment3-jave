// readChunks.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'big.txt'); // أنشئ ملف big.txt بمحتوى كبير قليلاً

const stream = fs.createReadStream(filePath, { encoding: 'utf8', highWaterMark: 64 * 1024 }); // 64KB per chunk

stream.on('data', (chunk) => {
  console.log('--- new chunk ---');
  console.log(chunk);
});

stream.on('end', () => {
  console.log('Finished reading file.');
});

stream.on('error', (err) => {
  console.error('Stream error:', err);
});

