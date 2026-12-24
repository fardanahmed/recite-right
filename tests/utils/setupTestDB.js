const os = require('os');
const mongoose = require('mongoose');
const config = require('../../src/config/config');

const setupTestDB = () => {
  beforeAll(async () => {
    // The driver loads os with import(), which Jest can't run, so it is handed over here.
    await mongoose.connect(config.mongoose.url, { ...config.mongoose.options, runtimeAdapters: { os } });
  });

  beforeEach(async () => {
    await Promise.all(Object.values(mongoose.connection.collections).map(async (collection) => collection.deleteMany()));
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });
};

module.exports = setupTestDB;
