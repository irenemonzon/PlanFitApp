import { useExercise } from '../hooks/useExercises';
import { exercisesApi } from '../api/exercises';
import { ExerciseDetailsList } from './ExerciseDetailsList';
import type { RoutineExercise } from '../types';

export function RoutineExerciseEntryCard({ exercise, onRemove }: { exercise: RoutineExercise; onRemove: () => void }) {
  const { data: details, isLoading } = useExercise(exercise.exerciseId);

  if (isLoading || !details) {
    return (
      <li className="border rounded-xl p-4 animate-pulse">
        <div className="w-full h-36 bg-gray-100 rounded-lg mb-3" />
        <div className="h-4 bg-gray-100 rounded w-3/4" />
      </li>
    );
  }

  return (
    <li className="border rounded-xl p-4 flex flex-col">
      <img
        src={exercisesApi.getImageUrl(details.id)}
        alt={details.name}
        loading="lazy"
        className="w-full h-36 object-contain rounded-lg bg-gray-100 mb-3"
      />
      <p className="font-semibold capitalize text-sm mb-2 leading-snug">{details.name}</p>
      <ExerciseDetailsList exercise={details} />
      <p className="text-xs text-gray-500 mt-3 pt-3 border-t">{exercise.sets} sets · {exercise.reps} reps · {exercise.restSeconds}s rest</p>
      <button
        onClick={onRemove}
        className="mt-3 w-full border border-red-200 text-red-500 text-sm rounded px-3 py-1.5 hover:bg-red-50 transition"
      >
        Remove
      </button>
    </li>
  );
}
