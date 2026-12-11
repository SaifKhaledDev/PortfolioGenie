const env = require('./env');

// @octokit/oauth-app is ESM-only, so it is loaded with dynamic import()
let oauthAppPromise = null;

const getGitHubOAuthApp = async () => {
  if (!oauthAppPromise) {
    oauthAppPromise = import('@octokit/oauth-app').then(
      ({ OAuthApp }) =>
        new OAuthApp({
          clientType: 'oauth-app',
          clientId: env.githubClientId,
          clientSecret: env.githubClientSecret,
        })
    );
  }
  return oauthAppPromise;
};

module.exports = { getGitHubOAuthApp };
