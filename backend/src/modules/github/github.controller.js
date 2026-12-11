const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const githubService = require('./github.service');

const getProfile = catchAsync(async (req, res) => {
  const profile = await githubService.getGitHubProfile(req.user._id);
  return sendResponse(res, {
    message: 'GitHub profile retrieved successfully',
    data: { profile },
  });
});

const syncRepositories = catchAsync(async (req, res) => {
  const result = await githubService.syncRepositories(req.user._id);
  return sendResponse(res, {
    message: 'GitHub repositories synchronized successfully',
    data: result,
  });
});

const getSyncStatus = catchAsync(async (req, res) => {
  const status = await githubService.getSyncStatus(req.user._id);
  return sendResponse(res, {
    message: 'GitHub sync status retrieved successfully',
    data: status,
  });
});

module.exports = {
  getProfile,
  syncRepositories,
  getSyncStatus,
};
