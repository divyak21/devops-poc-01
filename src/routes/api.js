'use strict';

const { Router }         = require('express');
const { MathService }    = require('../services/mathService');
const { MessageService } = require('../services/messageService');

const apiRouter = Router();

// GET /api  — list available endpoints
apiRouter.get('/', (_req, res) => {
  res.json({
    endpoints: [
      'GET  /api',
      'GET  /api/add?a=&b=',
      'GET  /api/multiply?a=&b=',
      'GET  /api/messages',
      'POST /api/messages  { "text": "..." }',
    ],
  });
});

// -------- Math endpoints --------
apiRouter.get('/add', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: 'Query params a and b must be numbers.' });
  }

  res.json({ a, b, result: MathService.add(a, b) });
});

apiRouter.get('/multiply', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).json({ error: 'Query params a and b must be numbers.' });
  }

  res.json({ a, b, result: MathService.multiply(a, b) });
});

// -------- Message board endpoints --------
apiRouter.get('/messages', (_req, res) => {
  res.json({ messages: MessageService.getAll() });
});

apiRouter.post('/messages', (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({ error: '"text" field is required and must be a non-empty string.' });
  }

  const msg = MessageService.add(text.trim());
  res.status(201).json({ message: msg });
});

module.exports = { apiRouter };
