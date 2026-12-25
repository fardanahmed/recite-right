const express = require('express');
const validate = require('../../middlewares/validate');
const authValidation = require('../../validations/auth.validation');
const authController = require('../../controllers/auth.controller');
const auth = require('../../middlewares/auth');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Sign up, sign in and the two emails
 */

/**
 * @swagger
 * /v1/auth/register:
 *   post:
 *     summary: Sign up
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, format: password, minLength: 8, description: At least one letter and one number }
 *     responses:
 *       "201": { $ref: '#/components/responses/SignedIn' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 */
router.post('/register', validate(authValidation.register), authController.register);

/**
 * @swagger
 * /v1/auth/login:
 *   post:
 *     summary: Sign in
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string, format: password, minLength: 8, description: At least one letter and one number }
 *     responses:
 *       "200": { $ref: '#/components/responses/SignedIn' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "401": { $ref: '#/components/responses/Unauthorized' }
 */
router.post('/login', validate(authValidation.login), authController.login);

/**
 * @swagger
 * /v1/auth/logout:
 *   post:
 *     summary: Sign out. The refresh token no longer works after this
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       "204": { $ref: '#/components/responses/Done' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "404": { $ref: '#/components/responses/NotFound' }
 */
router.post('/logout', validate(authValidation.logout), authController.logout);

/**
 * @swagger
 * /v1/auth/refresh-tokens:
 *   post:
 *     summary: Get new tokens
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken: { type: string }
 *     responses:
 *       "200": { $ref: '#/components/responses/Tokens' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "401": { $ref: '#/components/responses/Unauthorized' }
 */
router.post('/refresh-tokens', validate(authValidation.refreshTokens), authController.refreshTokens);

/**
 * @swagger
 * /v1/auth/forgot-password:
 *   post:
 *     summary: Send an email with a token for a new password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email: { type: string, format: email }
 *     responses:
 *       "204": { $ref: '#/components/responses/Done' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "404": { $ref: '#/components/responses/NotFound' }
 */
router.post('/forgot-password', validate(authValidation.forgotPassword), authController.forgotPassword);

/**
 * @swagger
 * /v1/auth/reset-password:
 *   post:
 *     summary: Set a new password with the token from the email
 *     tags: [Auth]
 *     parameters:
 *       - { in: query, name: token, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [password]
 *             properties:
 *               password: { type: string, format: password, minLength: 8, description: At least one letter and one number }
 *     responses:
 *       "204": { $ref: '#/components/responses/Done' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "401": { $ref: '#/components/responses/Unauthorized' }
 */
router.post('/reset-password', validate(authValidation.resetPassword), authController.resetPassword);

/**
 * @swagger
 * /v1/auth/send-verification-email:
 *   post:
 *     summary: Send an email with a token that proves the address
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "204": { $ref: '#/components/responses/Done' }
 *       "401": { $ref: '#/components/responses/Unauthorized' }
 */
router.post('/send-verification-email', auth(), authController.sendVerificationEmail);

/**
 * @swagger
 * /v1/auth/verify-email:
 *   post:
 *     summary: Prove the address with the token from the email
 *     tags: [Auth]
 *     parameters:
 *       - { in: query, name: token, required: true, schema: { type: string } }
 *     responses:
 *       "204": { $ref: '#/components/responses/Done' }
 *       "400": { $ref: '#/components/responses/Invalid' }
 *       "401": { $ref: '#/components/responses/Unauthorized' }
 */
router.post('/verify-email', validate(authValidation.verifyEmail), authController.verifyEmail);

module.exports = router;
