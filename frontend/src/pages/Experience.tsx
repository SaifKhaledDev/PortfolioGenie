import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { getPortfolio, updateExperience } from '../api/portfolioApi';
import type { ExperienceItem } from '../types/api';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';

export const Experience: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [drafts, setDrafts] = useState<ExperienceItem[] | null>(null);
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [period, setPeriod] = useState('');
  const [description, setDescription] = useState('');

  const experience = drafts ?? portfolio?.experience ?? [];

  const saveMutation = useMutation({
    mutationFn: () => updateExperience(experience),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/projects');
    },
  });

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim() || !company.trim()) return;
    setDrafts([
      ...experience,
      {
        role: role.trim(),
        company: company.trim(),
        period: period.trim(),
        description: description.trim(),
      },
    ]);
    setRole('');
    setCompany('');
    setPeriod('');
    setDescription('');
  };

  const updateEntry = (index: number, field: keyof ExperienceItem, value: string) => {
    const next = [...experience];
    next[index] = { ...next[index], [field]: value };
    setDrafts(next);
  };

  const removeEntry = (index: number) => {
    setDrafts(experience.filter((_, i) => i !== index));
  };

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading experience...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Work Experience</h1>
          <p className="mt-1 text-sm text-slate-600">Add your roles, companies, and key impact.</p>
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

      <Card>
        <form onSubmit={addEntry} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <Input
              label="Role / Title"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Frontend Engineer"
            />
            <Input
              label="Company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Corp"
            />
            <Input
              label="Period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="2023 – Present"
            />
          </div>
          <Textarea
            label="Description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your responsibilities and achievements..."
          />
          <Button type="submit" variant="outline">
            <Plus className="h-4 w-4" /> Add Experience
          </Button>
        </form>
      </Card>

      <div className="space-y-4">
        {experience.map((item, idx) => (
          <Card key={item._id || idx} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">
                {item.role} @ {item.company}
              </span>
              <Button variant="ghost" size="sm" onClick={() => removeEntry(idx)}>
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Input
                label="Role"
                value={item.role}
                onChange={(e) => updateEntry(idx, 'role', e.target.value)}
              />
              <Input
                label="Company"
                value={item.company}
                onChange={(e) => updateEntry(idx, 'company', e.target.value)}
              />
              <Input
                label="Period"
                value={item.period}
                onChange={(e) => updateEntry(idx, 'period', e.target.value)}
              />
            </div>
            <Textarea
              label="Description"
              rows={2}
              value={item.description}
              onChange={(e) => updateEntry(idx, 'description', e.target.value)}
            />
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Experience;
