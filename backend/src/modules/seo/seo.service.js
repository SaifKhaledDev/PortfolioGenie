const env = require('../../config/env');
const Portfolio = require('../portfolio/portfolio.model');
const AppError = require('../../utils/AppError');
const { getOrCreatePortfolio } = require('../portfolio/portfolio.service');

const buildCanonicalUrl = (slug) => {
  const base = (env.publicPortfolioBaseUrl || '').replace(/\/+$/, '');
  return `${base}/${slug}`;
};

const updateSeoSettings = async (userId, seoData) => {
  const portfolio = await getOrCreatePortfolio(userId);
  const canonicalUrl = portfolio.slug ? buildCanonicalUrl(portfolio.slug) : '';

  portfolio.seo = {
    ...portfolio.seo.toObject(),
    ...seoData,
    canonicalUrl,
  };

  await portfolio.save();
  return portfolio.seo;
};

const getPublicMetadata = async (slug) => {
  const portfolio = await Portfolio.findOne({ slug: slug.toLowerCase(), isPublished: true });
  if (!portfolio) {
    throw new AppError('Published portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  const canonicalUrl = buildCanonicalUrl(portfolio.slug);
  const fullName = portfolio.personalInfo?.fullName || portfolio.slug;
  const title = portfolio.seo?.title || `${fullName} — Developer Portfolio`;
  const description =
    portfolio.seo?.description ||
    portfolio.personalInfo?.headline ||
    portfolio.personalInfo?.bio?.slice(0, 160) ||
    `Explore ${fullName}'s software engineering projects and skills.`;
  const ogImage = portfolio.seo?.ogImage || portfolio.personalInfo?.avatarUrl || '';

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: fullName,
    description,
    url: canonicalUrl,
    image: ogImage || undefined,
    sameAs: [
      portfolio.contact?.github,
      portfolio.contact?.linkedin,
      portfolio.contact?.twitter,
      portfolio.contact?.website,
    ].filter(Boolean),
  };

  return {
    title,
    description,
    keywords: portfolio.seo?.keywords || [],
    canonicalUrl,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: 'website',
      image: ogImage,
    },
    structuredData,
  };
};

const generateSitemapXml = async () => {
  const published = await Portfolio.find({ isPublished: true, slug: { $ne: null } })
    .select('slug updatedAt')
    .lean();

  const urls = published
    .map((p) => {
      const loc = buildCanonicalUrl(p.slug);
      const lastmod = p.updatedAt ? new Date(p.updatedAt).toISOString() : new Date().toISOString();
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
};

const generateRobotsTxt = () => {
  const base = (env.publicPortfolioBaseUrl || '').replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\nSitemap: ${base}/api/seo/sitemap.xml\n`;
};

module.exports = {
  buildCanonicalUrl,
  updateSeoSettings,
  getPublicMetadata,
  generateSitemapXml,
  generateRobotsTxt,
};
