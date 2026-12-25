const express = require('express');
const validate = require('../../middlewares/validate');
const { dashboardSurah, SurahById } = require('../../controllers/surah.controller');
const { getSurahById } = require('../../validations/surah.validation');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Surah
 *   description: The surahs and their text
 */

/**
 * @swagger
 * /v1/surah/dashboard:
 *   get:
 *     summary: The surahs of Juz Amma, 78 to 114, by number
 *     tags: [Surah]
 *     responses:
 *       "200":
 *         description: Their Latin and English names
 *         content: { application/json: { example: { "78": { latin: An-Naba, english: The Tidings } } } }
 */
router.get('/dashboard', dashboardSurah);

/**
 * @swagger
 * /v1/surah/get-surah/{surahId}:
 *   get:
 *     summary: One surah with its text
 *     tags: [Surah]
 *     parameters:
 *       - { in: path, name: surahId, required: true, schema: { type: integer, minimum: 1, maximum: 114 } }
 *     responses:
 *       "200":
 *         description: The surah
 *         content: { application/json: { schema: { $ref: '#/components/schemas/Surah' } } }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "502": { description: 'The text service did not answer, or sent an incomplete text' }
 */
router.get('/get-surah/:surahId', validate(getSurahById), SurahById);

module.exports = router;
