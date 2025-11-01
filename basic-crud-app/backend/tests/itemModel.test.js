const fs = require('fs');
const path = require('path');
const store = require('../data/dataStore');
const itemModel = require('../models/itemModel');

const testFile = path.join(__dirname, '../data/data.json');

beforeEach(() => {
  fs.writeFileSync(testFile, JSON.stringify([], null, 2));
});

test('addItem() should add a new item', () => {
  const item = itemModel.addItem('Test Task');
  const items = store.read();
  expect(item.name).toBe('Test Task');
  expect(items.length).toBe(1);
});

test('getAllItems() should return an array', () => {
  const items = itemModel.getAllItems();
  expect(Array.isArray(items)).toBe(true);
});

test('updateItem() should update an existing item', () => {
  itemModel.addItem('Old Name');
  const updated = itemModel.updateItem(0, { name: 'New Name', completed: true });
  expect(updated.name).toBe('New Name');
  expect(updated.completed).toBe(true);
});

test('deleteItem() should remove an item', () => {
  itemModel.addItem('Task to delete');
  const removed = itemModel.deleteItem(0);
  expect(removed.name).toBe('Task to delete');
  expect(store.read().length).toBe(0);
});
