const fs = require('fs');

// Read and parse the JSON file
const data = JSON.parse(fs.readFileSync('certificates.json', 'utf8'));
console.log(data);
