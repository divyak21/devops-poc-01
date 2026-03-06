'use strict';

require('dotenv').config();

const app = require('./app');

const PORT = process.env.PORT || 3000;
const ENV  = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
  console.log('✅ Server started');
  console.log(`   Environment : ${ENV}`);
  console.log(`   Port        : ${PORT}`);
  console.log(`   API base    : http://localhost:${PORT}/api`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('🛑 SIGTERM received — shutting down gracefully...');
  server.close(() => {
    console.log('   HTTP server closed.');
    process.exit(0);
  });
});

module.exports = server;
