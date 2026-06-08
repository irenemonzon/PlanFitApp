export interface User {
  id: number;
  email: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  goal: 'strength' | 'hypertrophy' | 'endurance' | 'weight_loss';
  equipmentAccess: string[];
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  bodyPart: string;
  target: string;
  equipment: string;
  gifUrl: string;
  difficulty?: string;
  description?: string;
  category?: string;
  secondaryMuscles?: string[];
  instructions?: string[];
}

export interface RoutineExercise {
  id: number;
  routineId: number;
  exerciseId: string;
  sets: number;
  reps: number;
  restSeconds: number;
  position: number;
}

export interface Routine {
  id: number;
  userId: number;
  name: string;
  createdAt: string;
  exercises: RoutineExercise[];
}

export interface RecommendedExercise {
  exercise_id: string;
  exercise_name: string;
  body_part: string;
  target: string;
  equipment: string;
  sets: number;
  reps: number;
  rest_seconds: number;
  position: number;
}

export interface Recommendation {
  name: string;
  level: string;
  goal: string;
  days_per_week: number;
  exercises: RecommendedExercise[];
}
