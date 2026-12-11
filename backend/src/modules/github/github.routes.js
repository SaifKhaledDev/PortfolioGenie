const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const githubController = require('./github.controller');
const { syncRepositoriesSchema } = require('./github.validation');

const router = express.Router();

router.use(authenticate);

router.get('/profile', githubController.getProfile);
router.post('/sync', validate(syncRepositoriesSchema), githubController.syncRepositories);
router.get('/sync-status', githubController.getSyncStatus);

module.exports = router;
