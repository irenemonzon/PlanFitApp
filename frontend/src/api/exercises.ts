import client from './client';
import type { Exercise } from '../types';

export interface ExerciseFilters {
  bodyPart?: string;
  equipment?: string;
  target?: string;
  difficulty?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export const exercisesApi = {
  list: (filters: ExerciseFilters = {}) =>
    client.get<Exercise[]>('/exercises', { params: filters }).then((r) => r.data),

  getById: (id: string) =>
    client.get<Exercise>(`/exercises/${id}`).then((r) => r.data),

  getImageUrl: (id: string, resolution = 180) =>
    `${import.meta.env.VITE_API_URL}/exercises/${id}/image?resolution=${resolution}`,

  getBodyParts: () =>
    client.get<string[]>('/exercises/body-parts').then((r) => r.data),

  getEquipment: () =>
    client.get<string[]>('/exercises/equipment').then((r) => r.data),

  getTargets: () =>
    client.get<string[]>('/exercises/targets').then((r) => r.data),
};
