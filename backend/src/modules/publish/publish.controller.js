const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const publishService = require('./publish.service');

const checkSlug = catchAsync(async (req, res) => {
  const result = await publishService.checkSlugAvailability(req.user._id, req.params.slug);
  return sendResponse(res, {
    message: 'Slug availability checked',
    data: result,
  });
});

const publish = catchAsync(async (req, res) => {
  const result = await publishService.publishPortfolio(req.user._id, req.body.slug);
  return sendResponse(res, {
    message: 'Portfolio published successfully',
    data: result,
  });
});

const unpublish = catchAsync(async (req, res) => {
  const result = await publishService.unpublishPortfolio(req.user._id);
  return sendResponse(res, {
    message: 'Portfolio unpublished successfully',
    data: result,
  });
});

const getPublicPortfolio = catchAsync(async (req, res) => {
  const portfolio = await publishService.getPublicPortfolioBySlug(req.params.slug);
  return sendResponse(res, {
    message: 'Public portfolio retrieved successfully',
    data: { portfolio },
  });
});

module.exports = {
  checkSlug,
  publish,
  unpublish,
  getPublicPortfolio,
};
