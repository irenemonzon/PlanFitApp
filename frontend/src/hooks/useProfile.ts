import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileApi, type ProfilePatch } from '../api/profile';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: profileApi.get,
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ProfilePatch) => profileApi.patch(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile'] }),
  });
}
