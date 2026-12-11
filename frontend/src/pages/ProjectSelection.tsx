import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowUp, ArrowDown, ArrowRight, Trash2 } from 'lucide-react';
import { getPortfolio, selectRepositories } from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export const ProjectSelection: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [orderIds, setOrderIds] = useState<string[] | null>(null);
  const [error, setError] = useState('');

  const projects = portfolio?.projects || [];
  const activeIds = orderIds ?? projects.map((p) => p.repository || p._id).filter(Boolean);

  const saveMutation = useMutation({
    mutationFn: selectRepositories,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/projects');
    },
    onError: () => setError('Failed to save project order. Ensure 3–6 projects are selected.'),
  });

  const move = (index: number, dir: -1 | 1) => {
    const next = [...activeIds];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrderIds(next);
  };

  const remove = (id: string) => {
    if (activeIds.length <= 3) {
      setError('You must keep at least 3 projects selected.');
      return;
    }
    setError('');
    setOrderIds(activeIds.filter((item) => item !== id));
  };

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading selected projects...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6 lg:p-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Selected Projects</h1>
          <p className="mt-1 text-sm text-slate-600">
            Reorder your 3–6 featured projects before customizing their descriptions.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Change Selection
          </Button>
          <Button
            onClick={() => saveMutation.mutate(activeIds)}
            disabled={saveMutation.isPending || activeIds.length < 3}
          >
            Save & Continue <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {projects.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-slate-600">No projects selected yet.</p>
          <Button className="mt-4" onClick={() => navigate('/dashboard')}>
            Select Repositories
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {activeIds.map((id, index) => {
            const proj = projects.find((p) => (p.repository || p._id) === id);
            if (!proj) return null;
            return (
              <Card key={id} className="flex items-center justify-between gap-4 p-5">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="purple">#{index + 1}</Badge>
                    <h2 className="font-semibold text-slate-900">{proj.title}</h2>
                  </div>
                  <p className="mt-1 truncate text-sm text-slate-600">
                    {proj.description || 'No description yet'}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => move(index, 1)}
                    disabled={index === activeIds.length - 1}
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(id)}
                    aria-label="Remove project"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-500" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProjectSelection;
