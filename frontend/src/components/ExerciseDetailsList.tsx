import type { Exercise } from '../types';

export function ExerciseDetailsList({ exercise }: { exercise: Exercise }) {
  return (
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
  );
}
