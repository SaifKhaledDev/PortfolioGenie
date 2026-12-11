const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const userService = require('./user.service');

const getProfile = catchAsync(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  return sendResponse(res, {
    message: 'User profile retrieved successfully',
    data: { user },
  });
});

const updateProfile = catchAsync(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body);
  return sendResponse(res, {
    message: 'User profile updated successfully',
    data: { user },
  });
});

const uploadAvatar = catchAsync(async (req, res) => {
  const user = await userService.updateAvatar(req.user._id, req.file);
  return sendResponse(res, {
    message: 'Avatar uploaded successfully',
    data: { user },
  });
});

module.exports = {
  getProfile,
  updateProfile,
  uploadAvatar,
};
