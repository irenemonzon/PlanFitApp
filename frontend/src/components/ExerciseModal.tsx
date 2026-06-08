import { exercisesApi } from '../api/exercises';
import type { Exercise } from '../types';
import { Badge } from './Badge';

export function ExerciseModal({ exercise, onClose }: { exercise: Exercise; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={exercisesApi.getImageUrl(exercise.id, 360)}
          alt={exercise.name}
          className="w-full h-56 object-contain bg-gray-100 rounded-t-2xl"
        />
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-bold capitalize leading-tight pr-4">{exercise.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl leading-none flex-shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            <Badge label={exercise.bodyPart} />
            <Badge label={exercise.target} />
            <Badge label={exercise.equipment} />
            {exercise.difficulty && <Badge label={exercise.difficulty} />}
          </div>

          {/* Secondary muscles */}
          {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Secondary muscles
              </p>
              <div className="flex flex-wrap gap-2">
                {exercise.secondaryMuscles.map((m) => (
                  <span
                    key={m}
                    className="capitalize text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-0.5"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Instructions */}
          {exercise.instructions && exercise.instructions.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Instructions
              </p>
              <ol className="space-y-2">
                {exercise.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {(!exercise.instructions || exercise.instructions.length === 0) &&
            (!exercise.secondaryMuscles || exercise.secondaryMuscles.length === 0) && (
              <p className="text-sm text-gray-400">No additional details available for this exercise.</p>
            )}
        </div>
      </div>
    </div>
  );
}
