import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { routinesApi, type CreateRoutinePayload, type AddExercisePayload, type PatchExercisePayload } from '../api/routines';

export function useRoutines() {
  return useQuery({ queryKey: ['routines'], queryFn: routinesApi.list, staleTime: 0 });
}

export function useRoutine(id: number) {
  return useQuery({ queryKey: ['routines', id], queryFn: () => routinesApi.get(id) });
}

export function useCreateRoutine() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateRoutinePayload) => routinesApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines'] }),
  });
}

export function usePatchRoutine(id: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string }) => routinesApi.patch(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines'] }),
  });
}

export function useDeleteRoutine() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => routinesApi.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines'] }),
  });
}

export function useAddExercise(routineId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: AddExercisePayload) => routinesApi.addExercise(routineId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines', routineId] }),
  });
}

export function usePatchExercise(routineId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ rowId, data }: { rowId: number; data: PatchExercisePayload }) =>
      routinesApi.patchExercise(routineId, rowId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines', routineId] }),
  });
}

export function useDeleteExercise(routineId: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (rowId: number) => routinesApi.deleteExercise(routineId, rowId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['routines', routineId] }),
  });
}
