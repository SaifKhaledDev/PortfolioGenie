const catchAsync = require('../../utils/catchAsync');
const exportService = require('./export.service');

const exportZip = catchAsync(async (req, res) => {
  await exportService.streamPortfolioZip(req.user._id, res);
});

module.exports = { exportZip };
