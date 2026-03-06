'use strict';

const request          = require('supertest');
const app              = require('../../src/app');
const { MessageService } = require('../../src/services/messageService');

// Reset shared in-memory state between tests
beforeEach(() => {
  MessageService.clear();
});

// ============================================================
// Health check
// ============================================================
describe('GET /health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body).toHaveProperty('uptime');
    expect(res.body).toHaveProperty('timestamp');
  });
});

// ============================================================
// Root
// ============================================================
describe('GET /', () => {
  it('returns app metadata', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('gitlab-cicd-demo');
    expect(res.body).toHaveProperty('version');
  });
});

// ============================================================
// Math API
// ============================================================
describe('GET /api/add', () => {
  it('returns correct sum', async () => {
    const res = await request(app).get('/api/add?a=5&b=3');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(8);
  });

  it('returns 400 when params are missing', async () => {
    const res = await request(app).get('/api/add?a=5');
    expect(res.statusCode).toBe(400);
  });

  it('handles negative numbers', async () => {
    const res = await request(app).get('/api/add?a=-4&b=10');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(6);
  });
});

describe('GET /api/multiply', () => {
  it('returns correct product', async () => {
    const res = await request(app).get('/api/multiply?a=6&b=7');
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(42);
  });

  it('returns 400 for non-numeric params', async () => {
    const res = await request(app).get('/api/multiply?a=foo&b=7');
    expect(res.statusCode).toBe(400);
  });
});

// ============================================================
// Message board API
// ============================================================
describe('POST /api/messages', () => {
  it('creates a message and returns 201', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ text: 'Hello from integration test' });

    expect(res.statusCode).toBe(201);
    expect(res.body.message.text).toBe('Hello from integration test');
    expect(res.body.message).toHaveProperty('id');
  });

  it('returns 400 when text is missing', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({});

    expect(res.statusCode).toBe(400);
  });

  it('returns 400 when text is empty string', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ text: '   ' });

    expect(res.statusCode).toBe(400);
  });
});

describe('GET /api/messages', () => {
  it('returns an empty list initially', async () => {
    const res = await request(app).get('/api/messages');
    expect(res.statusCode).toBe(200);
    expect(res.body.messages).toEqual([]);
  });

  it('returns created messages', async () => {
    await request(app).post('/api/messages').send({ text: 'msg 1' });
    await request(app).post('/api/messages').send({ text: 'msg 2' });

    const res = await request(app).get('/api/messages');
    expect(res.statusCode).toBe(200);
    expect(res.body.messages).toHaveLength(2);
  });
});

// ============================================================
// 404 catch-all
// ============================================================
describe('Unknown route', () => {
  it('returns 404', async () => {
    const res = await request(app).get('/this/does/not/exist');
    expect(res.statusCode).toBe(404);
  });
});
