import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoutine, useDeleteExercise, useAddExercise } from '../hooks/useRoutines';
import { useExercises, useBodyParts, useEquipment } from '../hooks/useExercises';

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

  const { data: exercises = [] } = useExercises({ bodyPart: bodyPart || undefined, equipment: equipment || undefined, search: search || undefined, limit: 30 });
  const { data: bodyParts = [] } = useBodyParts();
  const { data: equipmentList = [] } = useEquipment();

  async function handleAdd(exerciseId: string) {
    const position = routine?.exercises.length ?? 0;
    await addExercise.mutateAsync({
      exercise_id: exerciseId,
      sets: 3,
      reps: 10,
      rest_seconds: 60,
      position,
    });
    setShowPicker(false);
  }

  if (isLoading) return <p className="p-6 text-gray-500">Loading…</p>;
  if (isError || !routine) return <p className="p-6 text-red-500">Routine not found.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <button onClick={() => navigate('/routines')} className="text-sm text-indigo-600 hover:underline mb-4 block">← Back to routines</button>
      <h1 className="text-3xl font-bold mb-2">{routine.name}</h1>
      <p className="text-sm text-gray-500 mb-6">{routine.exercises.length} exercise{routine.exercises.length !== 1 ? 's' : ''}</p>

      {/* Exercise list */}
      <ul className="space-y-3 mb-6">
        {routine.exercises.length === 0 && <p className="text-gray-500">No exercises yet. Add some below.</p>}
        {routine.exercises.map((ex) => (
          <li key={ex.id} className="border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">{ex.exerciseId}</p>
              <p className="text-xs text-gray-500">{ex.sets} sets · {ex.reps} reps · {ex.restSeconds}s rest</p>
            </div>
            <button onClick={() => deleteExercise.mutate(ex.id)} className="text-sm text-red-500 hover:underline">Remove</button>
          </li>
        ))}
      </ul>

      <button
        onClick={() => setShowPicker(!showPicker)}
        className="bg-indigo-600 text-white px-4 py-2 rounded text-sm hover:bg-indigo-700"
      >
        {showPicker ? 'Cancel' : '+ Add exercise'}
      </button>

      {/* Exercise picker */}
      {showPicker && (
        <div className="mt-4 border rounded-xl p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            <input className="border rounded px-3 py-2 text-sm flex-1 min-w-40" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} />
            <select className="border rounded px-3 py-2 text-sm" value={bodyPart} onChange={(e) => setBodyPart(e.target.value)}>
              <option value="">All body parts</option>
              {bodyParts.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            <select className="border rounded px-3 py-2 text-sm" value={equipment} onChange={(e) => setEquipment(e.target.value)}>
              <option value="">All equipment</option>
              {equipmentList.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
          <ul className="space-y-2 max-h-64 overflow-y-auto">
            {exercises.map((ex) => (
              <li key={ex.id} className="flex items-center justify-between text-sm border-b pb-2">
                <div>
                  <span className="font-medium capitalize">{ex.name}</span>
                  <span className="text-gray-400 ml-2 capitalize">{ex.bodyPart} · {ex.equipment}</span>
                </div>
                <button onClick={() => handleAdd(ex.id)} className="text-indigo-600 hover:underline text-xs">Add</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
