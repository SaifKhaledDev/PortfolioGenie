import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Upload, ArrowRight } from 'lucide-react';
import { getPortfolio, updatePersonalInfo, uploadUserAvatar } from '../api/portfolioApi';
import { BuilderTabs } from '../components/BuilderTabs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input, Textarea } from '../components/ui/Input';

const personalInfoSchema = Yup.object({
  fullName: Yup.string().max(100, 'Max 100 characters'),
  headline: Yup.string().max(160, 'Max 160 characters'),
  bio: Yup.string().max(1500, 'Max 1500 characters'),
});

export const PersonalInfo: React.FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: portfolio, isLoading } = useQuery({
    queryKey: ['portfolio'],
    queryFn: getPortfolio,
  });

  const saveMutation = useMutation({
    mutationFn: updatePersonalInfo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      navigate('/builder/about-me');
    },
  });

  const avatarMutation = useMutation({
    mutationFn: uploadUserAvatar,
    onSuccess: (user) => {
      updatePersonalInfo({ avatarUrl: user.avatarUrl }).then(() => {
        queryClient.invalidateQueries({ queryKey: ['portfolio'] });
        queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      });
    },
  });

  if (isLoading) {
    return <div className="p-8 text-sm text-slate-500">Loading personal info...</div>;
  }

  const info = portfolio?.personalInfo;

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6 lg:p-8">
      <BuilderTabs />

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Personal Information</h1>
        <p className="mt-1 text-sm text-slate-600">
          This appears at the top of your portfolio hero section.
        </p>
      </div>

      <Card>
        <div className="mb-6 flex items-center gap-4">
          {info?.avatarUrl ? (
            <img src={info.avatarUrl} alt="Avatar" className="h-16 w-16 rounded-full object-cover" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-lg font-bold text-violet-700">
              {(info?.fullName || 'PG').slice(0, 2).toUpperCase()}
            </div>
          )}
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
              <Upload className="h-3.5 w-3.5" />
              {avatarMutation.isPending ? 'Uploading...' : 'Upload Avatar'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) avatarMutation.mutate(file);
                }}
              />
            </label>
            <p className="mt-1 text-xs text-slate-500">JPEG, PNG, or WebP up to 5MB</p>
          </div>
        </div>

        <Formik
          enableReinitialize
          initialValues={{
            fullName: info?.fullName || '',
            headline: info?.headline || '',
            bio: info?.bio || '',
          }}
          validationSchema={personalInfoSchema}
          onSubmit={(values) => saveMutation.mutate(values)}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form className="space-y-4">
              <Input
                label="Full Name"
                name="fullName"
                value={values.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.fullName ? errors.fullName : undefined}
                placeholder="Maya Chen"
              />
              <Input
                label="Headline"
                name="headline"
                value={values.headline}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.headline ? errors.headline : undefined}
                placeholder="Full Stack Engineer building developer tools"
              />
              <Textarea
                label="Bio"
                name="bio"
                rows={4}
                value={values.bio}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.bio ? errors.bio : undefined}
                placeholder="Tell visitors about your background and what you build..."
              />

              <div className="flex justify-end pt-2">
                <Button type="submit" disabled={saveMutation.isPending}>
                  {saveMutation.isPending ? 'Saving...' : 'Save & Continue'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};

export default PersonalInfo;
