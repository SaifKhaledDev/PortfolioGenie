const AppError = require('../utils/AppError');

const authorizeOwnership = (getOwnerId) => async (req, res, next) => {
  try {
    const ownerId = await getOwnerId(req);
    if (!ownerId || String(ownerId) !== String(req.user._id)) {
      return next(new AppError('You do not have permission to access this resource', 403, 'FORBIDDEN'));
    }
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { authorizeOwnership };
