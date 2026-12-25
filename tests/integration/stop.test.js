const { execFile } = require('child_process');
const { promisify } = require('util');

test('a stop signal ends the app, also with the database still connected', async () => {
  const script = `
    const app = require('./src/app');
    const { listen } = app;
    app.listen = (port, ready) => listen.call(app, 0, () => { ready(); process.emit('SIGTERM'); });
    require('./src/index');`;
  // Fails when the exit code is not 0, or when the time is over.
  await promisify(execFile)(process.execPath, ['-e', script], { timeout: 15000 });
}, 20000);
