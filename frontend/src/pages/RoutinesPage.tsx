import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRoutines, useCreateRoutine, useDeleteRoutine } from '../hooks/useRoutines';

export default function RoutinesPage() {
  const { data: routines, isLoading, isError } = useRoutines();
  const create = useCreateRoutine();
  const del = useDeleteRoutine();
  const [newName, setNewName] = useState('');

  async function handleCreate() {
    const name = newName.trim();
    if (!name) return;
    await create.mutateAsync({ name });
    setNewName('');
  }

  if (isLoading) return <p className="p-6 text-gray-500">Loading routines…</p>;
  if (isError) return <p className="p-6 text-red-500">Failed to load routines.</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Routines</h1>

      {/* Create */}
      <div className="flex gap-2 mb-6">
        <input
          className="border rounded px-3 py-2 flex-1 text-sm"
          placeholder="New routine name…"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
        />
        <button
          onClick={handleCreate}
          disabled={create.isPending || !newName.trim()}
          className="bg-indigo-600 text-white px-4 py-2 rounded text-sm disabled:opacity-50 hover:bg-indigo-700"
        >
          Create
        </button>
      </div>

      {/* List */}
      {routines?.length === 0 && <p className="text-gray-500">No routines yet. Create one above.</p>}
      <ul className="space-y-3">
        {routines?.map((r) => (
          <li key={r.id} className="border rounded-xl p-4 flex items-center justify-between hover:shadow-sm">
            <div>
              <p className="font-semibold">{r.name}</p>
              <p className="text-sm text-gray-500">{r.exercises.length} exercise{r.exercises.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="flex gap-2">
              <Link to={`/routines/${r.id}`} className="text-sm text-indigo-600 hover:underline">Edit</Link>
              <button
                onClick={() => del.mutate(r.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
