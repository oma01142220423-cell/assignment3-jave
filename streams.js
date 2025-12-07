//2) Use readable and writable streams to copy content from one file to another
// copyStreams.js
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'source.txt');
const dest = path.join(__dirname, 'dest.txt');

const readStream = fs.createReadStream(src);
const writeStream = fs.createWriteStream(dest);

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('File copied using streams.');
});

readStream.on('error', console.error);
writeStream.on('error', console.error);