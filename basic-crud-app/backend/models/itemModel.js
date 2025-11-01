const store = require('../data/dataStore');

function getAllItems() {
  return store.read();
}

function addItem(name) {
  const items = store.read();
  const newItem = { name, completed: false };
  items.push(newItem);
  store.write(items);
  return newItem;
}

function updateItem(idx, data) {
  const items = store.read();
  if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
    return null;
  }
  if (typeof data.name === 'string') items[idx].name = data.name;
  if (typeof data.completed === 'boolean') items[idx].completed = data.completed;
  store.write(items);
  return items[idx];
}

function deleteItem(idx) {
  const items = store.read();
  if (!Number.isInteger(idx) || idx < 0 || idx >= items.length) {
    return null;
  }
  const removed = items.splice(idx, 1)[0];
  store.write(items);
  return removed;
}

module.exports = {
  getAllItems,
  addItem,
  updateItem,
  deleteItem,
};
