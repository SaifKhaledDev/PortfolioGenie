const mongoose = require('mongoose');
const env = require('./env');

const connectDatabase = async () => {
  if (!env.databaseUrl) {
    throw new Error('DATABASE_URL is not defined in environment variables');
  }

  const conn = await mongoose.connect(env.databaseUrl);
  return conn;
};

module.exports = connectDatabase;
