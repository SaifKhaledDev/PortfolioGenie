const env = require('../config/env');
const User = require('../modules/user/user.model');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');
const { verifyJwtToken } = require('../utils/generateToken');

const authenticate = catchAsync(async (req, res, next) => {
  const token = req.cookies?.[env.cookieName];

  if (!token) {
    return next(new AppError('Authentication required', 401, 'UNAUTHORIZED'));
  }

  let decoded;
  try {
    decoded = verifyJwtToken(token);
  } catch (err) {
    return next(new AppError('Invalid or expired session', 401, 'INVALID_TOKEN'));
  }

  const user = await User.findById(decoded.userId);
  if (!user) {
    return next(new AppError('User no longer exists', 401, 'UNAUTHORIZED'));
  }

  req.user = user;
  next();
});

module.exports = authenticate;
