const httpStatus = require('http-status');

const success = (res, data, message, statusCode = httpStatus.OK) =>
  res.status(statusCode).json({ success: true, message, data, error: null });

module.exports = { success };
