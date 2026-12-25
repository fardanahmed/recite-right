const express = require('express');
const validate = require('../../middlewares/validate');
const { searchSurahs } = require('../../validations/surah.validation');
const searchController = require('../../controllers/search.controller');

const router = express.Router();

/**
 * @swagger
 * /v1/search:
 *   get:
 *     summary: Find a surah by its Arabic, Latin or English name
 *     tags: [Search]
 *     parameters:
 *       - { in: query, name: query, schema: { type: string, maxLength: 50 }, example: opening }
 *     responses:
 *       "200": { description: 'The matching surahs, or all 114 without a query' }
 *       "400": { description: The query is too long }
 */
router.get('/', validate(searchSurahs), searchController.search);

module.exports = router;
