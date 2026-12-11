import { apiClient } from './client';
import type { ApiResponse, User } from '../types/api';

export const getGitHubLoginUrl = (): string => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';
  return `${baseUrl}/auth/github`;
};

export const fetchCurrentUser = async (): Promise<User | null> => {
  try {
    const res = await apiClient.get<ApiResponse<{ user: User }>>('/auth/me');
    return res.data.data.user;
  } catch {
    return null;
  }
};

export const logoutUser = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};
