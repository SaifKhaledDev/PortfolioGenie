const { z } = require('zod');

const listRepositoriesSchema = z.object({
  query: z.object({
    search: z.string().trim().optional(),
    language: z.string().trim().optional(),
    sort: z.enum(['updated_desc', 'updated_asc', 'stars_desc']).optional().default('updated_desc'),
    page: z.coerce.number().int().min(1).optional().default(1),
    limit: z.coerce.number().int().min(1).max(50).optional().default(20),
  }),
});

const selectRepositoriesSchema = z.object({
  body: z.object({
    repositoryIds: z
      .array(z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid repository ID'))
      .min(3, 'You must select at least 3 projects')
      .max(6, 'You can select at most 6 projects'),
  }),
});

module.exports = {
  listRepositoriesSchema,
  selectRepositoriesSchema,
};
