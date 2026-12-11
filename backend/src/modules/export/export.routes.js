const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const exportController = require('./export.controller');
const { exportZipSchema } = require('./export.validation');

const router = express.Router();

router.use(authenticate);

router.get('/zip', validate(exportZipSchema), exportController.exportZip);

module.exports = router;
