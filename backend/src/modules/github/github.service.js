const User = require('../user/user.model');
const Repository = require('../repository/repository.model');
const AppError = require('../../utils/AppError');
const { decryptToken } = require('../../utils/generateToken');
const {
  fetchAuthenticatedProfile,
  fetchPublicRepositories,
  fetchRepoLanguages,
} = require('../../services/githubService');

const getUserGithubToken = async (userId) => {
  const user = await User.findById(userId).select('+encryptedGithubToken');
  if (!user || !user.encryptedGithubToken) {
    throw new AppError(
      'GitHub access token not found. Please log in with GitHub again.',
      401,
      'GITHUB_TOKEN_MISSING'
    );
  }
  return decryptToken(user.encryptedGithubToken);
};

const getGitHubProfile = async (userId) => {
  const token = await getUserGithubToken(userId);
  return fetchAuthenticatedProfile(token);
};

const syncRepositories = async (userId) => {
  const lockedUser = await User.findOneAndUpdate(
    { _id: userId, githubSyncStatus: { $ne: 'syncing' } },
    { $set: { githubSyncStatus: 'syncing', githubSyncError: '' } },
    { new: true }
  ).select('+encryptedGithubToken');

  if (!lockedUser) {
    throw new AppError(
      'GitHub repository synchronization is already in progress',
      409,
      'SYNC_IN_PROGRESS'
    );
  }

  try {
    if (!lockedUser.encryptedGithubToken) {
      throw new AppError(
        'GitHub access token not found. Please log in with GitHub again.',
        401,
        'GITHUB_TOKEN_MISSING'
      );
    }

    const token = decryptToken(lockedUser.encryptedGithubToken);
    const githubRepos = await fetchPublicRepositories(token);
    const now = new Date();

    const bulkOps = [];
    let partialFailures = 0;

    for (const repo of githubRepos) {
      try {
        const ownerLogin = repo.owner?.login || lockedUser.username;
        const languages = await fetchRepoLanguages(token, ownerLogin, repo.name);

        bulkOps.push({
          updateOne: {
            filter: { owner: userId, githubRepoId: repo.id },
            update: {
              $set: {
                name: repo.name,
                fullName: repo.full_name,
                description: repo.description || '',
                htmlUrl: repo.html_url,
                homepage: repo.homepage || '',
                defaultBranch: repo.default_branch || 'main',
                primaryLanguage: repo.language || (languages[0] || ''),
                languages: languages.length > 0 ? languages : repo.language ? [repo.language] : [],
                topics: Array.isArray(repo.topics) ? repo.topics : [],
                stars: repo.stargazers_count || 0,
                forks: repo.forks_count || 0,
                isFork: Boolean(repo.fork),
                githubUpdatedAt: repo.updated_at ? new Date(repo.updated_at) : now,
                syncedAt: now,
              },
            },
            upsert: true,
          },
        });
      } catch (err) {
        partialFailures += 1;
      }
    }

    if (bulkOps.length > 0) {
      await Repository.bulkWrite(bulkOps, { ordered: false });
    }

    await User.findByIdAndUpdate(userId, {
      $set: {
        githubSyncStatus: 'completed',
        lastGithubSyncAt: now,
        githubSyncError: partialFailures > 0 ? `${partialFailures} repositories failed to sync` : '',
      },
    });

    return {
      syncedCount: bulkOps.length,
      failedCount: partialFailures,
      syncedAt: now,
    };
  } catch (err) {
    await User.findByIdAndUpdate(userId, {
      $set: {
        githubSyncStatus: 'failed',
        githubSyncError: err.message || 'Synchronization failed',
      },
    });
    throw err;
  }
};

const getSyncStatus = async (userId) => {
  const user = await User.findById(userId).select(
    'githubSyncStatus lastGithubSyncAt githubSyncError'
  );
  if (!user) {
    throw new AppError('User not found', 404, 'USER_NOT_FOUND');
  }
  return {
    status: user.githubSyncStatus,
    lastSyncedAt: user.lastGithubSyncAt,
    error: user.githubSyncError || null,
  };
};

module.exports = {
  getGitHubProfile,
  syncRepositories,
  getSyncStatus,
};
