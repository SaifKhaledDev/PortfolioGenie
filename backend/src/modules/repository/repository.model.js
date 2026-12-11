const mongoose = require('mongoose');

const repositorySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    githubRepoId: {
      type: Number,
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    htmlUrl: {
      type: String,
      required: true,
    },
    homepage: {
      type: String,
      default: '',
    },
    defaultBranch: {
      type: String,
      default: 'main',
    },
    primaryLanguage: {
      type: String,
      default: '',
    },
    languages: {
      type: [String],
      default: [],
    },
    topics: {
      type: [String],
      default: [],
    },
    stars: {
      type: Number,
      default: 0,
    },
    forks: {
      type: Number,
      default: 0,
    },
    isFork: {
      type: Boolean,
      default: false,
    },
    githubUpdatedAt: {
      type: Date,
      default: null,
    },
    syncedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

repositorySchema.index({ owner: 1, githubRepoId: 1 }, { unique: true });
repositorySchema.index({ owner: 1, primaryLanguage: 1 });
repositorySchema.index({ owner: 1, githubUpdatedAt: -1 });

const Repository = mongoose.model('Repository', repositorySchema);

module.exports = Repository;
