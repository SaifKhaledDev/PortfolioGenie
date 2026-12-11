const express = require('express');
const sendResponse = require('../utils/sendResponse');

const authRoutes = require('../modules/auth/auth.routes');
const userRoutes = require('../modules/user/user.routes');
const githubRoutes = require('../modules/github/github.routes');
const repositoryRoutes = require('../modules/repository/repository.routes');
const portfolioRoutes = require('../modules/portfolio/portfolio.routes');
const aiRoutes = require('../modules/ai/ai.routes');
const seoRoutes = require('../modules/seo/seo.routes');
const publishRoutes = require('../modules/publish/publish.routes');
const exportRoutes = require('../modules/export/export.routes');

const router = express.Router();

router.get('/health', (req, res) => {
  return sendResponse(res, {
    message: 'PortfolioGenie API is healthy',
    data: { uptime: process.uptime(), timestamp: new Date().toISOString() },
  });
});

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/github', githubRoutes);
router.use('/repositories', repositoryRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/ai', aiRoutes);
router.use('/seo', seoRoutes);
router.use('/publish', publishRoutes);
router.use('/export', exportRoutes);

module.exports = router;
