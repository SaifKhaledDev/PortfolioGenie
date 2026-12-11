const { z } = require('zod');

const githubCallbackSchema = z.object({
  query: z.object({
    code: z.string().min(1, 'Authorization code is required'),
    state: z.string().min(1, 'OAuth state is required'),
  }),
});

module.exports = { githubCallbackSchema };
