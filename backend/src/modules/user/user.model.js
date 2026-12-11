const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    githubId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    displayName: {
      type: String,
      trim: true,
      default: '',
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    avatarUrl: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
      maxlength: 500,
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    website: {
      type: String,
      trim: true,
      default: '',
    },
    githubProfileUrl: {
      type: String,
      default: '',
    },
    encryptedGithubToken: {
      type: String,
      select: false,
      default: '',
    },
    lastGithubSyncAt: {
      type: Date,
      default: null,
    },
    githubSyncStatus: {
      type: String,
      enum: ['idle', 'syncing', 'completed', 'failed'],
      default: 'idle',
    },
    githubSyncError: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);

module.exports = User;
