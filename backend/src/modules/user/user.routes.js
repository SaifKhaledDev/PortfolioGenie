const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const upload = require('../../middlewares/upload');
const userController = require('./user.controller');
const { updateProfileSchema } = require('./user.validation');

const router = express.Router();

router.use(authenticate);

router.get('/profile', userController.getProfile);
router.patch('/profile', validate(updateProfileSchema), userController.updateProfile);
router.post('/avatar', upload.single('avatar'), userController.uploadAvatar);

module.exports = router;
