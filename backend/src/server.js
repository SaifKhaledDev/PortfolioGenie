const app = require('./app');
const env = require('./config/env');
const connectDatabase = require('./config/database');

const startServer = async () => {
  try {
    await connectDatabase();
    console.log('MongoDB connected successfully');

    const server = app.listen(env.port, () => {
      console.log(`PortfolioGenie backend running on port ${env.port} (${env.nodeEnv})`);
    });

    process.on('unhandledRejection', (err) => {
      console.error('Unhandled Rejection:', err);
      server.close(() => process.exit(1));
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
