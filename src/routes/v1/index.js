const express = require('express');
const config = require('../../config/config');

const router = express.Router();

router.use('/auth', require('./auth.route'));
router.use('/users', require('./user.route'));
router.use('/surah', require('./surah.route'));
router.use('/search', require('./search.route'));
router.use('/quiz', require('./quiz.route'));

if (config.env === 'development') {
  router.use('/docs', require('./docs.route'));
}

module.exports = router;
