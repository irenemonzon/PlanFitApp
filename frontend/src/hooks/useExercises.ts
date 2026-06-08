import { useQuery } from '@tanstack/react-query';
import { exercisesApi, type ExerciseFilters } from '../api/exercises';

export function useExercises(filters: ExerciseFilters) {
  return useQuery({
    queryKey: ['exercises', filters],
    queryFn: () => exercisesApi.list(filters),
  });
}

export function useExercise(id: string) {
  return useQuery({
    queryKey: ['exercises', id],
    queryFn: () => exercisesApi.getById(id),
    staleTime: 24 * 60 * 60 * 1000,
  });
}

export function useBodyParts() {
  return useQuery({
    queryKey: ['body-parts'],
    queryFn: exercisesApi.getBodyParts,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

export function useEquipment() {
  return useQuery({
    queryKey: ['equipment'],
    queryFn: exercisesApi.getEquipment,
    staleTime: 24 * 60 * 60 * 1000,
  });
}

export function useTargets() {
  return useQuery({
    queryKey: ['targets'],
    queryFn: exercisesApi.getTargets,
    staleTime: 24 * 60 * 60 * 1000,
  });
}
