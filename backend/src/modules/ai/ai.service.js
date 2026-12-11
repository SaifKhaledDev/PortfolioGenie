const Portfolio = require('../portfolio/portfolio.model');
const AppError = require('../../utils/AppError');
const { generateImprovedDescription } = require('../../services/aiService');

const improveProjectDescription = async (userId, projectId) => {
  const portfolio = await Portfolio.findOne({ owner: userId });
  if (!portfolio) {
    throw new AppError('Portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  const project = portfolio.projects.id(projectId);
  if (!project) {
    throw new AppError('Project not found in your portfolio', 404, 'PROJECT_NOT_FOUND');
  }

  const suggestedDescription = await generateImprovedDescription({
    title: project.title,
    currentDescription: project.description,
    technologies: project.technologies,
  });

  project.aiSuggestion = {
    suggestedDescription,
    status: 'pending',
    generatedAt: new Date(),
  };

  await portfolio.save();

  return {
    projectId: project._id,
    currentDescription: project.description,
    aiSuggestion: project.aiSuggestion,
  };
};

const handleSuggestion = async (userId, projectId, { action, editedDescription }) => {
  const portfolio = await Portfolio.findOne({ owner: userId });
  if (!portfolio) {
    throw new AppError('Portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  const project = portfolio.projects.id(projectId);
  if (!project) {
    throw new AppError('Project not found in your portfolio', 404, 'PROJECT_NOT_FOUND');
  }

  if (!project.aiSuggestion || !project.aiSuggestion.suggestedDescription) {
    throw new AppError('No AI suggestion found for this project', 404, 'SUGGESTION_NOT_FOUND');
  }

  if (action === 'accept') {
    project.description = project.aiSuggestion.suggestedDescription;
    project.aiSuggestion.status = 'accepted';
  } else if (action === 'edit') {
    project.description = editedDescription;
    project.aiSuggestion.status = 'accepted';
  } else if (action === 'reject') {
    project.aiSuggestion.status = 'rejected';
  }

  await portfolio.save();

  return {
    projectId: project._id,
    description: project.description,
    aiSuggestion: project.aiSuggestion,
  };
};

const improveAboutMe = async (aboutMe) => {
  const suggestedAboutMe = await generateImprovedDescription({
    title: 'About Me (Developer Bio)',
    currentDescription: aboutMe,
    technologies: [],
  });
  return { suggestedAboutMe };
};

module.exports = {
  improveProjectDescription,
  handleSuggestion,
  improveAboutMe,
};
