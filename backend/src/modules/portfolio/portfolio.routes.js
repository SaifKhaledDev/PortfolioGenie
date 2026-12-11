const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const upload = require('../../middlewares/upload');
const portfolioController = require('./portfolio.controller');
const {
  updatePersonalInfoSchema,
  updateAboutMeSchema,
  updateExperienceSchema,
  updateProjectsSchema,
  updateSkillsSchema,
  updateContactSchema,
  updateThemeSchema,
} = require('./portfolio.validation');

const router = express.Router();

router.use(authenticate);

router.get('/', portfolioController.getPortfolio);
router.get('/preview', portfolioController.getPreview);
router.patch('/personal-info', validate(updatePersonalInfoSchema), portfolioController.updatePersonalInfo);
router.patch('/about-me', validate(updateAboutMeSchema), portfolioController.updateAboutMe);
router.patch('/experience', validate(updateExperienceSchema), portfolioController.updateExperience);
router.post('/projects/image', upload.single('image'), portfolioController.uploadProjectImage);
router.patch('/projects', validate(updateProjectsSchema), portfolioController.updateProjects);
router.patch('/skills', validate(updateSkillsSchema), portfolioController.updateSkills);
router.patch('/contact', validate(updateContactSchema), portfolioController.updateContact);
router.patch('/theme', validate(updateThemeSchema), portfolioController.updateTheme);

module.exports = router;
