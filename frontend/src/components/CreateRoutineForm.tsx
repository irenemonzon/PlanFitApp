import { useState } from 'react';

export function CreateRoutineForm({ onCreate, isPending }: { onCreate: (name: string) => Promise<unknown>; isPending: boolean }) {
  const [name, setName] = useState('');

  async function handleSubmit() {
    const trimmed = name.trim();
    if (!trimmed) return;
    await onCreate(trimmed);
    setName('');
  }

  return (
    <div className="flex gap-2 mb-6">
      <input
        className="border rounded px-3 py-2 flex-1 text-sm"
        placeholder="New routine name…"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
      />
      <button
        onClick={handleSubmit}
        disabled={isPending || !name.trim()}
        className="bg-indigo-600 text-white px-4 py-2 rounded text-sm disabled:opacity-50 hover:bg-indigo-700"
      >
        Create
      </button>
    </div>
  );
}
