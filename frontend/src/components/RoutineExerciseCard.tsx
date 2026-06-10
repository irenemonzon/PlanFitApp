import { useExercise } from '../hooks/useExercises';
import { ExerciseCard } from './ExerciseCard';
import type { Exercise, RoutineExercise } from '../types';

interface Props {
  routineExercise: RoutineExercise;
  onSelect: (exercise: Exercise) => void;
}

export function RoutineExerciseCard({ routineExercise, onSelect }: Props) {
  const { data: exercise, isLoading } = useExercise(routineExercise.exerciseId);

  if (isLoading || !exercise) {
    return (
      <div className="border rounded-xl p-4 animate-pulse">
        <div className="w-full h-36 bg-gray-100 rounded-lg mb-3" />
        <div className="h-4 bg-gray-100 rounded w-3/4" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1.5">
      <ExerciseCard exercise={exercise} onSelect={onSelect} />
      <p className="text-xs font-medium text-gray-500 px-1">
        {routineExercise.sets} sets · {routineExercise.reps} reps · {routineExercise.restSeconds}s rest
      </p>
    </div>
  );
}
