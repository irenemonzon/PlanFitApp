import { z } from 'zod';

export const levelEnum = z.enum(['beginner', 'intermediate', 'advanced']);
export const goalEnum = z.enum(['strength', 'hypertrophy', 'endurance', 'weight_loss']);

export const profilePatchSchema = z.object({
  level: levelEnum.optional(),
  goal: goalEnum.optional(),
  equipment_access: z.array(z.string()).optional(),
}).strict();

export const routineExerciseSchema = z.object({
  exercise_id: z.string(),
  sets: z.number().int().positive(),
  reps: z.number().int().positive(),
  rest_seconds: z.number().int().nonnegative(),
  position: z.number().int().nonnegative(),
});

export const createRoutineSchema = z.object({
  name: z.string().min(1),
  exercises: z.array(routineExerciseSchema).optional(),
});

export const patchRoutineSchema = z.object({
  name: z.string().min(1).optional(),
}).strict();

export const patchRoutineExerciseSchema = z.object({
  sets: z.number().int().positive().optional(),
  reps: z.number().int().positive().optional(),
  rest_seconds: z.number().int().nonnegative().optional(),
  position: z.number().int().nonnegative().optional(),
}).strict();

export const recommendationSchema = z.object({
  level: levelEnum.optional(),
  goal: goalEnum.optional(),
  equipment: z.array(z.string()).optional(),
  days_per_week: z.number().int().min(1).max(7).optional(),
});
