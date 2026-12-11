import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Github, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { getGitHubLoginUrl } from '../api/authApi';
import { useCurrentUser } from '../hooks/useCurrentUser';

export const GitHubConnect: React.FC = () => {
  const { data: user, isLoading } = useCurrentUser();

  if (!isLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/70 px-4 py-12">
      <Link to="/" className="mb-8 flex items-center gap-2.5">
        <div className="pg-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white">
          <Sparkles className="h-4 w-4" />
        </div>
        <span className="text-lg font-bold tracking-tight text-slate-900">PortfolioGenie</span>
      </Link>

      <Card className="w-full max-w-md p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
          <Github className="h-7 w-7" />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">Connect your GitHub</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in with GitHub OAuth to import your public profile and repositories. We only request
          read-only access.
        </p>

        <div className="mt-6">
          <a href={getGitHubLoginUrl()} className="block">
            <Button size="lg" className="w-full">
              <Github className="h-4 w-4" /> Continue with GitHub
            </Button>
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>Read-only public access • No write permissions</span>
        </div>
      </Card>
    </div>
  );
};

export default GitHubConnect;
