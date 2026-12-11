import { useQuery } from '@tanstack/react-query';
import { fetchCurrentUser } from '../api/authApi';
import type { User } from '../types/api';

export const useCurrentUser = () => {
  return useQuery<User | null>({
    queryKey: ['currentUser'],
    queryFn: fetchCurrentUser,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};
