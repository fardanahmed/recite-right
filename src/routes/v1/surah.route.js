const express = require('express');
const validate = require('../../middlewares/validate');
const { dashboardSurah, SurahById } = require('../../controllers/surah.controller');
const { getSurahById } = require('../../validations/surah.validation');

const router = express.Router();

router.get('/dashboard', dashboardSurah);
router.get('/get-surah/:surahId', validate(getSurahById), SurahById);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Surah
 *   description: Surah management and retrieval
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Error:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *           example: false
 *         message:
 *           type: string
 *           example: "Invalid input"
 *         error:
 *           type: string
 *           example: "Surah not found"
 *     Surah:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           example: "78"
 *         name:
 *           type: string
 *           example: "An-Naba"
 *         nameTranslation:
 *           type: string
 *           example: "The Tidings"
 *         numberOfAyahs:
 *           type: integer
 *           example: 40
 *         revelationType:
 *           type: string
 *           enum: [Meccan, Medinan]
 *           example: "Meccan"
 *         ayahs:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               number:
 *                 type: integer
 *                 example: 1
 *               text:
 *                 type: string
 *                 example: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ"
 *               translation:
 *                 type: string
 *                 example: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
 *     SurahData:
 *       type: object
 *       properties:
 *         latin:
 *           type: string
 *           example: "An-Naba"
 *         english:
 *           type: string
 *           example: "The Tidings"
 *     DashboardResponse:
 *       type: object
 *       additionalProperties:
 *         $ref: '#/components/schemas/SurahData'
 *       example:
 *         "78":
 *           latin: "An-Naba"
 *           english: "The Tidings"
 *         "79":
 *           latin: "An-Nazi'at"
 *           english: "Those Who Drag Forth"
 */

/**
 * @swagger
 * /v1/surah/dashboard:
 *   get:
 *     summary: Get surahs 78-114
 *     description: Retrieve information about surahs 78 through 114, including their Latin and English names.
 *     tags: [Surah]
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Surahs retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/DashboardResponse'
 *                 error:
 *                   type: null
 *       "404":
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @swagger
 * /v1/surah/get-surah/{surahId}:
 *   get:
 *     summary: Get a surah by ID
 *     description: Retrieve a specific surah by its ID.
 *     tags: [Surah]
 *     parameters:
 *       - in: path
 *         name: surahId
 *         required: true
 *         schema:
 *           type: string
 *         description: Surah ID
 *         example: "78"
 *     responses:
 *       "200":
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: "Surah retrieved successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Surah'
 *                 error:
 *                   type: null
 *       "404":
 *         description: Not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
