import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getPublicPortfolio } from '../api/portfolioApi';
import { PortfolioRenderer } from '../components/PortfolioRenderer';

export const PublicPortfolio: React.FC = () => {
  const { slug = '' } = useParams();

  const { data: portfolio, isLoading, isError } = useQuery({
    queryKey: ['publicPortfolio', slug],
    queryFn: () => getPublicPortfolio(slug),
    enabled: Boolean(slug),
    retry: false,
  });

  useEffect(() => {
    if (!portfolio?.seo) return;
    document.title = portfolio.seo.title;

    const setMeta = (selector: string, attr: string, key: string, content: string) => {
      if (!content) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', portfolio.seo.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', portfolio.seo.openGraph.title);
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      portfolio.seo.openGraph.description
    );
    setMeta('meta[property="og:url"]', 'property', 'og:url', portfolio.seo.openGraph.url);
    if (portfolio.seo.openGraph.image) {
      setMeta('meta[property="og:image"]', 'property', 'og:image', portfolio.seo.openGraph.image);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', portfolio.seo.canonicalUrl);

    let ldJson = document.querySelector('script[data-pg-jsonld="true"]');
    if (!ldJson) {
      ldJson = document.createElement('script');
      ldJson.setAttribute('type', 'application/ld+json');
      ldJson.setAttribute('data-pg-jsonld', 'true');
      document.head.appendChild(ldJson);
    }
    ldJson.textContent = JSON.stringify(portfolio.seo.structuredData);
  }, [portfolio]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
      </div>
    );
  }

  if (isError || !portfolio) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Portfolio Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          This portfolio does not exist or has not been published yet.
        </p>
        <Link to="/" className="mt-4 text-sm font-medium text-violet-600 hover:underline">
          Back to PortfolioGenie
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <PortfolioRenderer
        theme={portfolio.theme}
        personalInfo={portfolio.personalInfo}
        aboutMe={portfolio.aboutMe}
        experience={portfolio.experience}
        projects={portfolio.projects}
        skills={portfolio.skills}
        contact={portfolio.contact}
      />
    </div>
  );
};

export default PublicPortfolio;
