export interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  status: 'error';
  message: string;
  code: string;
  errors?: Record<string, string>;
}

export interface User {
  _id: string;
  githubId: string;
  username: string;
  displayName: string;
  email: string;
  avatarUrl: string;
  bio: string;
  location: string;
  website: string;
  githubProfileUrl: string;
  lastGithubSyncAt: string | null;
  githubSyncStatus: 'idle' | 'syncing' | 'completed' | 'failed';
  githubSyncError?: string;
}

export interface Repository {
  _id: string;
  owner: string;
  githubRepoId: number;
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  homepage: string;
  defaultBranch: string;
  primaryLanguage: string;
  languages: string[];
  topics: string[];
  stars: number;
  forks: number;
  isFork: boolean;
  githubUpdatedAt: string | null;
  syncedAt: string;
}

export interface AiSuggestion {
  suggestedDescription: string;
  status: 'pending' | 'accepted' | 'rejected';
  generatedAt: string | null;
}

export interface PortfolioProject {
  _id: string;
  repository: string | null;
  order: number;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  imageUrl: string;
  aiSuggestion: AiSuggestion | null;
}

export interface ExperienceItem {
  _id?: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface PersonalInfo {
  fullName: string;
  headline: string;
  bio: string;
  avatarUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
}

export type PortfolioTheme = 'minimal' | 'modern' | 'developer' | 'creative';

export interface SeoSettings {
  title: string;
  description: string;
  ogImage: string;
  canonicalUrl: string;
  keywords: string[];
}

export interface Portfolio {
  _id: string;
  owner: string;
  isPublished: boolean;
  slug: string | null;
  publicUrl: string;
  publishedAt: string | null;
  personalInfo: PersonalInfo;
  aboutMe: string;
  experience: ExperienceItem[];
  projects: PortfolioProject[];
  skills: Skill[];
  contact: ContactInfo;
  theme: PortfolioTheme;
  seo: SeoSettings;
}

export interface PublicPortfolio {
  slug: string;
  publicUrl: string;
  publishedAt: string | null;
  theme: PortfolioTheme;
  personalInfo: PersonalInfo;
  aboutMe: string;
  experience: ExperienceItem[];
  projects: Omit<PortfolioProject, '_id' | 'repository' | 'aiSuggestion'>[];
  skills: Skill[];
  contact: ContactInfo;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    canonicalUrl: string;
    openGraph: {
      title: string;
      description: string;
      url: string;
      type: string;
      image: string;
    };
    structuredData: Record<string, unknown>;
  };
}
