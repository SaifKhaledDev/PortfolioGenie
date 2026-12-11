const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const publishController = require('./publish.controller');
const {
  checkSlugSchema,
  publishPortfolioSchema,
  getPublicPortfolioSchema,
} = require('./publish.validation');

const router = express.Router();

router.get(
  '/check-slug/:slug',
  authenticate,
  validate(checkSlugSchema),
  publishController.checkSlug
);
router.post('/', authenticate, validate(publishPortfolioSchema), publishController.publish);
router.post('/unpublish', authenticate, publishController.unpublish);
router.get('/:slug', validate(getPublicPortfolioSchema), publishController.getPublicPortfolio);

module.exports = router;
