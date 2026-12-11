const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const repositoryService = require('./repository.service');

const listRepositories = catchAsync(async (req, res) => {
  const result = await repositoryService.listRepositories(req.user._id, req.query);
  return sendResponse(res, {
    message: 'Repositories retrieved successfully',
    data: result,
  });
});

const selectRepositories = catchAsync(async (req, res) => {
  const projects = await repositoryService.selectRepositoriesForPortfolio(
    req.user._id,
    req.body.repositoryIds
  );
  return sendResponse(res, {
    message: 'Portfolio projects updated successfully',
    data: { projects },
  });
});

module.exports = {
  listRepositories,
  selectRepositories,
};
