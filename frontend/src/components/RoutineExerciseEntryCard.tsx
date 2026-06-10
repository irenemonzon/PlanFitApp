import { useExercise } from '../hooks/useExercises';
import { exercisesApi } from '../api/exercises';
import type { RoutineExercise } from '../types';

export function RoutineExerciseEntryCard({ exercise, onRemove }: { exercise: RoutineExercise; onRemove: () => void }) {
  const { data: details, isLoading } = useExercise(exercise.exerciseId);

  if (isLoading || !details) {
    return (
      <li className="bg-white border border-gray-200 rounded-xl overflow-hidden animate-pulse">
        <div className="w-full h-36 bg-gray-100" />
        <div className="p-3 space-y-2">
          <div className="h-3 bg-gray-100 rounded w-3/4" />
          <div className="h-3 bg-gray-100 rounded w-1/2" />
        </div>
      </li>
    );
  }

  return (
    <li className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col">
      <div className="bg-gray-50 h-36 overflow-hidden">
        <img
          src={exercisesApi.getImageUrl(details.id)}
          alt={details.name}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="p-3 flex flex-col flex-1">
        <p className="font-semibold capitalize text-sm text-gray-900 leading-snug mb-2">{details.name}</p>
        <div className="flex gap-1 mb-3">
          <span className="text-xs bg-indigo-50 text-indigo-700 rounded-full px-2 py-0.5 capitalize">{details.bodyPart}</span>
          <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5 capitalize">{details.equipment}</span>
        </div>
        <p className="text-xs font-medium text-gray-500 mb-3">
          {exercise.sets} sets · {exercise.reps} reps · {exercise.restSeconds}s rest
        </p>
        <button
          type="button"
          onClick={onRemove}
          className="mt-auto w-full border border-red-200 text-red-500 text-xs font-medium rounded-lg px-3 py-1.5 hover:bg-red-50 transition-colors"
        >
          Remove
        </button>
      </div>
    </li>
  );
}
