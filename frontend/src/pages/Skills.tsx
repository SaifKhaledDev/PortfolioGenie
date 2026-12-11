import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import { getPortfolio, updateSkills } from '../api/portfolioApi';
import type { Skill } from '../types/api';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

export const Skills: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [drafts, setDrafts] = useState<Skill[] | null>(null);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Frontend');
  const [newLevel, setNewLevel] = useState<Skill['level']>('intermediate');

  const skills = drafts ?? portfolio?.skills ?? [];

  const saveMutation = useMutation({
    mutationFn: updateSkills,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/contact');
    },
  });

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setDrafts([...skills, { name: newName.trim(), category: newCategory, level: newLevel }]);
    setNewName('');
  };

  const removeSkill = (index: number) => {
    setDrafts(skills.filter((_, i) => i !== index));
  };

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading skills...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Skills & Technologies</h1>
          <p className="mt-1 text-sm text-slate-600">Add the technical skills you want to highlight.</p>
        </div>
        <Button
          className="self-start sm:self-auto whitespace-nowrap shrink-0"
          onClick={() => saveMutation.mutate(skills)}
          disabled={saveMutation.isPending}
        >
          {saveMutation.isPending ? 'Saving...' : 'Save & Continue'}
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Button>
      </div>

      <Card>
        <form onSubmit={addSkill} className="grid gap-3 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-5">
            <Input
              label="Skill Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="TypeScript"
            />
          </div>
          <div className="sm:col-span-3">
            <Input
              label="Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              placeholder="Frontend"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Level</label>
            <select
              value={newLevel}
              onChange={(e) => setNewLevel(e.target.value as Skill['level'])}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4" /> Add
            </Button>
          </div>
        </form>
      </Card>

      <div className="space-y-2">
        {skills.map((skill, idx) => (
          <Card key={`${skill.name}-${idx}`} className="flex items-center justify-between p-4">
            <div>
              <span className="font-semibold text-slate-900">{skill.name}</span>
              <span className="ml-2 text-xs text-slate-500">
                {skill.category} • {skill.level}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => removeSkill(idx)}>
              <Trash2 className="h-4 w-4 text-red-500" />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Skills;
