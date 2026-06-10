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
        aria-label="New routine name"
        className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        placeholder="New routine name…"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
      />
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isPending || !name.trim()}
        className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {isPending ? 'Creating…' : 'Create'}
      </button>
    </div>
  );
}
