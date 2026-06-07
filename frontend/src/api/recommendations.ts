import client from './client';
import type { Recommendation } from '../types';

export interface RecommendationRequest {
  level?: string;
  goal?: string;
  equipment?: string[];
  days_per_week?: number;
}

export const recommendationsApi = {
  generate: (data: RecommendationRequest = {}) =>
    client.post<Recommendation>('/recommendations', data).then((r) => r.data),
};
