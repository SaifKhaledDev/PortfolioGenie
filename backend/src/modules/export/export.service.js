const Portfolio = require('../portfolio/portfolio.model');
const AppError = require('../../utils/AppError');

const buildExportData = (portfolio) => ({
  theme: portfolio.theme || 'minimal',
  personalInfo: {
    fullName: portfolio.personalInfo?.fullName || 'Developer Portfolio',
    headline: portfolio.personalInfo?.headline || '',
    bio: portfolio.personalInfo?.bio || '',
    avatarUrl: portfolio.personalInfo?.avatarUrl || '',
  },
  aboutMe: portfolio.aboutMe || '',
  experience: (portfolio.experience || []).map((e) => ({
    role: e.role,
    company: e.company,
    period: e.period || '',
    description: e.description || '',
  })),
  projects: [...(portfolio.projects || [])]
    .sort((a, b) => a.order - b.order)
    .map((p) => ({
      title: p.title,
      description: p.description,
      technologies: p.technologies || [],
      liveUrl: p.liveUrl || '',
      repoUrl: p.repoUrl || '',
      imageUrl: p.imageUrl || '',
    })),
  skills: (portfolio.skills || []).map((s) => ({
    name: s.name,
    category: s.category,
    level: s.level,
  })),
  contact: {
    email: portfolio.contact?.email || '',
    phone: portfolio.contact?.phone || '',
    location: portfolio.contact?.location || '',
    github: portfolio.contact?.github || '',
    linkedin: portfolio.contact?.linkedin || '',
    twitter: portfolio.contact?.twitter || '',
    website: portfolio.contact?.website || '',
  },
  seo: {
    title: portfolio.seo?.title || portfolio.personalInfo?.fullName || 'Developer Portfolio',
    description: portfolio.seo?.description || portfolio.personalInfo?.headline || '',
  },
});

const streamPortfolioZip = async (userId, res) => {
  const portfolio = await Portfolio.findOne({ owner: userId }).lean();
  if (!portfolio) {
    throw new AppError('Portfolio not found', 404, 'PORTFOLIO_NOT_FOUND');
  }

  const exportData = buildExportData(portfolio);
  const slug = portfolio.slug || 'portfolio';

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="${slug}-react-tailwind.zip"`);

  // archiver v8 is ESM-only, so it is loaded with dynamic import()
  const archiver = await import('archiver');
  const archive = archiver.ZipArchive
    ? new archiver.ZipArchive({ zlib: { level: 9 } })
    : archiver('zip', { zlib: { level: 9 } });
  archive.on('error', (err) => {
    throw err;
  });

  archive.pipe(res);

  archive.append(
    JSON.stringify(
      {
        name: `${slug}-portfolio`,
        private: true,
        version: '1.0.0',
        type: 'module',
        scripts: {
          dev: 'vite',
          build: 'vite build',
          preview: 'vite preview',
        },
        dependencies: {
          react: '^18.3.1',
          'react-dom': '^18.3.1',
        },
        devDependencies: {
          '@vitejs/plugin-react': '^4.3.0',
          autoprefixer: '^10.4.19',
          postcss: '^8.4.38',
          tailwindcss: '^3.4.4',
          vite: '^5.3.1',
        },
      },
      null,
      2
    ),
    { name: 'package.json' }
  );

  archive.append(
    `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\n\nexport default defineConfig({\n  plugins: [react()],\n});\n`,
    { name: 'vite.config.js' }
  );

  archive.append(
    `/** @type {import('tailwindcss').Config} */\nexport default {\n  content: ['./index.html', './src/**/*.{js,jsx}'],\n  theme: { extend: {} },\n  plugins: [],\n};\n`,
    { name: 'tailwind.config.js' }
  );

  archive.append(
    `export default {\n  plugins: {\n    tailwindcss: {},\n    autoprefixer: {},\n  },\n};\n`,
    { name: 'postcss.config.js' }
  );

  archive.append(
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${exportData.seo.title}</title>
    <meta name="description" content="${exportData.seo.description}" />
  </head>
  <body class="bg-slate-950 text-slate-100 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,
    { name: 'index.html' }
  );

  archive.append(`@tailwind base;\n@tailwind components;\n@tailwind utilities;\n`, {
    name: 'src/index.css',
  });

  archive.append(
    `import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\nimport './index.css';\n\nReactDOM.createRoot(document.getElementById('root')).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>\n);\n`,
    { name: 'src/main.jsx' }
  );

  archive.append(JSON.stringify(exportData, null, 2), { name: 'src/data/portfolioData.json' });

  archive.append(
    `import portfolio from './data/portfolioData.json';

export default function App() {
  const { personalInfo, projects, skills, contact } = portfolio;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto max-w-5xl px-6 py-16 space-y-16">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {personalInfo.avatarUrl && (
            <img
              src={personalInfo.avatarUrl}
              alt={personalInfo.fullName}
              className="h-24 w-24 rounded-full object-cover ring-2 ring-indigo-500"
            />
          )}
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{personalInfo.fullName}</h1>
            {personalInfo.headline && (
              <p className="mt-2 text-lg text-indigo-400">{personalInfo.headline}</p>
            )}
            {personalInfo.bio && (
              <p className="mt-3 max-w-2xl text-slate-300">{personalInfo.bio}</p>
            )}
          </div>
        </header>

        <section>
          <h2 className="text-2xl font-semibold mb-6">Projects</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, idx) => (
              <article key={idx} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-4 text-sm">
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">
                      Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline">
                      Live Demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {skills.length > 0 && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span key={idx} className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-sm">
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        )}

        <footer className="border-t border-slate-800 pt-8 text-sm text-slate-400 flex flex-wrap gap-6">
          {contact.email && <a href={\`mailto:\${contact.email}\`} className="hover:text-white">{contact.email}</a>}
          {contact.github && <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>}
          {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>}
          {contact.website && <a href={contact.website} target="_blank" rel="noreferrer" className="hover:text-white">Website</a>}
        </footer>
      </main>
    </div>
  );
}
`,
    { name: 'src/App.jsx' }
  );

  archive.append(
    `# ${exportData.personalInfo.fullName} — Portfolio\n\nExported from PortfolioGenie (React + Vite + Tailwind CSS).\n\n## Getting Started\n\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n## Build for Production\n\n\`\`\`bash\nnpm run build\n\`\`\`\n`,
    { name: 'README.md' }
  );

  await archive.finalize();
};

module.exports = { streamPortfolioZip };
