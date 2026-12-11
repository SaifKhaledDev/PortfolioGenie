const Portfolio = require('./portfolio.model');
const User = require('../user/user.model');
const AppError = require('../../utils/AppError');
const { uploadImageBuffer } = require('../../services/cloudinaryService');

const getOrCreatePortfolio = async (userId) => {
  let portfolio = await Portfolio.findOne({ owner: userId });
  if (!portfolio) {
    const user = await User.findById(userId);
    portfolio = await Portfolio.create({
      owner: userId,
      personalInfo: {
        fullName: user?.displayName || user?.username || '',
        bio: user?.bio || '',
        avatarUrl: user?.avatarUrl || '',
      },
      contact: {
        email: user?.email || '',
        location: user?.location || '',
        github: user?.githubProfileUrl || '',
        website: user?.website || '',
      },
    });
  }
  return portfolio;
};

const getPortfolioPreview = async (userId) => {
  const portfolio = await getOrCreatePortfolio(userId);
  const sortedProjects = [...portfolio.projects].sort((a, b) => a.order - b.order);
  return {
    ...portfolio.toObject(),
    projects: sortedProjects,
  };
};

const updatePersonalInfo = async (userId, personalInfo) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.personalInfo = {
    ...portfolio.personalInfo.toObject(),
    ...personalInfo,
  };
  await portfolio.save();
  return portfolio;
};

const updateProjects = async (userId, projects) => {
  const portfolio = await getOrCreatePortfolio(userId);
  const existingById = new Map(portfolio.projects.map((p) => [String(p._id), p]));

  portfolio.projects = projects.map((proj, index) => {
    const existing = proj._id ? existingById.get(String(proj._id)) : null;
    return {
      ...(proj._id ? { _id: proj._id } : {}),
      repository: proj.repository ?? existing?.repository ?? null,
      order: proj.order ?? index,
      title: proj.title,
      description: proj.description,
      technologies: proj.technologies,
      liveUrl: proj.liveUrl,
      repoUrl: proj.repoUrl,
      imageUrl: proj.imageUrl || existing?.imageUrl || '',
      aiSuggestion: existing?.aiSuggestion || null,
    };
  });

  await portfolio.save();
  return portfolio.projects;
};

const updateAboutMe = async (userId, aboutMe) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.aboutMe = aboutMe;
  await portfolio.save();
  return { aboutMe: portfolio.aboutMe };
};

const updateExperience = async (userId, experience) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.experience = experience;
  await portfolio.save();
  return portfolio.experience;
};

const uploadProjectImage = async (file) => {
  if (!file || !file.buffer) {
    throw new AppError('Image file is required', 400, 'FILE_REQUIRED');
  }
  const { url } = await uploadImageBuffer(file.buffer, 'portfoliogenie/projects');
  return { imageUrl: url };
};

const updateSkills = async (userId, skills) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.skills = skills;
  await portfolio.save();
  return portfolio.skills;
};

const updateContact = async (userId, contact) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.contact = {
    ...portfolio.contact.toObject(),
    ...contact,
  };
  await portfolio.save();
  return portfolio.contact;
};

const updateTheme = async (userId, theme) => {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.theme = theme;
  await portfolio.save();
  return { theme: portfolio.theme };
};

module.exports = {
  getOrCreatePortfolio,
  getPortfolioPreview,
  updatePersonalInfo,
  updateAboutMe,
  updateExperience,
  uploadProjectImage,
  updateProjects,
  updateSkills,
  updateContact,
  updateTheme,
};
