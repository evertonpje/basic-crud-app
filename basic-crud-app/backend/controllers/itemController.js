const Item = require('../models/itemModel');

function getItems(req, res) {
  const items = Item.getAllItems();
  res.json({ items });
}

function createItem(req, res) {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name is required' });
  const newItem = Item.addItem(name);
  res.status(201).json(newItem);
}

function updateItem(req, res) {
  const idx = Number(req.params.idx);
  const updated = Item.updateItem(idx, req.body || {});
  if (!updated) return res.status(404).json({ error: 'not found' });
  res.json(updated);
}

function deleteItem(req, res) {
  const idx = Number(req.params.idx);
  const removed = Item.deleteItem(idx);
  if (!removed) return res.status(404).json({ error: 'not found' });
  res.json({ removed });
}

module.exports = {
  getItems,
  createItem,
  updateItem,
  deleteItem,
};
