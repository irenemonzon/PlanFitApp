import { exercisesApi } from '../api/exercises';
import { ExerciseDetailsList } from './ExerciseDetailsList';
import type { Exercise } from '../types';

export function ExerciseCard({ exercise, onSelect }: { exercise: Exercise; onSelect: (exercise: Exercise) => void }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(exercise)}
      className="bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-0.5 hover:border-indigo-300 transition-all duration-200 group w-full text-left"
    >
      <div className="bg-gray-50 h-40 overflow-hidden flex items-center justify-center">
        <img
          src={exercisesApi.getImageUrl(exercise.id)}
          alt={exercise.name}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-3">
        <p className="font-semibold capitalize text-sm text-gray-900 leading-snug mb-2">{exercise.name}</p>
        <ExerciseDetailsList exercise={exercise} />
      </div>
    </button>
  );
}
