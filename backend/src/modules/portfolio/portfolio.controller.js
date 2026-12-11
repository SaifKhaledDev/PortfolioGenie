const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const portfolioService = require('./portfolio.service');

const getPortfolio = catchAsync(async (req, res) => {
  const portfolio = await portfolioService.getOrCreatePortfolio(req.user._id);
  return sendResponse(res, {
    message: 'Portfolio retrieved successfully',
    data: { portfolio },
  });
});

const getPreview = catchAsync(async (req, res) => {
  const preview = await portfolioService.getPortfolioPreview(req.user._id);
  return sendResponse(res, {
    message: 'Portfolio preview retrieved successfully',
    data: { portfolio: preview },
  });
});

const updatePersonalInfo = catchAsync(async (req, res) => {
  const portfolio = await portfolioService.updatePersonalInfo(req.user._id, req.body);
  return sendResponse(res, {
    message: 'Personal information updated successfully',
    data: { personalInfo: portfolio.personalInfo },
  });
});

const updateAboutMe = catchAsync(async (req, res) => {
  const result = await portfolioService.updateAboutMe(req.user._id, req.body.aboutMe);
  return sendResponse(res, {
    message: 'About Me updated successfully',
    data: result,
  });
});

const updateExperience = catchAsync(async (req, res) => {
  const experience = await portfolioService.updateExperience(req.user._id, req.body.experience);
  return sendResponse(res, {
    message: 'Experience updated successfully',
    data: { experience },
  });
});

const uploadProjectImage = catchAsync(async (req, res) => {
  const result = await portfolioService.uploadProjectImage(req.file);
  return sendResponse(res, {
    message: 'Project image uploaded successfully',
    data: result,
  });
});

const updateProjects = catchAsync(async (req, res) => {
  const projects = await portfolioService.updateProjects(req.user._id, req.body.projects);
  return sendResponse(res, {
    message: 'Projects updated successfully',
    data: { projects },
  });
});

const updateSkills = catchAsync(async (req, res) => {
  const skills = await portfolioService.updateSkills(req.user._id, req.body.skills);
  return sendResponse(res, {
    message: 'Skills updated successfully',
    data: { skills },
  });
});

const updateContact = catchAsync(async (req, res) => {
  const contact = await portfolioService.updateContact(req.user._id, req.body);
  return sendResponse(res, {
    message: 'Contact information updated successfully',
    data: { contact },
  });
});

const updateTheme = catchAsync(async (req, res) => {
  const result = await portfolioService.updateTheme(req.user._id, req.body.theme);
  return sendResponse(res, {
    message: 'Theme updated successfully',
    data: result,
  });
});

module.exports = {
  getPortfolio,
  getPreview,
  updatePersonalInfo,
  updateAboutMe,
  updateExperience,
  uploadProjectImage,
  updateProjects,
  updateSkills,
  updateContact,
  updateTheme,
};
