const { z } = require('zod');

const syncRepositoriesSchema = z.object({
  body: z.object({}).optional(),
});

module.exports = { syncRepositoriesSchema };
