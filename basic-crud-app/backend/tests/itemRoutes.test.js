const request = require('supertest');
const express = require('express');
const itemRoutes = require('../routes/itemRoutes');
const store = require('../data/dataStore');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use('/api/items', itemRoutes);

const testFile = path.join(__dirname, '../data/data.json');

beforeEach(() => {
  fs.writeFileSync(testFile, JSON.stringify([], null, 2));
});

describe('Item Routes', () => {
  test('POST /api/items should create an item', async () => {
    const res = await request(app)
      .post('/api/items')
      .send({ name: 'Test Item' });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Test Item');
  });

  test('GET /api/items should return all items', async () => {
    await request(app).post('/api/items').send({ name: 'Test' });
    const res = await request(app).get('/api/items');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  test('PUT /api/items/:idx should update an item', async () => {
    await request(app).post('/api/items').send({ name: 'To Update' });
    const res = await request(app)
      .put('/api/items/0')
      .send({ name: 'Updated', completed: true });
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Updated');
  });

  test('DELETE /api/items/:idx should delete an item', async () => {
    await request(app).post('/api/items').send({ name: 'To Delete' });
    const res = await request(app).delete('/api/items/0');
    expect(res.statusCode).toBe(200);
    expect(res.body.removed.name).toBe('To Delete');
  });
});
