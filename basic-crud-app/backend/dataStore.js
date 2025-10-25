const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'data.json');

function read() {
  try {
    const txt = fs.readFileSync(file, 'utf8');
    return JSON.parse(txt || '[]');
  } catch (e) {
    return [];
  }
}

function write(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { read, write };
