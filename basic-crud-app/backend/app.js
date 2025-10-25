const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
const items = require('./routes/items');
app.use('/api/items', items);

// Serve frontend static
const publicDir = path.join(__dirname, '..', 'frontend');
app.use(express.static(publicDir));

app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Basic CRUD app listening at http://localhost:${PORT}`);
});
