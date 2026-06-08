import { exercisesApi } from '../api/exercises';
import { ExerciseDetailsList } from './ExerciseDetailsList';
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
      <ExerciseDetailsList exercise={exercise} />
    </div>
  );
}
