const express = require('express');
const request = require('supertest');
const httpStatus = require('http-status');
const app = require('../../src/app');
const docsRoute = require('../../src/routes/v1/docs.route');
const config = require('../../src/config/config');

describe('Docs routes', () => {
  describe('GET /v1/docs', () => {
    test('should return 404 when running in production', async () => {
      config.env = 'production';
      await request(app).get('/v1/docs').send().expect(httpStatus.NOT_FOUND);
      config.env = process.env.NODE_ENV;
    });

    test('should list the routes, not an empty page', async () => {
      const docs = express().use('/v1/docs', docsRoute);
      await request(docs).get('/v1/docs/').send().expect(httpStatus.OK);
      const res = await request(docs).get('/v1/docs/swagger-ui-init.js').send();
      expect(res.text).toContain('"/v1/quiz"');
      expect(res.text).toContain('"/v1/surah/get-surah/{surahId}"');
    });
  });
});
