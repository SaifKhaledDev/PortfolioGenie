// Vercel serverless entry: reuses one MongoDB connection across requests
const app = require('../src/app');
const connectDatabase = require('../src/config/database');
const User = require('../src/modules/user/user.model');

let dbPromise = null;

// The users collection still has an old unique index on "email" that the
// current schema no longer defines. GitHub users with a private email all get
// email "" and collide on it, so drop that stale index once per cold start.
const dropStaleEmailIndex = async () => {
  try {
    const indexes = await User.collection.indexes();
    for (const idx of indexes) {
      const keys = Object.keys(idx.key || {});
      if (idx.unique && keys.length === 1 && keys[0] === 'email') {
        await User.collection.dropIndex(idx.name);
        console.log(`Dropped stale unique index ${idx.name} on users.email`);
      }
    }
  } catch (err) {
    console.error('Could not check users indexes:', err.message);
  }
};

module.exports = async (req, res) => {
  try {
    if (!dbPromise) {
      dbPromise = connectDatabase().then(async (conn) => {
        await dropStaleEmailIndex();
        return conn;
      });
    }
    await dbPromise;
  } catch (err) {
    dbPromise = null;
    console.error('MongoDB connection failed:', err);
    return res.status(500).json({ status: 'error', message: 'Database connection failed' });
  }
  return app(req, res);
};
