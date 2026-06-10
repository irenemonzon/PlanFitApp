import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RoutineExerciseCard } from './RoutineExerciseCard';
import { ExerciseModal } from './ExerciseModal';
import type { Routine, Exercise } from '../types';

export function RoutineCard({ routine, onDelete }: { routine: Routine; onDelete: () => void }) {
  const [selected, setSelected] = useState<Exercise | null>(null);

  return (
    <li className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
      <div className="px-5 py-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-gray-900">{routine.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">
            {routine.exercises.length} exercise{routine.exercises.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Link
            to={`/routines/${routine.id}`}
            className="px-3 py-1.5 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={onDelete}
            className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>

      {routine.exercises.length > 0 && (
        <div className="border-t border-gray-100 px-5 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {routine.exercises.map((ex) => (
            <RoutineExerciseCard key={ex.id} routineExercise={ex} onSelect={setSelected} />
          ))}
        </div>
      )}

      {selected && <ExerciseModal exercise={selected} onClose={() => setSelected(null)} />}
    </li>
  );
}
