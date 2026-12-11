import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Sparkles, ArrowRight, Check, X } from 'lucide-react';
import { getPortfolio, improveAboutMe, updateAboutMe } from '../api/portfolioApi';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Textarea } from '../components/ui/Input';

export const AboutMe: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [draft, setDraft] = useState<string | null>(null);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [aiError, setAiError] = useState('');

  const aboutMe = draft ?? portfolio?.aboutMe ?? '';

  const saveMutation = useMutation({
    mutationFn: () => updateAboutMe(aboutMe),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/experience');
    },
  });

  const aiMutation = useMutation({
    mutationFn: () => improveAboutMe(aboutMe),
    onSuccess: (suggested) => {
      setAiError('');
      setAiSuggestion(suggested);
    },
    onError: (err: unknown) => {
      const axiosErr = err as { response?: { data?: { message?: string } }; message?: string };
      setAiError(axiosErr.response?.data?.message || axiosErr.message || 'AI generation failed.');
    },
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading About Me...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">About Me</h1>
          <p className="mt-1 text-sm text-slate-600">
            Share your story, engineering philosophy, and what drives your work.
          </p>
        </div>
        <Button
          className="self-start sm:self-auto whitespace-nowrap shrink-0"
          onClick={() => saveMutation.mutate()}
          disabled={saveMutation.isPending}
        >
          {saveMutation.isPending ? 'Saving...' : 'Save & Continue'}
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Button>
      </div>

      <Card className="space-y-4">
        <Textarea
          label="About Me"
          rows={6}
          value={aboutMe}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a few paragraphs about your background, interests, and experience..."
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => aiMutation.mutate()}
            disabled={aiMutation.isPending || !aboutMe.trim()}
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            {aiMutation.isPending ? 'Improving...' : 'Improve with AI'}
          </Button>
        </div>

        {aiError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
            {aiError}
          </div>
        )}

        {aiSuggestion && (
          <div className="space-y-3 rounded-xl border border-violet-200 bg-violet-50/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-700">
              AI Suggestion
            </p>
            <p className="text-sm text-slate-800 whitespace-pre-line">{aiSuggestion}</p>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setDraft(aiSuggestion);
                  setAiSuggestion('');
                }}
              >
                <Check className="h-3.5 w-3.5" /> Use Suggestion
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={() => setAiSuggestion('')}>
                <X className="h-3.5 w-3.5" /> Dismiss
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AboutMe;
