import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Rocket, Download, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  checkSlugAvailability,
  downloadPortfolioZip,
  getPortfolio,
  publishPortfolio,
  unpublishPortfolio,
  updateSeoSettings,
} from '../api/portfolioApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';

const seoSchema = Yup.object({
  title: Yup.string().max(70, 'Max 70 characters'),
  description: Yup.string().max(160, 'Max 160 characters'),
  ogImage: Yup.string().url('Invalid URL').nullable(),
});

export const ExportPublish: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const [slug, setSlug] = useState('');
  const [slugStatus, setSlugStatus] = useState<{
    available: boolean;
    reason: string | null;
  } | null>(null);
  const [publishError, setPublishError] = useState('');

  const activeSlug = slug || portfolio?.slug || '';

  const checkMutation = useMutation({
    mutationFn: checkSlugAvailability,
    onSuccess: (data) => setSlugStatus({ available: data.available, reason: data.reason }),
  });

  const seoMutation = useMutation({
    mutationFn: updateSeoSettings,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['portfolio'] }),
  });

  const publishMutation = useMutation({
    mutationFn: () => publishPortfolio(activeSlug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/success');
    },
    onError: (err: Error) => {
      setPublishError(err.message || 'Ensure 3–6 projects and a valid slug before publishing.');
    },
  });

  const unpublishMutation = useMutation({
    mutationFn: unpublishPortfolio,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['portfolio'] }),
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading publish settings...</div>;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Export & Publish</h1>
        <p className="mt-1 text-sm text-slate-600">
          Configure SEO metadata, publish your live portfolio, or download the React + Tailwind
          source code.
        </p>
      </div>

      {/* Publish Card */}
      <Card className="space-y-4">
        <h2 className="text-base font-semibold text-slate-900">Public Portfolio URL</h2>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Input
              label="Portfolio Slug"
              value={activeSlug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugStatus(null);
              }}
              placeholder="maya-chen"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => activeSlug && checkMutation.mutate(activeSlug)}
            disabled={!activeSlug || checkMutation.isPending}
          >
            Check Availability
          </Button>
        </div>

        {slugStatus && (
          <div
            className={`flex items-center gap-2 text-xs font-medium ${
              slugStatus.available ? 'text-emerald-600' : 'text-red-600'
            }`}
          >
            {slugStatus.available ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> Slug is available!
              </>
            ) : (
              <>
                <AlertCircle className="h-4 w-4" /> {slugStatus.reason || 'Slug unavailable'}
              </>
            )}
          </div>
        )}

        {publishError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
            {publishError}
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <Button onClick={() => publishMutation.mutate()} disabled={publishMutation.isPending}>
            <Rocket className="h-4 w-4" />
            {publishMutation.isPending ? 'Publishing...' : 'Publish Portfolio'}
          </Button>
          {portfolio?.isPublished && (
            <Button
              variant="outline"
              onClick={() => unpublishMutation.mutate()}
              disabled={unpublishMutation.isPending}
            >
              Unpublish
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => downloadPortfolioZip(`${activeSlug || 'portfolio'}-react-tailwind.zip`)}
          >
            <Download className="h-4 w-4" /> Download ZIP
          </Button>
        </div>
      </Card>

      {/* SEO Card */}
      <Card>
        <h2 className="mb-4 text-base font-semibold text-slate-900">SEO Settings</h2>
        <Formik
          enableReinitialize
          initialValues={{
            title: portfolio?.seo.title || '',
            description: portfolio?.seo.description || '',
            ogImage: portfolio?.seo.ogImage || '',
          }}
          validationSchema={seoSchema}
          onSubmit={(values) => seoMutation.mutate(values)}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form className="space-y-4">
              <Input
                label="SEO Title"
                name="title"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.title ? errors.title : undefined}
                placeholder="Maya Chen — Full Stack Developer"
              />
              <Textarea
                label="Meta Description"
                name="description"
                rows={3}
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.description ? errors.description : undefined}
                placeholder="Portfolio showcasing open-source projects and engineering work."
              />
              <Input
                label="Open Graph Image URL"
                name="ogImage"
                value={values.ogImage}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.ogImage ? errors.ogImage : undefined}
              />
              <Button type="submit" variant="outline" disabled={seoMutation.isPending}>
                {seoMutation.isPending ? 'Saving SEO...' : 'Save SEO Settings'}
              </Button>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};

export default ExportPublish;
