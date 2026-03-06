'use strict';

const { Router } = require('express');

const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status:    'ok',
    uptime:    process.uptime(),
    timestamp: new Date().toISOString(),
    env:       process.env.NODE_ENV || 'development',
  });
});

module.exports = { healthRouter };
