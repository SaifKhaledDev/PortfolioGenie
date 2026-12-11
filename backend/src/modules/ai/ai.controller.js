const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const aiService = require('./ai.service');

const improveDescription = catchAsync(async (req, res) => {
  const result = await aiService.improveProjectDescription(req.user._id, req.body.projectId);
  return sendResponse(res, {
    message: 'AI description suggestion generated successfully',
    data: result,
  });
});

const handleSuggestion = catchAsync(async (req, res) => {
  const result = await aiService.handleSuggestion(
    req.user._id,
    req.params.projectId,
    req.body
  );
  return sendResponse(res, {
    message: 'AI suggestion updated successfully',
    data: result,
  });
});

const improveAboutMe = catchAsync(async (req, res) => {
  const result = await aiService.improveAboutMe(req.body.aboutMe);
  return sendResponse(res, {
    message: 'AI About Me suggestion generated successfully',
    data: result,
  });
});

module.exports = {
  improveDescription,
  handleSuggestion,
  improveAboutMe,
};
