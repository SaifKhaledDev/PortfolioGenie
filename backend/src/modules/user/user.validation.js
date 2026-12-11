const { z } = require('zod');

const updateProfileSchema = z.object({
  body: z.object({
    displayName: z.string().trim().min(1, 'Display name cannot be empty').max(100).optional(),
    bio: z.string().trim().max(500).optional(),
    location: z.string().trim().max(100).optional(),
    website: z.string().trim().url('Invalid website URL').or(z.literal('')).optional(),
  }),
});

module.exports = { updateProfileSchema };
