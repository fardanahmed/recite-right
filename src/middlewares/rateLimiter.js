const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  skipSuccessfulRequests: true,
});

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

// Every quiz is a paid call to the model, so this counts per user, not per address.
const quizLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  keyGenerator: (req) => req.user.id,
  message: { code: 429, message: 'You can make 20 quizzes an hour. Try again later.' },
});

module.exports = {
  authLimiter,
  globalLimiter,
  quizLimiter,
};
