import { useMutation } from '@tanstack/react-query';
import { recommendationsApi, type RecommendationRequest } from '../api/recommendations';

export function useRecommendation() {
  return useMutation({
    mutationFn: (data: RecommendationRequest) => recommendationsApi.generate(data),
  });
}
