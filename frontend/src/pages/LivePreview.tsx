import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Monitor, Tablet, Smartphone, Rocket } from 'lucide-react';
import { getPortfolioPreview } from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { PortfolioRenderer } from '../components/PortfolioRenderer';

export const LivePreview: React.FC = () => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolioPreview'],
    queryFn: getPortfolioPreview,
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading preview...</div>;
  }

  if (!portfolio) {
    return <div className="p-8 text-sm text-slate-500">No portfolio found.</div>;
  }

  const widthClass =
    viewport === 'desktop' ? 'max-w-5xl' : viewport === 'tablet' ? 'max-w-2xl' : 'max-w-sm';

  return (
    <div className="min-h-screen bg-slate-100/70">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant={viewport === 'desktop' ? 'secondary' : 'ghost'}
            size="sm"
            className="px-2 text-xs sm:px-3"
            onClick={() => setViewport('desktop')}
          >
            <Monitor className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline sm:inline">Desktop</span>
          </Button>
          <Button
            variant={viewport === 'tablet' ? 'secondary' : 'ghost'}
            size="sm"
            className="px-2 text-xs sm:px-3"
            onClick={() => setViewport('tablet')}
          >
            <Tablet className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline sm:inline">Tablet</span>
          </Button>
          <Button
            variant={viewport === 'mobile' ? 'secondary' : 'ghost'}
            size="sm"
            className="px-2 text-xs sm:px-3"
            onClick={() => setViewport('mobile')}
          >
            <Smartphone className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden xs:inline sm:inline">Mobile</span>
          </Button>
        </div>

        <Link to="/publish" className="shrink-0">
          <Button size="sm" className="whitespace-nowrap px-2.5 text-xs sm:px-3">
            <Rocket className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" /> Export & Publish
          </Button>
        </Link>
      </div>

      <div className="p-6">
        <div
          className={`mx-auto overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition-all ${widthClass}`}
        >
          <PortfolioRenderer
            theme={portfolio.theme}
            personalInfo={portfolio.personalInfo}
            aboutMe={portfolio.aboutMe}
            experience={portfolio.experience}
            projects={portfolio.projects}
            skills={portfolio.skills}
            contact={portfolio.contact}
            forceMobileGrid={viewport === 'mobile'}
          />
        </div>
      </div>
    </div>
  );
};

export default LivePreview;
