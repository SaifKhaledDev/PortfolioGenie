const Repository = require('./repository.model');
const Portfolio = require('../portfolio/portfolio.model');
const AppError = require('../../utils/AppError');

const listRepositories = async (userId, { search, language, sort, page, limit }) => {
  const filter = { owner: userId };

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  if (language) {
    filter.primaryLanguage = { $regex: `^${language}$`, $options: 'i' };
  }

  const sortMap = {
    updated_desc: { githubUpdatedAt: -1 },
    updated_asc: { githubUpdatedAt: 1 },
    stars_desc: { stars: -1 },
  };

  const skip = (page - 1) * limit;

  const [repositories, total] = await Promise.all([
    Repository.find(filter)
      .sort(sortMap[sort] || { githubUpdatedAt: -1 })
      .skip(skip)
      .limit(limit),
    Repository.countDocuments(filter),
  ]);

  return {
    repositories,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

const selectRepositoriesForPortfolio = async (userId, repositoryIds) => {
  const uniqueIds = [...new Set(repositoryIds)];
  if (uniqueIds.length !== repositoryIds.length) {
    throw new AppError('Duplicate repository IDs are not allowed', 400, 'DUPLICATE_REPOSITORIES');
  }

  const repos = await Repository.find({
    _id: { $in: uniqueIds },
    owner: userId,
  });

  if (repos.length !== uniqueIds.length) {
    throw new AppError(
      'One or more repositories were not found or do not belong to you',
      404,
      'REPOSITORY_NOT_FOUND'
    );
  }

  const repoMap = new Map(repos.map((r) => [String(r._id), r]));

  let portfolio = await Portfolio.findOne({ owner: userId });
  if (!portfolio) {
    portfolio = new Portfolio({ owner: userId });
  }

  const existingByRepoId = new Map(
    portfolio.projects
      .filter((p) => p.repository)
      .map((p) => [String(p.repository), p])
  );

  portfolio.projects = uniqueIds.map((id, index) => {
    const repo = repoMap.get(id);
    const existing = existingByRepoId.get(id);

    return {
      repository: repo._id,
      order: index,
      title: existing?.title || repo.name,
      description: existing?.description || repo.description || '',
      technologies:
        existing?.technologies?.length > 0
          ? existing.technologies
          : repo.languages?.length > 0
            ? repo.languages
            : repo.primaryLanguage
              ? [repo.primaryLanguage]
              : [],
      liveUrl: existing?.liveUrl || repo.homepage || '',
      repoUrl: repo.htmlUrl,
      aiSuggestion: existing?.aiSuggestion || null,
    };
  });

  await portfolio.save();
  return portfolio.projects;
};

module.exports = {
  listRepositories,
  selectRepositoriesForPortfolio,
};
