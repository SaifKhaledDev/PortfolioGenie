const AppError = require('../utils/AppError');

// @octokit/rest is ESM-only, so it is loaded with dynamic import()
const createOctokitClient = async (accessToken) => {
  if (!accessToken) {
    throw new AppError('GitHub access token is missing. Please re-authenticate.', 401, 'GITHUB_TOKEN_MISSING');
  }
  const { Octokit } = await import('@octokit/rest');
  return new Octokit({ auth: accessToken });
};

const handleGitHubError = (err) => {
  if (err instanceof AppError) throw err;

  const status = err?.status || 502;
  const remaining = err?.response?.headers?.['x-ratelimit-remaining'];

  if (status === 403 && remaining === '0') {
    throw new AppError(
      'GitHub API rate limit exceeded. Please try again later.',
      429,
      'GITHUB_RATE_LIMIT'
    );
  }
  if (status === 401) {
    throw new AppError(
      'GitHub authorization expired or revoked. Please log in again.',
      401,
      'GITHUB_UNAUTHORIZED'
    );
  }

  throw new AppError(
    err?.message || 'Failed to communicate with GitHub API',
    status >= 400 && status < 600 ? status : 502,
    'GITHUB_API_ERROR'
  );
};

const fetchAuthenticatedProfile = async (accessToken) => {
  try {
    const octokit = await createOctokitClient(accessToken);
    const { data } = await octokit.rest.users.getAuthenticated();
    return {
      githubId: String(data.id),
      username: data.login,
      displayName: data.name || data.login,
      email: data.email || '',
      avatarUrl: data.avatar_url || '',
      bio: data.bio || '',
      location: data.location || '',
      website: data.blog || '',
      githubProfileUrl: data.html_url || '',
    };
  } catch (err) {
    handleGitHubError(err);
  }
};

const fetchPublicRepositories = async (accessToken) => {
  try {
    const octokit = await createOctokitClient(accessToken);
    const repos = await octokit.paginate(octokit.rest.repos.listForAuthenticatedUser, {
      visibility: 'public',
      affiliation: 'owner',
      sort: 'updated',
      direction: 'desc',
      per_page: 100,
    });
    return repos;
  } catch (err) {
    handleGitHubError(err);
  }
};

const fetchRepoLanguages = async (accessToken, owner, repo) => {
  try {
    const octokit = await createOctokitClient(accessToken);
    const { data } = await octokit.rest.repos.listLanguages({ owner, repo });
    return Object.keys(data || {});
  } catch (err) {
    // Non-fatal: return empty array if language breakdown fails for a single repo
    return [];
  }
};

module.exports = {
  fetchAuthenticatedProfile,
  fetchPublicRepositories,
  fetchRepoLanguages,
};
