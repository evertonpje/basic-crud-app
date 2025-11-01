const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'data.json');

function read() {
  try {
    const txt = fs.readFileSync(file, 'utf8');
    return JSON.parse(txt || '[]');
  } catch (e) {
    console.error('Erro ao ler o arquivo:', e);
    return [];
  }
}

function write(data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
  } catch (e) {
    console.error('Erro ao escrever o arquivo:', e);
  }
}

module.exports = { read, write };
