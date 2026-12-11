const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  });

  if (!result.success) {
    const formattedErrors = {};
    for (const issue of result.error.issues) {
      const path = issue.path.join('.') || 'request';
      formattedErrors[path] = issue.message;
    }

    return next(
      new AppError('Validation failed', 400, 'VALIDATION_ERROR', formattedErrors)
    );
  }

  if (result.data.body) req.body = result.data.body;
  if (result.data.params) req.params = result.data.params;
  if (result.data.query) {
    Object.assign(req.query, result.data.query);
  }

  next();
};

module.exports = validate;
