const mongoose = require('mongoose');
const app = require('./app');
const config = require('./config/config');
const logger = require('./config/logger');

let server;
mongoose.connect(config.mongoose.url, config.mongoose.options).then(() => {
  logger.info('Connected to MongoDB');
  server = app.listen(config.port, () => {
    logger.info(`Listening to port ${config.port}`);
  });
});

// The database connection would keep the process alive, so it has to be ended.
const stop = (code) => {
  if (!server) process.exit(code);
  server.close(() => process.exit(code));
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  stop(1);
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  stop(0);
});
