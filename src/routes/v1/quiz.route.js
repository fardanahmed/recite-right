const express = require('express');
const auth = require('../../middlewares/auth');
const validate = require('../../middlewares/validate');
const { quizLimiter } = require('../../middlewares/rateLimiter');
const quizValidation = require('../../validations/quiz.validation');
const quizController = require('../../controllers/quiz.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Quiz
 *   description: Quizzes written by a language model
 */

/**
 * @swagger
 * /v1/quiz:
 *   post:
 *     summary: Write a quiz about a topic
 *     description: The right answers are left out until the user has submitted their own.
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [topic]
 *             properties:
 *               topic: { type: string, minLength: 3, maxLength: 200, example: Names of the surahs 78 to 114 }
 *               numQuestions: { type: integer, minimum: 1, maximum: 20, default: 15 }
 *     responses:
 *       "201": { description: 'The quiz, without the right answers' }
 *       "400": { description: The topic or the number of questions is not valid }
 *       "401": { description: Not signed in }
 *       "429": { description: Too many quizzes in one hour }
 *       "502": { description: 'The model did not answer, or sent no usable questions' }
 */
router.post('/', auth(), validate(quizValidation.generateQuiz), quizLimiter, quizController.createQuiz);

/**
 * @swagger
 * /v1/quiz/list:
 *   get:
 *     summary: Quizzes the user made or answered, newest first
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200": { description: The quizzes. Right answers are included where the user has already answered }
 *       "401": { description: Not signed in }
 */
router.get('/list', auth(), quizController.getQuizzes);

/**
 * @swagger
 * /v1/quiz/submit:
 *   post:
 *     summary: Answer a quiz, once
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [quizId, answers]
 *             properties:
 *               quizId: { type: string }
 *               answers:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required: [questionId, selectedOption]
 *                   properties:
 *                     questionId: { type: string }
 *                     selectedOption: { type: integer, minimum: 0, maximum: 3 }
 *     responses:
 *       "200": { description: The score and the right answers }
 *       "400": { description: 'An answer is missing, given twice, or belongs to a different quiz' }
 *       "401": { description: Not signed in }
 *       "404": { description: No such quiz }
 *       "409": { description: The user has already answered this quiz }
 */
router.post('/submit', auth(), validate(quizValidation.submitQuiz), quizController.submitQuiz);

/**
 * @swagger
 * /v1/quiz/{quizId}:
 *   get:
 *     summary: One quiz
 *     tags: [Quiz]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - { in: path, name: quizId, required: true, schema: { type: string } }
 *     responses:
 *       "200": { description: The quiz. Right answers are included once the user has answered }
 *       "401": { description: Not signed in }
 *       "404": { description: No such quiz }
 */
router.get('/:quizId', auth(), validate(quizValidation.getQuizById), quizController.getQuizDetails);

module.exports = router;
