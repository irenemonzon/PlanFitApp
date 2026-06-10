import { useState } from 'react';
import { useExercises, useBodyParts, useEquipment, useTargets } from '../hooks/useExercises';
import { ExerciseFilters } from '../components/ExerciseFilters';
import { ExerciseCard } from '../components/ExerciseCard';
import { ExerciseModal } from '../components/ExerciseModal';
import type { Exercise } from '../types';

type FilterState = { bodyPart: string; equipment: string; target: string; difficulty: string };
const EMPTY_FILTERS: FilterState = { bodyPart: '', equipment: '', target: '', difficulty: '' };

export default function ExercisesPage() {
  const [filterState, setFilterState] = useState<FilterState>(EMPTY_FILTERS);
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filters = {
    bodyPart: filterState.bodyPart || undefined,
    equipment: filterState.equipment || undefined,
    target: filterState.target || undefined,
    difficulty: filterState.difficulty || undefined,
  };

  const { data: exercises, isLoading, isError } = useExercises(filters);
  const { data: bodyParts = [] } = useBodyParts();
  const { data: equipmentList = [] } = useEquipment();
  const { data: targets = [] } = useTargets();

  function setFilter(key: keyof FilterState, value: string) {
    setFilterState((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Exercises</h1>
        <p className="text-sm text-gray-500 mt-1">Browse and filter the full exercise catalog</p>
      </div>

      <ExerciseFilters
        bodyPart={filterState.bodyPart} onBodyPartChange={(v) => setFilter('bodyPart', v)} bodyParts={bodyParts}
        equipment={filterState.equipment} onEquipmentChange={(v) => setFilter('equipment', v)} equipmentList={equipmentList}
        target={filterState.target} onTargetChange={(v) => setFilter('target', v)} targets={targets}
        difficulty={filterState.difficulty} onDifficultyChange={(v) => setFilter('difficulty', v)}
        onReset={() => setFilterState(EMPTY_FILTERS)}
      />

      {selected && <ExerciseModal exercise={selected} onClose={() => setSelected(null)} />}

      {isLoading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden animate-pulse">
              <div className="h-40 bg-gray-100" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg font-medium text-red-500">Failed to load exercises</p>
          <p className="text-sm mt-1">Check that the backend is running.</p>
        </div>
      )}

      {exercises && (
        <>
          {exercises.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg font-medium">No exercises found</p>
              <p className="text-sm mt-1">Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {exercises.map((ex) => (
                  <ExerciseCard key={ex.id} exercise={ex} onSelect={setSelected} />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-6 text-center">{exercises.length} exercises</p>
            </>
          )}
        </>
      )}
    </div>
  );
}
