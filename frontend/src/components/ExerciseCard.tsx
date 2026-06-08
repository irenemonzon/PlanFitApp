import { exercisesApi } from '../api/exercises';
import type { Exercise } from '../types';

export function ExerciseCard({ exercise, onSelect }: { exercise: Exercise; onSelect: (exercise: Exercise) => void }) {
  return (
    <div
      onClick={() => onSelect(exercise)}
      className="border rounded-xl p-4 hover:shadow-md hover:border-indigo-300 transition cursor-pointer"
    >
      <img
        src={exercisesApi.getImageUrl(exercise.id)}
        alt={exercise.name}
        loading="lazy"
        className="w-full h-36 object-contain rounded-lg bg-gray-100 mb-3"
      />
      <p className="font-semibold capitalize text-sm mb-2 leading-snug">{exercise.name}</p>
      <dl className="space-y-1 text-xs text-gray-500">
        <div className="flex gap-1">
          <dt className="font-medium text-gray-400">Body part:</dt>
          <dd className="capitalize">{exercise.bodyPart}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="font-medium text-gray-400">Equipment:</dt>
          <dd className="capitalize">{exercise.equipment}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="font-medium text-gray-400">Target muscle:</dt>
          <dd className="capitalize">{exercise.target}</dd>
        </div>
        {exercise.difficulty && (
          <div className="flex gap-1">
            <dt className="font-medium text-gray-400">Difficulty:</dt>
            <dd className="capitalize">{exercise.difficulty}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
