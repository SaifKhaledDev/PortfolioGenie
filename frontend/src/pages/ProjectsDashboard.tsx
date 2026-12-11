import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Search, RefreshCw, ArrowRight, Star, Check } from 'lucide-react';
import { useCurrentUser } from '../hooks/useCurrentUser';
import {
  listRepositories,
  selectRepositories,
  syncGitHubRepositories,
} from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const ProjectsDashboard: React.FC = () => {
  const { data: user } = useCurrentUser();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<'updated_desc' | 'updated_asc' | 'stars_desc'>('updated_desc');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['repositories', { search, sort }],
    queryFn: () => listRepositories({ search, sort, page: 1, limit: 30 }),
  });

  const syncMutation = useMutation({
    mutationFn: syncGitHubRepositories,
    onSuccess: () => {
      setErrorMsg('');
      queryClient.invalidateQueries({ queryKey: ['repositories'] });
    },
    onError: (err: Error) => {
      setErrorMsg(err.message || 'Failed to sync repositories');
    },
  });

  const selectMutation = useMutation({
    mutationFn: selectRepositories,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/personal-info');
    },
    onError: () => {
      setErrorMsg('Please select between 3 and 6 repositories.');
    },
  });

  const repositories = data?.repositories || [];

  const uniqueLanguages = useMemo(() => {
    const langs = new Set<string>();
    repositories.forEach((r) => {
      if (r.primaryLanguage) langs.add(r.primaryLanguage);
    });
    return Array.from(langs);
  }, [repositories]);

  const toggleRepo = (id: string) => {
    setErrorMsg('');
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 6) {
        setErrorMsg('You can select at most 6 repositories.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleContinue = () => {
    if (selectedIds.length < 3 || selectedIds.length > 6) {
      setErrorMsg('Select between 3 and 6 repositories to continue.');
      return;
    }
    selectMutation.mutate(selectedIds);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
        <span className="text-xs font-medium text-slate-600 sm:text-sm whitespace-nowrap">
          <strong className="text-slate-900">{selectedIds.length}</strong> of 6 selected (3 min)
        </span>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant="outline"
            size="sm"
            className="whitespace-nowrap px-2.5 text-xs sm:px-3"
            onClick={() => syncMutation.mutate()}
            disabled={syncMutation.isPending}
          >
            <RefreshCw className={`h-3.5 w-3.5 shrink-0 ${syncMutation.isPending ? 'animate-spin' : ''}`} />
            {syncMutation.isPending ? 'Syncing...' : 'Sync GitHub'}
          </Button>
          <Button
            size="sm"
            className="whitespace-nowrap px-2.5 text-xs sm:px-3"
            onClick={handleContinue}
            disabled={selectMutation.isPending || selectedIds.length < 3}
          >
            Continue <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-8 p-6 lg:p-8">
        {/* Welcome Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome, {user?.displayName || user?.username || 'Developer'}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Choose the repositories you want in your portfolio.
            </p>
          </div>
          {user && (
            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 px-4 py-2.5">
              {user.avatarUrl && (
                <img src={user.avatarUrl} alt={user.username} className="h-9 w-9 rounded-full" />
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900">@{user.username}</p>
                <p className="text-xs text-slate-500">{user.bio || 'GitHub Developer'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Stat Cards */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <p className="text-xs font-medium text-slate-500">Repositories</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {data?.pagination.total ?? repositories.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">Public, synced from GitHub</p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium text-slate-500">Programming languages</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{uniqueLanguages.length}</p>
            <p className="mt-1 text-xs text-slate-500">
              {uniqueLanguages[0] ? `Primary: ${uniqueLanguages[0]}` : 'Sync to detect languages'}
            </p>
          </Card>
          <Card className="p-5">
            <p className="text-xs font-medium text-slate-500">Selection status</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{selectedIds.length} / 6</p>
            <p className="mt-1 text-xs text-slate-500">Minimum 3 projects required</p>
          </Card>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMsg}
          </div>
        )}

        {/* Search & Sort */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or description..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-violet-600 focus:outline-none"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 focus:border-violet-600 focus:outline-none"
          >
            <option value="updated_desc">Recently updated</option>
            <option value="stars_desc">Most stars</option>
            <option value="updated_asc">Oldest updated</option>
          </select>
        </div>

        {/* Repository List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 divide-y divide-slate-200">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-slate-500">Loading repositories...</div>
          ) : repositories.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No repositories found. Click <strong>Sync GitHub</strong> to import your public
              repositories.
            </div>
          ) : (
            repositories.map((repo) => {
              const isSelected = selectedIds.includes(repo._id);
              return (
                <div
                  key={repo._id}
                  onClick={() => toggleRepo(repo._id)}
                  className={`flex cursor-pointer items-start gap-4 p-5 transition-colors ${
                    isSelected ? 'bg-violet-50/60' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      isSelected
                        ? 'border-violet-600 bg-violet-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-900">{repo.name}</span>
                      {repo.primaryLanguage && <Badge>{repo.primaryLanguage}</Badge>}
                    </div>
                    {repo.description && (
                      <p className="mt-1 text-sm text-slate-600">{repo.description}</p>
                    )}
                    <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" /> {repo.stars} stars
                      </span>
                      <span>Branch: {repo.defaultBranch}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsDashboard;
