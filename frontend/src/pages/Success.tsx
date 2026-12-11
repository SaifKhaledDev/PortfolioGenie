import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, Copy, Download, ExternalLink } from 'lucide-react';
import { downloadPortfolioZip, getPortfolio } from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

export const Success: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const { data: portfolio } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const slug = portfolio?.slug || '';
  const publicPath = slug ? `/p/${slug}` : '/preview';
  const fullUrl = slug ? `${window.location.origin}/p/${slug}` : window.location.origin;

  const copyUrl = async () => {
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center p-6">
      <Card className="w-full max-w-lg p-8 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Your portfolio is live!</h1>
        <p className="mt-2 text-sm text-slate-600">
          Share your public link or download the React + Tailwind source code anytime.
        </p>

        {slug && (
          <div className="mt-6 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <span className="truncate font-medium text-slate-800">{fullUrl}</span>
            <button
              onClick={copyUrl}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-700 cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" /> {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to={publicPath}>
            <Button>
              <ExternalLink className="h-4 w-4" /> View Live Portfolio
            </Button>
          </Link>
          <Button
            variant="outline"
            onClick={() => downloadPortfolioZip(`${slug || 'portfolio'}-react-tailwind.zip`)}
          >
            <Download className="h-4 w-4" /> Download ZIP
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Success;
