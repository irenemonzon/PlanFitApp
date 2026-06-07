import { useState } from 'react';
import { useExercises, useBodyParts, useEquipment, useTargets } from '../hooks/useExercises';
import type { Exercise } from '../types';

function Badge({ label }: { label: string }) {
  return (
    <span className="capitalize text-xs bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full px-2 py-0.5">
      {label}
    </span>
  );
}

function ExerciseModal({ exercise, onClose }: { exercise: Exercise; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-bold capitalize leading-tight pr-4">{exercise.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl leading-none flex-shrink-0"
            >
              ✕
            </button>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            <Badge label={exercise.bodyPart} />
            <Badge label={exercise.target} />
            <Badge label={exercise.equipment} />
          </div>

          {/* Secondary muscles */}
          {exercise.secondaryMuscles && exercise.secondaryMuscles.length > 0 && (
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Secondary muscles
              </p>
              <div className="flex flex-wrap gap-2">
                {exercise.secondaryMuscles.map((m) => (
                  <span
                    key={m}
                    className="capitalize text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-0.5"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Instructions */}
          {exercise.instructions && exercise.instructions.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Instructions
              </p>
              <ol className="space-y-2">
                {exercise.instructions.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-700">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center font-bold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {(!exercise.instructions || exercise.instructions.length === 0) &&
            (!exercise.secondaryMuscles || exercise.secondaryMuscles.length === 0) && (
              <p className="text-sm text-gray-400">No additional details available for this exercise.</p>
            )}
        </div>
      </div>
    </div>
  );
}

export default function ExercisesPage() {
  const [bodyPart, setBodyPart] = useState('');
  const [equipment, setEquipment] = useState('');
  const [target, setTarget] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filters = {
    bodyPart: bodyPart || undefined,
    equipment: equipment || undefined,
    target: target || undefined,
    search: search || undefined,
  };

  const { data: exercises, isLoading, isError } = useExercises(filters);
  const { data: bodyParts = [] } = useBodyParts();
  const { data: equipmentList = [] } = useEquipment();
  const { data: targets = [] } = useTargets();

  function resetFilters() {
    setBodyPart(''); setEquipment(''); setTarget(''); setSearch('');
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Exercises</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          className="border rounded px-3 py-2 text-sm flex-1 min-w-40"
          placeholder="Search by name…"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setOffset(0); }}
        />
        <select className="border rounded px-3 py-2 text-sm" value={bodyPart} onChange={(e) => { setBodyPart(e.target.value); }}>
          <option value="">All body parts</option>
          {bodyParts.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <select className="border rounded px-3 py-2 text-sm" value={equipment} onChange={(e) => { setEquipment(e.target.value); }}>
          <option value="">All equipment</option>
          {equipmentList.map((e) => <option key={e} value={e}>{e}</option>)}
        </select>
        <select className="border rounded px-3 py-2 text-sm" value={target} onChange={(e) => { setTarget(e.target.value); }}>
          <option value="">All targets</option>
          {targets.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <button className="border rounded px-3 py-2 text-sm hover:bg-gray-100" onClick={resetFilters}>
          Reset
        </button>
      </div>

      {/* Detail modal */}
      {selected && <ExerciseModal exercise={selected} onClose={() => setSelected(null)} />}

      {/* States */}
      {isLoading && <p className="text-gray-500">Loading exercises…</p>}
      {isError && <p className="text-red-500">Failed to load exercises. Check that the backend is running.</p>}

      {/* Grid */}
      {exercises && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {exercises.length === 0 && (
              <p className="col-span-full text-gray-500">No exercises found.</p>
            )}
            {exercises.map((ex) => (
              <div
                key={ex.id}
                onClick={() => setSelected(ex)}
                className="border rounded-xl p-4 hover:shadow-md hover:border-indigo-300 transition cursor-pointer"
              >
                <p className="font-semibold capitalize text-sm mb-2 leading-snug">{ex.name}</p>
                <div className="flex flex-wrap gap-1">
                  <Badge label={ex.bodyPart} />
                  <Badge label={ex.equipment} />
                </div>
                <p className="text-xs text-gray-400 capitalize mt-2">Target: {ex.target}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-4 text-center">{exercises.length} exercises</p>
        </>
      )}
    </div>
  );
}
