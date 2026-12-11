import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Sparkles, Check, X, ArrowLeft } from 'lucide-react';
import {
  getPortfolio,
  handleAiSuggestion,
  improveProjectDescription,
} from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Textarea } from '../components/ui/Input';

export const AiSuggestion: React.FC = () => {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('projectId') || '';
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const project = portfolio?.projects.find((p) => p._id === projectId) || portfolio?.projects[0];
  const [editedText, setEditedText] = useState('');
  const [error, setError] = useState('');

  const generateMutation = useMutation({
    mutationFn: () => improveProjectDescription(project?._id || ''),
    onSuccess: (data) => {
      setError('');
      setEditedText(data.aiSuggestion.suggestedDescription);
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
    },
    onError: (err: unknown) => {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string };
      setError(
        axiosErr.response?.data?.message ||
          axiosErr.message ||
          'AI provider is not configured or failed to generate.'
      );
    },
  });

  const actionMutation = useMutation({
    mutationFn: (payload: { action: 'accept' | 'edit' | 'reject'; editedDescription?: string }) =>
      handleAiSuggestion(project?._id || '', payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/projects');
    },
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading project...</div>;
  }

  if (!project) {
    return (
      <div className="p-8 text-sm text-slate-600">
        No project found. Please select projects first.
      </div>
    );
  }

  const suggestion = editedText || project.aiSuggestion?.suggestedDescription || '';

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <Button variant="ghost" size="sm" onClick={() => navigate('/builder/projects')}>
        <ArrowLeft className="h-4 w-4" /> Back to Projects
      </Button>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">AI Description Assistant</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review and edit the AI-generated description for <strong>{project.title}</strong> before
          saving.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <Card className="space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Current Description
          </p>
          <p className="mt-1.5 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700">
            {project.description || 'No description provided yet.'}
          </p>
        </div>

        <Button onClick={() => generateMutation.mutate()} disabled={generateMutation.isPending}>
          <Sparkles className="h-4 w-4" />
          {generateMutation.isPending ? 'Generating...' : 'Generate AI Suggestion'}
        </Button>

        {suggestion && (
          <div className="space-y-3 border-t border-slate-200 pt-4">
            <Textarea
              label="AI Suggested Description (editable)"
              rows={4}
              value={suggestion}
              onChange={(e) => setEditedText(e.target.value)}
            />
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() =>
                  actionMutation.mutate(
                    editedText && editedText !== project.aiSuggestion?.suggestedDescription
                      ? { action: 'edit', editedDescription: editedText }
                      : { action: 'accept' }
                  )
                }
                disabled={actionMutation.isPending}
              >
                <Check className="h-4 w-4" /> Accept & Save
              </Button>
              <Button
                variant="outline"
                onClick={() => actionMutation.mutate({ action: 'reject' })}
                disabled={actionMutation.isPending}
              >
                <X className="h-4 w-4" /> Reject
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AiSuggestion;
