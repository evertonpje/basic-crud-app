const express = require('express');
const router = express.Router();
const store = require('../dataStore');

// GET /api/items
router.get('/', (req, res) => {
  const items = store.read();
  res.json({ items });
});

// POST /api/items { name }
router.post('/', (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name is required' });
  const items = store.read();
  const item = { name, completed: false };
  items.push(item);
  store.write(items);
  res.status(201).json(item);
});

// PUT /api/items/:idx
router.put('/:idx', (req, res) => {
  const idx = Number(req.params.idx);
  const items = store.read();
  if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
    return res.status(404).json({ error: 'not found' });
  }
  const { name, completed } = req.body || {};
  if (typeof name === 'string') items[idx].name = name;
  if (typeof completed === 'boolean') items[idx].completed = completed;
  store.write(items);
  res.json(items[idx]);
});

// DELETE /api/items/:idx
router.delete('/:idx', (req, res) => {
  const idx = Number(req.params.idx);
  const items = store.read();
  if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
    return res.status(404).json({ error: 'not found' });
  }
  const removed = items.splice(idx, 1)[0];
  store.write(items);
  res.json({ removed });
});

module.exports = router;
