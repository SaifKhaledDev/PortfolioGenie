import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Github, Globe, Rocket, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { getGitHubLoginUrl } from '../api/authApi';
import { useCurrentUser } from '../hooks/useCurrentUser';

const features = [
  {
    icon: Sparkles,
    title: 'AI-powered descriptions',
    description:
      'Turn terse README lines into clear project write-ups. You review every suggestion before it reaches your site.',
  },
  {
    icon: Github,
    title: 'GitHub integration',
    description: 'Bring in repositories, languages, and recent activity with read-only access.',
  },
  {
    icon: Globe,
    title: 'Live preview',
    description:
      'Edit on one side and watch your portfolio update across desktop, tablet, and mobile.',
  },
  {
    icon: Rocket,
    title: 'Easy publishing',
    description: 'Download the source as a ZIP or publish to a public link in one step.',
  },
];

const steps = [
  {
    num: '1',
    title: 'Connect GitHub',
    description: 'Sign in read-only and we list your public repositories.',
  },
  {
    num: '2',
    title: 'Choose and refine',
    description: 'Pick your best projects, then edit or improve each description.',
  },
  {
    num: '3',
    title: 'Preview and publish',
    description: 'Check every screen size, then export the code or publish.',
  },
];

export const Landing: React.FC = () => {
  const { data: user } = useCurrentUser();

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Navbar */}
      <header className="border-b border-slate-100">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="pg-gradient flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-white">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <span className="text-sm sm:text-base font-bold tracking-tight">PortfolioGenie</span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <Link to="/dashboard">
                <Button size="sm" className="px-2.5 text-xs whitespace-nowrap sm:px-3">
                  Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            ) : (
              <a href={getGitHubLoginUrl()}>
                <Button size="sm" className="px-2.5 text-xs whitespace-nowrap sm:px-3">
                  <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Connect GitHub
                </Button>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything between your repositories and a live site.
            </h1>
            <p className="mt-4 text-base text-slate-600">
              Select your best GitHub projects, refine descriptions with AI, preview across devices,
              and publish or export clean React + Tailwind code.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {user ? (
                <Link to="/dashboard">
                  <Button size="lg">
                    Open Dashboard <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              ) : (
                <a href={getGitHubLoginUrl()}>
                  <Button size="lg">
                    <Github className="h-4 w-4" /> Connect GitHub
                  </Button>
                </a>
              )}
            </div>
          </div>

          <div className="divide-y divide-slate-200 lg:col-span-7">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">{feat.title}</h2>
                    <p className="mt-1 text-sm text-slate-600">{feat.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-slate-100 bg-slate-50/60 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            From GitHub to published in three steps
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.num} className="space-y-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="pg-gradient flex flex-col items-start justify-between gap-6 rounded-2xl p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Ready to show your work?</h2>
            <p className="mt-1.5 text-sm text-indigo-100">
              About ten minutes from repositories to a live portfolio.
            </p>
          </div>
          <a href={user ? '/dashboard' : getGitHubLoginUrl()}>
            <button className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-violet-700 shadow-sm transition hover:bg-slate-50 cursor-pointer">
              <Github className="h-4 w-4" />
              {user ? 'Go to Dashboard' : 'Connect GitHub'}
            </button>
          </a>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} PortfolioGenie
      </footer>
    </div>
  );
};

export default Landing;
