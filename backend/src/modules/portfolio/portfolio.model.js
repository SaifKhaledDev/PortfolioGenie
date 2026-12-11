const mongoose = require('mongoose');

const aiSuggestionSchema = new mongoose.Schema(
  {
    suggestedDescription: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
    generatedAt: { type: Date, default: null },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    repository: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Repository',
      default: null,
    },
    order: {
      type: Number,
      required: true,
      min: 0,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    description: {
      type: String,
      default: '',
      maxlength: 2000,
    },
    technologies: {
      type: [String],
      default: [],
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    repoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    aiSuggestion: {
      type: aiSuggestionSchema,
      default: null,
    },
  },
  { _id: true }
);

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true, maxlength: 120 },
    company: { type: String, required: true, trim: true, maxlength: 120 },
    period: { type: String, trim: true, default: '', maxlength: 80 },
    description: { type: String, trim: true, default: '', maxlength: 1500 },
  },
  { _id: true }
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    category: { type: String, trim: true, default: 'General', maxlength: 60 },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'intermediate',
    },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    slug: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },
    publicUrl: {
      type: String,
      default: '',
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    personalInfo: {
      fullName: { type: String, trim: true, default: '', maxlength: 100 },
      headline: { type: String, trim: true, default: '', maxlength: 160 },
      bio: { type: String, trim: true, default: '', maxlength: 1500 },
      avatarUrl: { type: String, trim: true, default: '' },
    },
    aboutMe: {
      type: String,
      trim: true,
      default: '',
      maxlength: 3000,
    },
    experience: {
      type: [experienceSchema],
      default: [],
    },
    projects: {
      type: [projectSchema],
      default: [],
    },
    skills: {
      type: [skillSchema],
      default: [],
    },
    contact: {
      email: { type: String, trim: true, lowercase: true, default: '' },
      phone: { type: String, trim: true, default: '' },
      location: { type: String, trim: true, default: '', maxlength: 100 },
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
    },
    theme: {
      type: String,
      enum: ['minimal', 'modern', 'developer', 'creative'],
      default: 'minimal',
    },
    seo: {
      title: { type: String, trim: true, default: '', maxlength: 70 },
      description: { type: String, trim: true, default: '', maxlength: 160 },
      ogImage: { type: String, trim: true, default: '' },
      canonicalUrl: { type: String, trim: true, default: '' },
      keywords: { type: [String], default: [] },
    },
  },
  {
    timestamps: true,
  }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

module.exports = Portfolio;
