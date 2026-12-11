const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const seoService = require('./seo.service');

const updateSeo = catchAsync(async (req, res) => {
  const seo = await seoService.updateSeoSettings(req.user._id, req.body);
  return sendResponse(res, {
    message: 'SEO settings updated successfully',
    data: { seo },
  });
});

const getPublicMetadata = catchAsync(async (req, res) => {
  const metadata = await seoService.getPublicMetadata(req.params.slug);
  return sendResponse(res, {
    message: 'SEO metadata retrieved successfully',
    data: { metadata },
  });
});

const getSitemap = catchAsync(async (req, res) => {
  const xml = await seoService.generateSitemapXml();
  res.set('Content-Type', 'application/xml');
  return res.status(200).send(xml);
});

const getRobotsTxt = catchAsync(async (req, res) => {
  const txt = seoService.generateRobotsTxt();
  res.set('Content-Type', 'text/plain');
  return res.status(200).send(txt);
});

module.exports = {
  updateSeo,
  getPublicMetadata,
  getSitemap,
  getRobotsTxt,
};
