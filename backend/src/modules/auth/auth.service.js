const crypto = require('crypto');
const env = require('../../config/env');
const { getGitHubOAuthApp } = require('../../config/github');
const User = require('../user/user.model');
const AppError = require('../../utils/AppError');
const { generateJwtToken, encryptToken } = require('../../utils/generateToken');
const { fetchAuthenticatedProfile } = require('../../services/githubService');

const getCookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: env.cookieSecure,
  sameSite: env.cookieSameSite,
  maxAge: maxAgeMs,
  path: '/',
});

const buildGitHubAuthUrl = async () => {
  const state = crypto.randomBytes(24).toString('hex');
  const oauthApp = await getGitHubOAuthApp();
  const { url } = oauthApp.getWebFlowAuthorizationUrl({
    state,
    scopes: ['read:user'],
    redirectUrl: env.githubCallbackUrl,
  });

  return { url, state };
};

const handleGitHubCallback = async ({ code, state, expectedState }) => {
  if (!expectedState || state !== expectedState) {
    throw new AppError('Invalid OAuth state parameter', 403, 'INVALID_OAUTH_STATE');
  }

  const oauthApp = await getGitHubOAuthApp();
  let token;
  try {
    const result = await oauthApp.createToken({
      code,
      redirectUrl: env.githubCallbackUrl,
    });
    token = result.authentication.token;
  } catch (err) {
    throw new AppError('Failed to exchange GitHub authorization code', 401, 'OAUTH_EXCHANGE_FAILED');
  }

  const profile = await fetchAuthenticatedProfile(token);
  const encryptedGithubToken = encryptToken(token);

  const user = await User.findOneAndUpdate(
    { githubId: profile.githubId },
    {
      $set: {
        username: profile.username,
        displayName: profile.displayName,
        email: profile.email,
        avatarUrl: profile.avatarUrl,
        githubProfileUrl: profile.githubProfileUrl,
        encryptedGithubToken,
      },
      $setOnInsert: {
        bio: profile.bio,
        location: profile.location,
        website: profile.website,
      },
    },
    { upsert: true, new: true, runValidators: true }
  );

  const sessionToken = generateJwtToken({ userId: user._id.toString() });

  return { user, sessionToken };
};

module.exports = {
  getCookieOptions,
  buildGitHubAuthUrl,
  handleGitHubCallback,
};
