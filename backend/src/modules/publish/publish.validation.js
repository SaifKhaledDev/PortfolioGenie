const { z } = require('zod');

const checkSlugSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(1, 'Slug is required').max(80),
  }),
});

const publishPortfolioSchema = z.object({
  body: z.object({
    slug: z.string().trim().min(3, 'Slug must be at least 3 characters').max(60).optional(),
  }),
});

const getPublicPortfolioSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(3).max(60),
  }),
});

module.exports = {
  checkSlugSchema,
  publishPortfolioSchema,
  getPublicPortfolioSchema,
};
