const { z } = require('zod');

const updatePersonalInfoSchema = z.object({
  body: z.object({
    fullName: z.string().trim().max(100).optional(),
    headline: z.string().trim().max(160).optional(),
    bio: z.string().trim().max(1500).optional(),
    avatarUrl: z.string().trim().url('Invalid avatar URL').or(z.literal('')).optional(),
  }),
});

const updateAboutMeSchema = z.object({
  body: z.object({
    aboutMe: z.string().trim().max(3000),
  }),
});

const updateExperienceSchema = z.object({
  body: z.object({
    experience: z
      .array(
        z.object({
          _id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid experience ID').optional(),
          role: z.string().trim().min(1, 'Role is required').max(120),
          company: z.string().trim().min(1, 'Company is required').max(120),
          period: z.string().trim().max(80).optional().default(''),
          description: z.string().trim().max(1500).optional().default(''),
        })
      )
      .max(30),
  }),
});

const projectItemSchema = z.object({
  _id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid project ID').optional(),
  repository: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid repository ID').nullable().optional(),
  order: z.number().int().min(0),
  title: z.string().trim().min(1, 'Project title is required').max(120),
  description: z.string().trim().max(2000).optional().default(''),
  technologies: z.array(z.string().trim().min(1)).max(20).optional().default([]),
  liveUrl: z.string().trim().url('Invalid live URL').or(z.literal('')).optional().default(''),
  repoUrl: z.string().trim().url('Invalid repo URL').or(z.literal('')).optional().default(''),
  imageUrl: z.string().trim().url('Invalid image URL').or(z.literal('')).optional().default(''),
});

const updateProjectsSchema = z.object({
  body: z.object({
    projects: z
      .array(projectItemSchema)
      .min(3, 'Portfolio must have at least 3 projects')
      .max(6, 'Portfolio can have at most 6 projects'),
  }),
});

const updateSkillsSchema = z.object({
  body: z.object({
    skills: z
      .array(
        z.object({
          name: z.string().trim().min(1, 'Skill name is required').max(60),
          category: z.string().trim().max(60).optional().default('General'),
          level: z
            .enum(['beginner', 'intermediate', 'advanced', 'expert'])
            .optional()
            .default('intermediate'),
        })
      )
      .max(50),
  }),
});

const updateContactSchema = z.object({
  body: z.object({
    email: z.string().trim().email('Invalid email').or(z.literal('')).optional(),
    phone: z.string().trim().max(30).optional(),
    location: z.string().trim().max(100).optional(),
    github: z.string().trim().url('Invalid GitHub URL').or(z.literal('')).optional(),
    linkedin: z.string().trim().url('Invalid LinkedIn URL').or(z.literal('')).optional(),
    twitter: z.string().trim().url('Invalid Twitter URL').or(z.literal('')).optional(),
    website: z.string().trim().url('Invalid website URL').or(z.literal('')).optional(),
  }),
});

const updateThemeSchema = z.object({
  body: z.object({
    theme: z.enum(['minimal', 'modern', 'developer', 'creative']),
  }),
});

module.exports = {
  updatePersonalInfoSchema,
  updateAboutMeSchema,
  updateExperienceSchema,
  updateProjectsSchema,
  updateSkillsSchema,
  updateContactSchema,
  updateThemeSchema,
};
