import { exercisesApi } from '../api/exercises';
import { ExerciseDetailsList } from './ExerciseDetailsList';
import type { Exercise } from '../types';

export function ExercisePickerCard({ exercise, onAdd }: { exercise: Exercise; onAdd: (exercise: Exercise) => void }) {
  return (
    <div className="border rounded-xl p-4 hover:shadow-md hover:border-indigo-300 transition flex flex-col">
      <img
        src={exercisesApi.getImageUrl(exercise.id)}
        alt={exercise.name}
        loading="lazy"
        className="w-full h-36 object-contain rounded-lg bg-gray-100 mb-3"
      />
      <p className="font-semibold capitalize text-sm mb-2 leading-snug">{exercise.name}</p>
      <div className="flex-1">
        <ExerciseDetailsList exercise={exercise} />
      </div>
      <button
        onClick={() => onAdd(exercise)}
        className="mt-3 w-full bg-indigo-600 text-white text-sm rounded px-3 py-1.5 hover:bg-indigo-700 transition"
      >
        + Add to routine
      </button>
    </div>
  );
}
