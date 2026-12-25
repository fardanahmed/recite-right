test('starts in production when nothing says which mode', () => {
  const { NODE_ENV } = process.env;
  delete process.env.NODE_ENV;
  jest.isolateModules(() => expect(require('../../src/config/config').env).toBe('production'));
  process.env.NODE_ENV = NODE_ENV;
});
