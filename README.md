<div align="center">
  <h1>PortfolioGenie</h1>
  <p><strong>Turn Your GitHub Activity into a Professional Portfolio</strong></p>
  <p>An AI-powered platform designed to help developers build and present professional portfolios with less manual effort.</p>
  <p>
    <a href="https://frontendportfoliogenie.vercel.app/">Live Demo</a>
    ·
    <a href="https://github.com/SaifKhaledDev/PortfolioGenie">GitHub Repository</a>
  </p>
</div>

<p align="center">
  <img src="./assets/portfolio-genie-infographic.png" alt="PortfolioGenie project infographic" width="100%" />
</p>

## Table of Contents

- [Overview](#overview)
- [Problem and Solution](#problem-and-solution)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Available Scripts](#available-scripts)
- [DEPI Graduation Project](#depi-graduation-project)
- [Development Timeline](#development-timeline)
- [Team Members](#team-members)

## Overview

PortfolioGenie is an AI-powered portfolio builder created to help developers, especially beginners, turn their GitHub work into a clear and professional portfolio.

The platform is designed to connect to a user's GitHub account, collect relevant repository and programming-language information, and guide the user through a multi-step profile setup. AI-assisted tools help improve project descriptions and generate an About Me section. Users can then review their portfolio through a live preview and proceed with the available export or deployment workflow.

## Problem and Solution

Many developers find it difficult to present their work professionally. Writing project descriptions, choosing relevant projects, and organizing personal information takes time.

PortfolioGenie aims to simplify this process by bringing GitHub project data, guided profile creation, and AI-assisted content preparation together in one platform.

## Key Features

- **GitHub Integration:** Connect a GitHub account and retrieve repository-related information.
- **GitHub Activity Analysis:** Review repositories, programming languages, and relevant development activity.
- **Guided Profile Setup:** Add personal information, select projects, list skills, and provide contact details through a multi-step form.
- **AI-Assisted Content:** Improve project descriptions and generate an About Me section.
- **SEO-Friendly Content Suggestions:** Improve the clarity and presentation of portfolio content.
- **Live Preview:** Review the portfolio before sharing or exporting it.
- **Export or Deploy:** Prepare the generated portfolio for code export or publishing through the supported workflow.

## How It Works

1. **Connect GitHub:** The user links a GitHub account.
2. **Analyze Repositories:** The platform retrieves relevant repository and language information.
3. **Complete the Profile:** The user enters personal details, selects projects, adds skills, and provides contact information.
4. **Enhance Content:** AI-assisted features improve project descriptions and prepare an About Me section.
5. **Preview the Portfolio:** The user reviews the generated portfolio.
6. **Export or Deploy:** The user proceeds with the available export or publishing option.

## Technology Stack

### Frontend

| Technology | Purpose |
| --- | --- |
| React | User interface development |
| TypeScript | Type-safe JavaScript development |
| Vite | Development server and production build tooling |
| Tailwind CSS | Utility-first styling |
| React Router | Client-side routing |
| TanStack Query | Server-state management |
| Axios | HTTP requests |
| Formik and Yup | Form state and validation |
| Lucide React | Interface icons |

### Backend

| Technology / Package | Purpose |
| --- | --- |
| Node.js | JavaScript runtime |
| Express | Backend API framework |
| MongoDB and Mongoose | Data storage and object modeling |
| Octokit | GitHub API and OAuth integration |
| JSON Web Token | Token-based authentication support |
| bcrypt | Password hashing |
| Cloudinary | Media management integration |
| Multer | File upload handling |
| Helmet and CORS | HTTP security headers and cross-origin configuration |
| Zod | Data validation |
| dotenv | Environment variable loading |
| Morgan | HTTP request logging |
| Archiver | Archive generation |

> The AI content-generation provider is not listed here because its specific service or model has not been identified in the project information provided for this README.

## Project Structure

```text
PortfolioGenie/
├── assets/
│   └── portfolio-genie-infographic.png
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── ui/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── lib/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── styles/
│   │   └── types/
│   └── package.json
│
├── backend/
│   ├── api/
│   │   └── index.js
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   ├── middlewares/
│   │   ├── modules/
│   │   ├── routes/
│   │   │   └── index.js
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── .gitignore
└── README.md
```

### Main Directories

**Frontend**

- `api/`: Frontend API request utilities.
- `assets/`: Images and other static assets used by the frontend.
- `components/`: Reusable interface components. The `ui/` folder contains UI-focused components.
- `hooks/`: Custom React hooks.
- `layouts/`: Shared page layouts.
- `lib/`: Shared utilities and library configuration.
- `pages/`: Application pages.
- `routes/`: Frontend route configuration.
- `styles/`: Global and application styles.
- `types/`: TypeScript type definitions.

**Backend**

- `api/index.js`: API entry point.
- `src/app.js`: Express application configuration.
- `src/server.js`: Backend server startup.
- `config/`: Application configuration.
- `middlewares/`: Express middleware functions.
- `modules/`: Backend feature modules.
- `routes/`: API route definitions and registration.
- `services/`: Application service logic and external integrations.
- `utils/`: Shared backend helper functions.

## Getting Started

### Prerequisites

- Node.js and npm.
- Git.
- A MongoDB connection for local backend development.

### 1. Clone the Repository

```bash
git clone https://github.com/SaifKhaledDev/PortfolioGenie.git
cd PortfolioGenie
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

Open a second terminal from the project root, then run:

```bash
cd backend
npm install
```

### 4. Configure the Backend Environment

Create a local `.env` file based on the provided example file. See [Environment Configuration](#environment-configuration).

### 5. Run the Backend

From the `backend/` directory:

```bash
npm run dev
```

### 6. Run the Frontend

From the `frontend/` directory, in a separate terminal:

```bash
npm run dev
```

Vite prints the local frontend address in the terminal. Open that address in your browser.

## Environment Configuration

The backend includes a `.env.example` file.

1. Open the `backend/` directory.
2. Copy `.env.example` to a new file named `.env`.
3. Add the required local configuration values to `.env`.
4. Keep `.env` out of Git. Do not commit API keys, OAuth secrets, database credentials, or other private values.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

Check `backend/.env.example` for the exact variable names required by the current backend implementation.

## Available Scripts

### Frontend

Run these commands from `frontend/`.

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Runs TypeScript project builds and creates a production build. |
| `npm run preview` | Serves the production build locally for preview. |
| `npm run lint` | Runs ESLint. |

### Backend

Run these commands from `backend/`.

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the backend with Nodemon. |
| `npm start` | Starts the backend with Node.js. |

## DEPI Graduation Project

PortfolioGenie is the Final Graduation Project for the **Digital Egypt Pioneers Initiative (DEPI)**, under the **React Front-End Track**.

| Training Detail | Information |
| --- | --- |
| Program | Digital Egypt Pioneers Initiative (DEPI) |
| Track | React Front-End |
| Project Type | Final Graduation Project |
| Training Start Date | July 25, 2026 |
| Planned Completion Date | December 13, 2026 |
| Weekly Technical Training | 6 hours |
| Estimated Technical Training Hours | 120 hours, calculated as 20 full weeks × 6 hours |
| Team Size | 6 members |

The 120-hour figure is calculated from 20 full weeks at 6 hours per week. The actual attended hours depend on the official training calendar and any breaks or schedule changes.

## Development Timeline

The project infographic summarizes the development stages:

**Planning → Development → Testing → Deployment**

## Team Members

| Name | Role |
|---|---|
| Saif Khaled Gamal | Team Leader |
| Omar Mohamed Farag | Team Member |
| Abdelsttar Mohamed Abdelsttar | Team Member |
| Mohamed Ashraf Fouad | Team Member |
| Mohamed Ashraf Saleh | Team Member |
| Ahmed Marei Abdel Gawad Mostafa | Team Member |
---

<div align="center">
  <p>Built as a DEPI React Front-End graduation project.</p>
  <p><a href="https://frontendportfoliogenie.vercel.app/">Explore the Live Demo</a></p>
</div>
