const User = require('./user.model');
const AppError = require('../../utils/AppError');
const { uploadImageBuffer } = require('../../services/cloudinaryService');

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }
  return user;
};

const updateProfile = async (userId, updates) => {
  const allowedFields = ['displayName', 'bio', 'location', 'website'];
  const sanitized = {};
  for (const key of allowedFields) {
    if (updates[key] !== undefined) {
      sanitized[key] = updates[key];
    }
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: sanitized },
    { new: true, runValidators: true }
  );

  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }

  return user;
};

const updateAvatar = async (userId, file) => {
  if (!file || !file.buffer) {
    throw new AppError('Image file is required', 400, 'FILE_REQUIRED');
  }

  const { url } = await uploadImageBuffer(file.buffer, 'portfoliogenie/avatars');

  const user = await User.findByIdAndUpdate(
    userId,
    { $set: { avatarUrl: url } },
    { new: true }
  );

  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }

  return user;
};

module.exports = {
  getProfile,
  updateProfile,
  updateAvatar,
};
