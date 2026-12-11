import { apiClient } from './client';
import type {
  ApiResponse,
  ContactInfo,
  ExperienceItem,
  PersonalInfo,
  Portfolio,
  PortfolioProject,
  PortfolioTheme,
  PublicPortfolio,
  Repository,
  SeoSettings,
  Skill,
  User,
} from '../types/api';

// User
export const updateUserProfile = async (payload: Partial<Pick<User, 'displayName' | 'bio' | 'location' | 'website'>>) => {
  const res = await apiClient.patch<ApiResponse<{ user: User }>>('/users/profile', payload);
  return res.data.data.user;
};

export const uploadUserAvatar = async (file: File) => {
  const formData = new FormData();
  formData.append('avatar', file);
  const res = await apiClient.post<ApiResponse<{ user: User }>>('/users/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data.user;
};

// GitHub
export const syncGitHubRepositories = async () => {
  const res = await apiClient.post<
    ApiResponse<{ syncedCount: number; failedCount: number; syncedAt: string }>
  >('/github/sync');
  return res.data.data;
};

export const getGitHubSyncStatus = async () => {
  const res = await apiClient.get<
    ApiResponse<{ status: string; lastSyncedAt: string | null; error: string | null }>
  >('/github/sync-status');
  return res.data.data;
};

// Repositories
export const listRepositories = async (params: {
  search?: string;
  language?: string;
  sort?: 'updated_desc' | 'updated_asc' | 'stars_desc';
  page?: number;
  limit?: number;
}) => {
  const res = await apiClient.get<
    ApiResponse<{
      repositories: Repository[];
      pagination: { page: number; limit: number; total: number; totalPages: number };
    }>
  >('/repositories', { params });
  return res.data.data;
};

export const selectRepositories = async (repositoryIds: string[]) => {
  const res = await apiClient.put<ApiResponse<{ projects: PortfolioProject[] }>>(
    '/repositories/selection',
    { repositoryIds }
  );
  return res.data.data.projects;
};

// Portfolio
export const getPortfolio = async () => {
  const res = await apiClient.get<ApiResponse<{ portfolio: Portfolio }>>('/portfolio');
  return res.data.data.portfolio;
};

export const getPortfolioPreview = async () => {
  const res = await apiClient.get<ApiResponse<{ portfolio: Portfolio }>>('/portfolio/preview');
  return res.data.data.portfolio;
};

export const updatePersonalInfo = async (payload: Partial<PersonalInfo>) => {
  const res = await apiClient.patch<ApiResponse<{ personalInfo: PersonalInfo }>>(
    '/portfolio/personal-info',
    payload
  );
  return res.data.data.personalInfo;
};

export const updateAboutMe = async (aboutMe: string) => {
  const res = await apiClient.patch<ApiResponse<{ aboutMe: string }>>('/portfolio/about-me', {
    aboutMe,
  });
  return res.data.data.aboutMe;
};

export const updateExperience = async (experience: ExperienceItem[]) => {
  const res = await apiClient.patch<ApiResponse<{ experience: ExperienceItem[] }>>(
    '/portfolio/experience',
    { experience }
  );
  return res.data.data.experience;
};

export const uploadProjectImage = async (file: File) => {
  const formData = new FormData();
  formData.append('image', file);
  const res = await apiClient.post<ApiResponse<{ imageUrl: string }>>(
    '/portfolio/projects/image',
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );
  return res.data.data.imageUrl;
};

export const improveAboutMe = async (aboutMe: string) => {
  const res = await apiClient.post<ApiResponse<{ suggestedAboutMe: string }>>(
    '/ai/improve-about-me',
    { aboutMe }
  );
  return res.data.data.suggestedAboutMe;
};

export const updatePortfolioProjects = async (projects: Partial<PortfolioProject>[]) => {
  const res = await apiClient.patch<ApiResponse<{ projects: PortfolioProject[] }>>(
    '/portfolio/projects',
    { projects }
  );
  return res.data.data.projects;
};

export const updateSkills = async (skills: Skill[]) => {
  const res = await apiClient.patch<ApiResponse<{ skills: Skill[] }>>('/portfolio/skills', {
    skills,
  });
  return res.data.data.skills;
};

export const updateContact = async (payload: Partial<ContactInfo>) => {
  const res = await apiClient.patch<ApiResponse<{ contact: ContactInfo }>>(
    '/portfolio/contact',
    payload
  );
  return res.data.data.contact;
};

export const updateTheme = async (theme: PortfolioTheme) => {
  const res = await apiClient.patch<ApiResponse<{ theme: PortfolioTheme }>>('/portfolio/theme', {
    theme,
  });
  return res.data.data.theme;
};

// AI
export const improveProjectDescription = async (projectId: string) => {
  const res = await apiClient.post<
    ApiResponse<{
      projectId: string;
      currentDescription: string;
      aiSuggestion: { suggestedDescription: string; status: string; generatedAt: string };
    }>
  >('/ai/improve-description', { projectId });
  return res.data.data;
};

export const handleAiSuggestion = async (
  projectId: string,
  payload: { action: 'accept' | 'edit' | 'reject'; editedDescription?: string }
) => {
  const res = await apiClient.patch<
    ApiResponse<{ projectId: string; description: string; aiSuggestion: unknown }>
  >(`/ai/suggestions/${projectId}`, payload);
  return res.data.data;
};

// SEO
export const updateSeoSettings = async (payload: Partial<Omit<SeoSettings, 'canonicalUrl'>>) => {
  const res = await apiClient.patch<ApiResponse<{ seo: SeoSettings }>>('/seo', payload);
  return res.data.data.seo;
};

// Publish
export const checkSlugAvailability = async (slug: string) => {
  const res = await apiClient.get<
    ApiResponse<{ slug: string; available: boolean; reason: string | null }>
  >(`/publish/check-slug/${encodeURIComponent(slug)}`);
  return res.data.data;
};

export const publishPortfolio = async (slug?: string) => {
  const res = await apiClient.post<
    ApiResponse<{ isPublished: boolean; slug: string; publicUrl: string; publishedAt: string }>
  >('/publish', { slug });
  return res.data.data;
};

export const unpublishPortfolio = async () => {
  const res = await apiClient.post<ApiResponse<{ isPublished: boolean; slug: string }>>(
    '/publish/unpublish'
  );
  return res.data.data;
};

export const getPublicPortfolio = async (slug: string) => {
  const res = await apiClient.get<ApiResponse<{ portfolio: PublicPortfolio }>>(
    `/publish/${encodeURIComponent(slug)}`
  );
  return res.data.data.portfolio;
};

// Export
export const downloadPortfolioZip = async (filename = 'portfolio-react-tailwind.zip') => {
  const res = await apiClient.get('/export/zip', { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
