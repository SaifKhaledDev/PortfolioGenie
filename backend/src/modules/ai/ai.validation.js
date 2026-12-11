const { z } = require('zod');

const improveDescriptionSchema = z.object({
  body: z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid project ID'),
  }),
});

const handleSuggestionSchema = z.object({
  params: z.object({
    projectId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid project ID'),
  }),
  body: z
    .object({
      action: z.enum(['accept', 'edit', 'reject']),
      editedDescription: z.string().trim().min(1).max(2000).optional(),
    })
    .refine((data) => data.action !== 'edit' || Boolean(data.editedDescription), {
      message: 'editedDescription is required when action is edit',
      path: ['editedDescription'],
    }),
});

const improveAboutMeSchema = z.object({
  body: z.object({
    aboutMe: z.string().trim().min(1, 'About Me text is required').max(3000),
  }),
});

module.exports = {
  improveDescriptionSchema,
  handleSuggestionSchema,
  improveAboutMeSchema,
};
