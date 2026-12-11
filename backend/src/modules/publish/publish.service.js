const Portfolio = require('../portfolio/portfolio.model');
const AppError = require('../../utils/AppError');
const { slugify, isValidSlug } = require('../../utils/slugify');
const { buildCanonicalUrl, getPublicMetadata } = require('../seo/seo.service');

const checkSlugAvailability = async (userId, rawSlug) => {
  const normalized = slugify(rawSlug);
  if (!isValidSlug(normalized)) {
    return {
      slug: normalized,
      available: false,
      reason: 'Slug must be 3-60 characters and contain only lowercase letters, numbers, and hyphens',
    };
  }

  const existing = await Portfolio.findOne({ slug: normalized, owner: { $ne: userId } }).select('_id');
  return {
    slug: normalized,
    available: !existing,
    reason: existing ? 'Slug is already taken' : null,
  };
};

const publishPortfolio = async (userId, rawSlug) => {
  const portfolio = await Portfolio.findOne({ owner: userId });
  if (!portfolio) {
    throw new AppError('Portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  if (portfolio.projects.length < 3 || portfolio.projects.length > 6) {
    throw new AppError(
      'Portfolio must have between 3 and 6 projects before publishing',
      400,
      'INVALID_PROJECT_COUNT'
    );
  }

  const targetSlug = slugify(rawSlug || portfolio.slug || portfolio.personalInfo?.fullName || '');
  if (!isValidSlug(targetSlug)) {
    throw new AppError(
      'A valid slug (3-60 lowercase alphanumeric characters or hyphens) is required to publish',
      400,
      'INVALID_SLUG'
    );
  }

  const conflict = await Portfolio.findOne({ slug: targetSlug, owner: { $ne: userId } }).select('_id');
  if (conflict) {
    throw new AppError('This portfolio slug is already taken', 409, 'SLUG_TAKEN');
  }

  const publicUrl = buildCanonicalUrl(targetSlug);

  portfolio.slug = targetSlug;
  portfolio.publicUrl = publicUrl;
  portfolio.isPublished = true;
  portfolio.publishedAt = portfolio.publishedAt || new Date();
  portfolio.seo = {
    ...portfolio.seo.toObject(),
    canonicalUrl: publicUrl,
  };

  await portfolio.save();

  return {
    isPublished: portfolio.isPublished,
    slug: portfolio.slug,
    publicUrl: portfolio.publicUrl,
    publishedAt: portfolio.publishedAt,
  };
};

const unpublishPortfolio = async (userId) => {
  const portfolio = await Portfolio.findOneAndUpdate(
    { owner: userId },
    { $set: { isPublished: false } },
    { new: true }
  );

  if (!portfolio) {
    throw new AppError('Portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  return {
    isPublished: portfolio.isPublished,
    slug: portfolio.slug,
  };
};

const getPublicPortfolioBySlug = async (slug) => {
  const portfolio = await Portfolio.findOne({
    slug: slug.toLowerCase(),
    isPublished: true,
  }).lean();

  if (!portfolio) {
    throw new AppError('Published portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  const seoMetadata = await getPublicMetadata(portfolio.slug);

  const publicProjects = [...(portfolio.projects || [])]
    .sort((a, b) => a.order - b.order)
    .map((p) => ({
      title: p.title,
      description: p.description,
      technologies: p.technologies || [],
      liveUrl: p.liveUrl || '',
      repoUrl: p.repoUrl || '',
      imageUrl: p.imageUrl || '',
      order: p.order,
    }));

  return {
    slug: portfolio.slug,
    publicUrl: portfolio.publicUrl,
    publishedAt: portfolio.publishedAt,
    theme: portfolio.theme,
    personalInfo: portfolio.personalInfo,
    aboutMe: portfolio.aboutMe || '',
    experience: portfolio.experience || [],
    projects: publicProjects,
    skills: portfolio.skills || [],
    contact: portfolio.contact || {},
    seo: seoMetadata,
  };
};

module.exports = {
  checkSlugAvailability,
  publishPortfolio,
  unpublishPortfolio,
  getPublicPortfolioBySlug,
};
