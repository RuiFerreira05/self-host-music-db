const request = require('supertest');
const fs = require('fs');
const path = require('path');
const app = require('../src/app');

const TMP_DIR = path.join(__dirname, '..', 'db');

describe('App basic endpoints', () => {
  beforeAll(() => {
    if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });
  });

  test('GET /healthz', async () => {
    const res = await request(app).get('/healthz');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  test('GET /api/songs (empty ok)', async () => {
    const res = await request(app).get('/api/songs');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
