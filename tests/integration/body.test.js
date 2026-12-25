const request = require('supertest');
const app = require('../../src/app');
const config = require('../../src/config/config');

describe('a request body that cannot be read is the mistake of the caller, also in production', () => {
  beforeEach(() => {
    config.env = 'production';
  });
  afterEach(() => {
    config.env = 'test';
  });
  const post = (body) => request(app).post('/v1/auth/login').set('Content-Type', 'application/json').send(body);

  test('broken JSON is a 400', () => post('{"email":').expect(400));
  test('more than 1 MB is a 413', () => post(JSON.stringify({ email: 'a'.repeat(1024 * 1024) })).expect(413));
});
