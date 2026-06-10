import { exercisesApi } from '../api/exercises';
import type { Exercise } from '../types';

export function ExercisePickerCard({ exercise, onAdd }: { exercise: Exercise; onAdd: (exercise: Exercise) => void }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md hover:border-indigo-300 transition-all">
      <div className="bg-gray-50 h-32 overflow-hidden">
        <img
          src={exercisesApi.getImageUrl(exercise.id)}
          alt={exercise.name}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="p-3 flex flex-col flex-1">
        <p className="font-semibold capitalize text-sm text-gray-900 leading-snug mb-1.5">{exercise.name}</p>
        <div className="flex flex-wrap gap-1 flex-1 mb-3">
          <span className="text-xs bg-indigo-50 text-indigo-700 rounded-full px-2 py-0.5 capitalize">{exercise.bodyPart}</span>
          <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5 capitalize">{exercise.equipment}</span>
        </div>
        <button
          type="button"
          onClick={() => onAdd(exercise)}
          className="w-full bg-indigo-600 text-white text-xs font-medium rounded-lg px-3 py-2 hover:bg-indigo-700 transition-colors"
        >
          + Add to routine
        </button>
      </div>
    </div>
  );
}
