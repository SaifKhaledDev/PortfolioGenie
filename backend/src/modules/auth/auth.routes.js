const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const authController = require('./auth.controller');
const { githubCallbackSchema } = require('./auth.validation');

const router = express.Router();

router.get('/github', authController.githubLogin);
router.get('/github/callback', validate(githubCallbackSchema), authController.githubCallback);
router.post('/logout', authenticate, authController.logout);
router.get('/me', authenticate, authController.getMe);

module.exports = router;
