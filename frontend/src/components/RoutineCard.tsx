import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RoutineExerciseCard } from './RoutineExerciseCard';
import { ExerciseModal } from './ExerciseModal';
import type { Routine, Exercise } from '../types';

export function RoutineCard({ routine, onDelete }: { routine: Routine; onDelete: () => void }) {
  const [selected, setSelected] = useState<Exercise | null>(null);

  return (
    <li className="border rounded-xl p-4 hover:shadow-md hover:border-indigo-300 transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-semibold text-sm leading-snug">{routine.name}</p>
          <p className="text-xs text-gray-500 mt-1">{routine.exercises.length} exercise{routine.exercises.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Link to={`/routines/${routine.id}`} className="text-sm text-indigo-600 hover:underline">Edit</Link>
          <button onClick={onDelete} className="text-sm text-red-500 hover:underline">Delete</button>
        </div>
      </div>

      {routine.exercises.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t pt-4">
          {routine.exercises.map((ex) => (
            <RoutineExerciseCard key={ex.id} exerciseId={ex.exerciseId} onSelect={setSelected} />
          ))}
        </div>
      )}

      {selected && <ExerciseModal exercise={selected} onClose={() => setSelected(null)} />}
    </li>
  );
}
