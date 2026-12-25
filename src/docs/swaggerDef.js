const { version } = require('../../package.json');
const config = require('../config/config');

const swaggerDef = {
  openapi: '3.0.0',
  info: {
    title: 'Recite Right API documentation',
    version,
    description: 'Every answer but a 204 is { success, message, data, error }. Shown here is what stands in data.',
  },
  servers: [
    {
      url: `http://localhost:${config.port}`,
    },
  ],
};

module.exports = swaggerDef;
