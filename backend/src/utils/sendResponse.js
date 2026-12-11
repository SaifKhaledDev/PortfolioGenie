const sendResponse = (res, { statusCode = 200, message = 'Operation completed successfully', data = {} }) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data,
  });
};

module.exports = sendResponse;
