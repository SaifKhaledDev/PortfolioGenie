const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const aiController = require('./ai.controller');
const {
  improveDescriptionSchema,
  handleSuggestionSchema,
  improveAboutMeSchema,
} = require('./ai.validation');

const router = express.Router();

router.use(authenticate);

router.post(
  '/improve-description',
  validate(improveDescriptionSchema),
  aiController.improveDescription
);
router.patch(
  '/suggestions/:projectId',
  validate(handleSuggestionSchema),
  aiController.handleSuggestion
);
router.post('/improve-about-me', validate(improveAboutMeSchema), aiController.improveAboutMe);

module.exports = router;
