import { useExercise } from '../hooks/useExercises';
import { ExerciseCard } from './ExerciseCard';
import type { Exercise } from '../types';

export function RoutineExerciseCard({ exerciseId, onSelect }: { exerciseId: string; onSelect: (exercise: Exercise) => void }) {
  const { data: exercise, isLoading } = useExercise(exerciseId);

  if (isLoading || !exercise) {
    return (
      <div className="border rounded-xl p-4 animate-pulse">
        <div className="w-full h-36 bg-gray-100 rounded-lg mb-3" />
        <div className="h-4 bg-gray-100 rounded w-3/4" />
      </div>
    );
  }

  return <ExerciseCard exercise={exercise} onSelect={onSelect} />;
}
