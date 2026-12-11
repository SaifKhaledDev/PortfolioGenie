const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const repositoryController = require('./repository.controller');
const {
  listRepositoriesSchema,
  selectRepositoriesSchema,
} = require('./repository.validation');

const router = express.Router();

router.use(authenticate);

router.get('/', validate(listRepositoriesSchema), repositoryController.listRepositories);
router.put(
  '/selection',
  validate(selectRepositoriesSchema),
  repositoryController.selectRepositories
);

module.exports = router;
