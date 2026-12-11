const { z } = require('zod');

const updateSeoSchema = z.object({
  body: z.object({
    title: z.string().trim().max(70, 'SEO title must be 70 characters or fewer').optional(),
    description: z
      .string()
      .trim()
      .max(160, 'Meta description must be 160 characters or fewer')
      .optional(),
    ogImage: z.string().trim().url('Invalid Open Graph image URL').or(z.literal('')).optional(),
    keywords: z.array(z.string().trim().min(1)).max(15).optional(),
  }),
});

const slugParamSchema = z.object({
  params: z.object({
    slug: z.string().trim().min(3).max(60),
  }),
});

module.exports = {
  updateSeoSchema,
  slugParamSchema,
};
