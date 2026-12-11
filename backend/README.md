# PortfolioGenie Backend API

AI-powered developer portfolio builder backend built with Node.js, Express, MongoDB, Mongoose, Zod, and Octokit.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your credentials (`DATABASE_URL`, `JWT_SECRET`, `TOKEN_ENCRYPTION_KEY`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `CLOUDINARY_*`, `AI_PROVIDER`, `AI_API_KEY`).
3. Start development server:
   ```bash
   npm run dev
   ```

## Response Convention

### Success
```json
{
  "status": "success",
  "message": "Operation completed successfully",
  "data": {}
}
```

### Error
```json
{
  "status": "error",
  "message": "A descriptive error message",
  "code": "VALIDATION_ERROR",
  "errors": {}
}
```

## Authentication & Ownership Rules
- Authentication uses **GitHub OAuth** (`read:user` scope) with CSRF `state` validation.
- Sessions are stored in an HTTP-only JWT cookie (`pg_session` by default).
- GitHub access tokens are encrypted at rest using AES-256-GCM (`encryptedGithubToken`, `select: false`) and are never exposed to the client.
- All protected routes derive ownership from `req.user._id` (never from client-supplied user IDs).
- Public endpoints (`/api/publish/:slug`, `/api/seo/metadata/:slug`, `/api/seo/sitemap.xml`) only return **published** portfolios and strip internal fields.

---

## API Endpoints

### Health
- `GET /api/health` — Public. Returns `{ uptime, timestamp }`.

### Auth (`/api/auth`)
- `GET /api/auth/github` — Public. Redirects to GitHub OAuth with `pg_oauth_state` cookie.
- `GET /api/auth/github/callback?code=...&state=...` — Public. Validates state, upserts user by `githubId`, sets `pg_session` cookie, redirects to `${CLIENT_URL}/dashboard`.
- `POST /api/auth/logout` — Auth. Clears `pg_session` cookie.
- `GET /api/auth/me` — Auth. Returns `{ user }`.

### User (`/api/users`)
- `GET /api/users/profile` — Auth. Returns `{ user }`.
- `PATCH /api/users/profile` — Auth. Body: `{ displayName?, bio?, location?, website? }`.
- `POST /api/users/avatar` — Auth. `multipart/form-data` with `avatar` image (JPEG/PNG/WebP, max 5MB). Uploads to Cloudinary.

### GitHub (`/api/github`)
- `GET /api/github/profile` — Auth. Fetches live GitHub profile.
- `POST /api/github/sync` — Auth. Syncs public repositories (prevents concurrent syncs with `409 SYNC_IN_PROGRESS`). Returns `{ syncedCount, failedCount, syncedAt }`.
- `GET /api/github/sync-status` — Auth. Returns `{ status, lastSyncedAt, error }`.

### Repository (`/api/repositories`)
- `GET /api/repositories?search=&language=&sort=updated_desc&page=1&limit=20` — Auth. Returns `{ repositories, pagination }`.
- `PUT /api/repositories/selection` — Auth. Body: `{ repositoryIds: string[] }` (min 3, max 6). Maps selected repos into `portfolio.projects`.

### Portfolio (`/api/portfolio`)
- `GET /api/portfolio` — Auth. Returns `{ portfolio }`.
- `GET /api/portfolio/preview` — Auth. Returns `{ portfolio }` with sorted projects.
- `PATCH /api/portfolio/personal-info` — Auth. Body: `{ fullName?, headline?, bio?, avatarUrl?, location?, resumeUrl? }`.
- `PATCH /api/portfolio/projects` — Auth. Body: `{ projects: [...] }` (3–6 items).
- `PATCH /api/portfolio/skills` — Auth. Body: `{ skills: [{ name, category?, level? }] }`.
- `PATCH /api/portfolio/contact` — Auth. Body: `{ email?, phone?, github?, linkedin?, twitter?, website? }`.
- `PATCH /api/portfolio/theme` — Auth. Body: `{ theme: 'minimal' | 'modern' | 'developer' | 'creative' }`.

### AI (`/api/ai`)
- `POST /api/ai/improve-description` — Auth. Body: `{ projectId }`. Stores suggestion in `project.aiSuggestion` without overwriting `project.description`.
- `PATCH /api/ai/suggestions/:projectId` — Auth. Body: `{ action: 'accept' | 'edit' | 'reject', editedDescription? }`.

### SEO (`/api/seo`)
- `PATCH /api/seo` — Auth. Body: `{ title?, description?, ogImage?, keywords? }`. Canonical URL is auto-generated from the published portfolio URL.
- `GET /api/seo/metadata/:slug` — Public. Returns `{ metadata }` (title, description, keywords, canonicalUrl, openGraph, structuredData). Returns `404` if unpublished.
- `GET /api/seo/sitemap.xml` — Public. Returns XML sitemap of all published portfolios.
- `GET /api/seo/robots.txt` — Public. Returns `robots.txt` pointing to the sitemap.

### Publish (`/api/publish`)
- `GET /api/publish/check-slug/:slug` — Auth. Returns `{ slug, available, reason }`.
- `POST /api/publish` — Auth. Body: `{ slug? }`. Validates 3–6 projects & unique slug, publishes portfolio.
- `POST /api/publish/unpublish` — Auth. Unpublishes portfolio.
- `GET /api/publish/:slug` — Public. Returns published portfolio data (theme, personalInfo, projects, skills, contact, seo). Returns `404` if unpublished.

### Export (`/api/export`)
- `GET /api/export/zip` — Auth. Streams a React + Vite + Tailwind CSS project ZIP archive (`<slug>-react-tailwind.zip`) with no server secrets.
