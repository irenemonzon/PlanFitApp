import client from './client';
import type { Routine } from '../types';

export interface CreateRoutinePayload {
  name: string;
  exercises?: {
    exercise_id: string;
    sets: number;
    reps: number;
    rest_seconds: number;
    position: number;
  }[];
}

export interface AddExercisePayload {
  exercise_id: string;
  sets: number;
  reps: number;
  rest_seconds: number;
  position: number;
}

export interface PatchExercisePayload {
  sets?: number;
  reps?: number;
  rest_seconds?: number;
  position?: number;
}

export const routinesApi = {
  list: () => client.get<Routine[]>('/routines').then((r) => r.data),
  get: (id: number) => client.get<Routine>(`/routines/${id}`).then((r) => r.data),
  create: (data: CreateRoutinePayload) =>
    client.post<Routine>('/routines', data).then((r) => r.data),
  patch: (id: number, data: { name: string }) =>
    client.patch<Routine>(`/routines/${id}`, data).then((r) => r.data),
  delete: (id: number) => client.delete(`/routines/${id}`),

  addExercise: (routineId: number, data: AddExercisePayload) =>
    client.post(`/routines/${routineId}/exercises`, data).then((r) => r.data),
  patchExercise: (routineId: number, rowId: number, data: PatchExercisePayload) =>
    client.patch(`/routines/${routineId}/exercises/${rowId}`, data).then((r) => r.data),
  deleteExercise: (routineId: number, rowId: number) =>
    client.delete(`/routines/${routineId}/exercises/${rowId}`),
};
