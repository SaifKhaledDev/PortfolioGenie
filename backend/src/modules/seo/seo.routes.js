const express = require('express');
const authenticate = require('../../middlewares/authenticate');
const validate = require('../../middlewares/validate');
const seoController = require('./seo.controller');
const { updateSeoSchema, slugParamSchema } = require('./seo.validation');

const router = express.Router();

router.patch('/', authenticate, validate(updateSeoSchema), seoController.updateSeo);
router.get('/metadata/:slug', validate(slugParamSchema), seoController.getPublicMetadata);
router.get('/sitemap.xml', seoController.getSitemap);
router.get('/robots.txt', seoController.getRobotsTxt);

module.exports = router;
