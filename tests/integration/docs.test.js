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

    test('should describe every route, and refer to nothing that is not there', async () => {
      const docs = express().use('/v1/docs', docsRoute);
      await request(docs).get('/v1/docs/').send().expect(httpStatus.OK);
      const { text } = await request(docs).get('/v1/docs/swagger-ui-init.js').send();
      const { swaggerDoc } = JSON.parse(
        text.slice(text.indexOf('{', text.indexOf('var options')), text.indexOf('\n};') + 2),
      );

      const described = Object.entries(swaggerDoc.paths).flatMap(([path, methods]) =>
        Object.keys(methods).map((method) => `${method} ${path}`),
      );
      const routes = ['auth', 'users', 'surah', 'search', 'quiz'].flatMap((name) =>
        require(`../../src/routes/v1/${name.replace('users', 'user')}.route`).stack.flatMap(({ route }) =>
          Object.keys(route.methods).map((method) =>
            `${method} /v1/${name}${route.path}`.replace(/:(\w+)/g, '{$1}').replace(/\/$/, ''),
          ),
        ),
      );
      expect(described.sort()).toEqual(routes.sort());

      const all = JSON.stringify(swaggerDoc);
      expect(all).not.toContain(':null'); // What a comma without quotes leaves behind.
      for (const [, kind, name] of all.matchAll(/#\/components\/(\w+)\/(\w+)/g))
        expect(swaggerDoc.components[kind]).toHaveProperty(name);
    });
  });
});
