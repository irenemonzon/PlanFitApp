import { exercisesApi } from '../api/exercises';
import type { Exercise } from '../types';
import { Badge } from './Badge';

export function ExerciseModal({ exercise, onClose }: { exercise: Exercise; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative bg-gray-50 rounded-t-2xl overflow-hidden">
          <img
            src={exercisesApi.getImageUrl(exercise.id, 360)}
            alt={exercise.name}
            className="w-full h-56 object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/80 hover:bg-white rounded-full text-gray-600 hover:text-gray-900 transition-colors shadow-sm"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-bold capitalize text-gray-900 leading-tight mb-4">{exercise.name}</h2>

          <div className="flex flex-wrap gap-2 mb-5">
            <Badge label={exercise.bodyPart} />
            <Badge label={exercise.target} />
            <Badge label={exercise.equipment} />
            {exercise.difficulty && <Badge label={exercise.difficulty} />}
          </div>

          {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Secondary muscles</p>
              <div className="flex flex-wrap gap-1.5">
                {exercise.secondaryMuscles.map((m) => (
                  <span key={m} className="capitalize text-xs bg-gray-100 text-gray-600 rounded-full px-2.5 py-1">{m}</span>
                ))}
              </div>
            </div>
          )}

          {exercise.instructions && exercise.instructions.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Instructions</p>
              <ol className="space-y-3">
                {exercise.instructions.map((step, i) => (
                  <li key={step || i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {(!exercise.instructions || exercise.instructions.length === 0) &&
            (!exercise.secondaryMuscles || exercise.secondaryMuscles.length === 0) && (
              <p className="text-sm text-gray-400">No additional details available.</p>
            )}
        </div>
      </div>
    </div>
  );
}
