import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Sparkles, ArrowRight, Upload } from 'lucide-react';
import { getPortfolio, updatePortfolioProjects, uploadProjectImage } from '../api/portfolioApi';
import type { PortfolioProject } from '../types/api';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';

export const BuilderProjects: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [drafts, setDrafts] = useState<PortfolioProject[] | null>(null);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);
  const [error, setError] = useState('');

  const projects = drafts ?? portfolio?.projects ?? [];

  const saveMutation = useMutation({
    mutationFn: updatePortfolioProjects,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/skills');
    },
    onError: () => setError('Failed to save projects. Ensure 3–6 projects have valid titles.'),
  });

  const updateField = (index: number, field: keyof PortfolioProject, value: unknown) => {
    const next = [...projects];
    next[index] = { ...next[index], [field]: value };
    setDrafts(next);
  };

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading projects...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customize Projects</h1>
          <p className="mt-1 text-sm text-slate-600">
            Refine titles, descriptions, and technologies or improve them with AI.
          </p>
        </div>
        <Button
          className="self-start sm:self-auto whitespace-nowrap shrink-0"
          onClick={() => saveMutation.mutate(projects)}
          disabled={saveMutation.isPending || projects.length < 3}
        >
          {saveMutation.isPending ? 'Saving...' : 'Save & Continue'}
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Button>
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
        <div className="space-y-4">
          {projects.map((proj, idx) => (
            <Card key={proj._id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">Project #{idx + 1}</h2>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={saveMutation.isPending}
                  onClick={async () => {
                    if (drafts) {
                      await updatePortfolioProjects(projects);
                      await queryClient.invalidateQueries({ queryKey: ['portfolio'] });
                    }
                    navigate(`/ai-suggestion?projectId=${proj._id}`);
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5 text-violet-600" /> Improve with AI
                </Button>
              </div>

              <Input
                label="Title"
                value={proj.title}
                onChange={(e) => updateField(idx, 'title', e.target.value)}
              />
              <Textarea
                label="Description"
                rows={3}
                value={proj.description}
                onChange={(e) => updateField(idx, 'description', e.target.value)}
              />
              <Input
                label="Technologies (comma-separated)"
                value={proj.technologies.join(', ')}
                onChange={(e) =>
                  updateField(
                    idx,
                    'technologies',
                    e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                  )
                }
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Live URL"
                  value={proj.liveUrl}
                  onChange={(e) => updateField(idx, 'liveUrl', e.target.value)}
                  placeholder="https://..."
                />
                <Input
                  label="Repository URL"
                  value={proj.repoUrl}
                  onChange={(e) => updateField(idx, 'repoUrl', e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                {proj.imageUrl && (
                  <img
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="h-16 w-28 rounded-lg border border-slate-200 object-cover"
                  />
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingIdx === idx ? 'Uploading...' : proj.imageUrl ? 'Change Project Image' : 'Upload Project Image'}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        setUploadingIdx(idx);
                        const imageUrl = await uploadProjectImage(file);
                        updateField(idx, 'imageUrl', imageUrl);
                      } catch {
                        setError('Failed to upload project image.');
                      } finally {
                        setUploadingIdx(null);
                      }
                    }}
                  />
                </label>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BuilderProjects;
