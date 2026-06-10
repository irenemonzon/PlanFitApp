import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoutine, useDeleteExercise, useAddExercise } from '../hooks/useRoutines';
import { useExercises, useBodyParts, useEquipment } from '../hooks/useExercises';
import { RoutineExerciseEntryCard } from '../components/RoutineExerciseEntryCard';
import { ExercisePickerCard } from '../components/ExercisePickerCard';
import type { Exercise } from '../types';

export default function RoutineEditorPage() {
  const { id } = useParams<{ id: string }>();
  const routineId = Number(id);
  const navigate = useNavigate();
  const { data: routine, isLoading, isError } = useRoutine(routineId);
  const deleteExercise = useDeleteExercise(routineId);
  const addExercise = useAddExercise(routineId);

  const [showPicker, setShowPicker] = useState(false);
  const [bodyPart, setBodyPart] = useState('');
  const [equipment, setEquipment] = useState('');
  const [search, setSearch] = useState('');

  const { data: exercises = [] } = useExercises({
    bodyPart: bodyPart || undefined,
    equipment: equipment || undefined,
    search: search || undefined,
    limit: 30,
  });
  const { data: bodyParts = [] } = useBodyParts();
  const { data: equipmentList = [] } = useEquipment();

  async function handleAdd(exerciseId: string) {
    const position = routine?.exercises.length ?? 0;
    await addExercise.mutateAsync({ exercise_id: exerciseId, sets: 3, reps: 10, rest_seconds: 60, position });
    setShowPicker(false);
  }

  if (isLoading) return <p className="p-6 text-gray-500">Loading…</p>;
  if (isError || !routine) return <p className="p-6 text-red-500">Routine not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <button
        type="button"
        onClick={() => navigate('/routines')}
        className="inline-flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-800 font-medium mb-5 transition-colors"
      >
        ← Back to routines
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{routine.name}</h1>
        <p className="text-sm text-gray-500 mt-1">
          {routine.exercises.length} exercise{routine.exercises.length !== 1 ? 's' : ''}
        </p>
      </div>

      {routine.exercises.length === 0 && !showPicker && (
        <div className="text-center py-12 text-gray-400 border border-dashed border-gray-200 rounded-xl mb-6">
          <p className="text-lg font-medium">No exercises yet</p>
          <p className="text-sm mt-1">Add exercises using the button below.</p>
        </div>
      )}

      {routine.exercises.length > 0 && (
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {routine.exercises.map((ex) => (
            <RoutineExerciseEntryCard key={ex.id} exercise={ex} onRemove={() => deleteExercise.mutate(ex.id)} />
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
          showPicker
            ? 'border border-gray-200 text-gray-600 hover:bg-gray-50'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {showPicker ? '✕ Cancel' : '+ Add exercise'}
      </button>

      {showPicker && (
        <div className="mt-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
          <div className="flex flex-wrap gap-2 mb-4">
            <input
              aria-label="Search exercises"
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent"
              placeholder="Search exercises…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={bodyPart}
              onChange={(e) => setBodyPart(e.target.value)}
            >
              <option value="">Body part</option>
              {bodyParts.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
            >
              <option value="">Equipment</option>
              {equipmentList.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3 max-h-[32rem] overflow-y-auto">
            {exercises.map((ex) => (
              <ExercisePickerCard key={ex.id} exercise={ex} onAdd={(exercise: Exercise) => handleAdd(exercise.id)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
