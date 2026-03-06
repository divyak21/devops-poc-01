'use strict';

/**
 * config/index.js — centralised configuration loader.
 *
 * Reads from environment variables (set via .env locally,
 * or via GitLab CI/CD Variables in CI).
 */
module.exports = {
  // Server
  port:    Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Deployment targets (referenced by deploy jobs, not the app itself)
  devServer:  process.env.DEV_SERVER  || '',
  prodServer: process.env.PROD_SERVER || '',

  // A secret used by the app (e.g., signing JWTs, calling external APIs)
  apiKey: process.env.API_KEY || '',
};
