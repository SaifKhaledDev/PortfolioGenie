import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { ArrowRight } from 'lucide-react';
import { getPortfolio, updateContact, updateTheme } from '../api/portfolioApi';
import type { PortfolioTheme } from '../types/api';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

const contactSchema = Yup.object({
  email: Yup.string().email('Invalid email').nullable(),
  phone: Yup.string().max(30).nullable(),
  location: Yup.string().max(100).nullable(),
  github: Yup.string().url('Invalid URL').nullable(),
  linkedin: Yup.string().url('Invalid URL').nullable(),
  twitter: Yup.string().url('Invalid URL').nullable(),
  website: Yup.string().url('Invalid URL').nullable(),
});

const themes: {
  id: PortfolioTheme;
  name: string;
  desc: string;
  bg: string;
  secondary: string;
  accent: string;
  text: string;
}[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    desc: 'Warm cream to soft lavender',
    bg: '#FFF5EE',
    secondary: '#FDE8E0',
    accent: '#F5E6FF',
    text: '#0F172A',
  },
  {
    id: 'modern',
    name: 'Modern',
    desc: 'Subtle blue blending into violet',
    bg: '#EEF2FF',
    secondary: '#E0E7FF',
    accent: '#F3E8FF',
    text: '#0F172A',
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Soft mint blending into purple',
    bg: '#ECFDF5',
    secondary: '#D1FAE5',
    accent: '#EDE9FE',
    text: '#0F172A',
  },
  {
    id: 'developer',
    name: 'Developer',
    desc: 'Clean sky blue to soft indigo',
    bg: '#F0F9FF',
    secondary: '#E0F2FE',
    accent: '#EEF2FF',
    text: '#0F172A',
  },
];

export const Contact: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const saveMutation = useMutation({
    mutationFn: async (values: {
      email: string;
      phone: string;
      location: string;
      github: string;
      linkedin: string;
      twitter: string;
      website: string;
      theme: PortfolioTheme;
    }) => {
      const { theme, ...contact } = values;
      await Promise.all([updateContact(contact), updateTheme(theme)]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/preview');
    },
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading contact & theme...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Contact & Theme</h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure how visitors can reach you and choose your portfolio theme.
        </p>
      </div>

      <Formik
        enableReinitialize
        initialValues={{
          email: portfolio?.contact.email || '',
          phone: portfolio?.contact.phone || '',
          location: portfolio?.contact.location || '',
          github: portfolio?.contact.github || '',
          linkedin: portfolio?.contact.linkedin || '',
          twitter: portfolio?.contact.twitter || '',
          website: portfolio?.contact.website || '',
          theme: portfolio?.theme || 'minimal',
        }}
        validationSchema={contactSchema}
        onSubmit={(values) => saveMutation.mutate(values)}
      >
        {({ values, errors, touched, handleChange, handleBlur, setFieldValue }) => (
          <Form className="space-y-6">
            <Card className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email ? errors.email : undefined}
                />
                <Input
                  label="Phone"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.phone ? errors.phone : undefined}
                />
                <Input
                  label="Location"
                  name="location"
                  value={values.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.location ? errors.location : undefined}
                  placeholder="Cairo, Egypt"
                />
                <Input
                  label="GitHub URL"
                  name="github"
                  value={values.github}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.github ? errors.github : undefined}
                />
                <Input
                  label="LinkedIn URL"
                  name="linkedin"
                  value={values.linkedin}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.linkedin ? errors.linkedin : undefined}
                />
                <Input
                  label="Twitter / X URL"
                  name="twitter"
                  value={values.twitter}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.twitter ? errors.twitter : undefined}
                />
                <Input
                  label="Personal Website"
                  name="website"
                  value={values.website}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.website ? errors.website : undefined}
                />
              </div>
            </Card>

            <Card className="space-y-3">
              <h2 className="text-base font-semibold text-slate-900">Portfolio Theme</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {themes.map((t) => {
                  const isSelected = values.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFieldValue('theme', t.id)}
                      className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-violet-600 bg-violet-50/50 ring-2 ring-violet-600/20'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className="mb-3 h-10 w-full rounded-xl border border-black/5"
                        style={{
                          background: `linear-gradient(135deg, ${t.bg} 0%, ${t.secondary} 60%, ${t.accent} 100%)`,
                        }}
                      />
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-slate-900">{t.name}</p>
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: t.bg }}
                            title={`Background: ${t.bg}`}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: t.secondary }}
                            title={`Secondary: ${t.secondary}`}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: t.accent }}
                            title={`Accent: ${t.accent}`}
                          />
                          <span
                            className="h-4 w-4 rounded-full border border-black/10"
                            style={{ backgroundColor: t.text }}
                            title={`Text: ${t.text}`}
                          />
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">{t.desc}</p>
                    </button>
                  );
                })}
              </div>
            </Card>

            <div className="flex justify-end">
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending ? 'Saving...' : 'Save & Preview'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Contact;
