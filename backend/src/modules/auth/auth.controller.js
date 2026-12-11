const env = require('../../config/env');
const catchAsync = require('../../utils/catchAsync');
const sendResponse = require('../../utils/sendResponse');
const authService = require('./auth.service');

const OAUTH_STATE_COOKIE = 'pg_oauth_state';

const githubLogin = catchAsync(async (req, res) => {
  const { url, state } = await authService.buildGitHubAuthUrl();
  res.cookie(OAUTH_STATE_COOKIE, state, authService.getCookieOptions(10 * 60 * 1000));
  return res.redirect(url);
});

const githubCallback = catchAsync(async (req, res) => {
  const { code, state } = req.query;
  const expectedState = req.cookies?.[OAUTH_STATE_COOKIE];

  res.clearCookie(OAUTH_STATE_COOKIE, { path: '/' });

  const { sessionToken } = await authService.handleGitHubCallback({
    code,
    state,
    expectedState,
  });

  res.cookie(env.cookieName, sessionToken, authService.getCookieOptions(7 * 24 * 60 * 60 * 1000));

  return res.redirect(`${env.clientUrl}/dashboard`);
});

const logout = catchAsync(async (req, res) => {
  res.clearCookie(env.cookieName, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    path: '/',
  });

  return sendResponse(res, {
    message: 'Logged out successfully',
    data: {},
  });
});

const getMe = catchAsync(async (req, res) => {
  return sendResponse(res, {
    message: 'Authenticated user retrieved successfully',
    data: { user: req.user },
  });
});

module.exports = {
  githubLogin,
  githubCallback,
  logout,
  getMe,
};
