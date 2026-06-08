import { useState } from 'react';
import { useExercises, useBodyParts, useEquipment, useTargets } from '../hooks/useExercises';
import { ExerciseFilters } from '../components/ExerciseFilters';
import { ExerciseCard } from '../components/ExerciseCard';
import { ExerciseModal } from '../components/ExerciseModal';
import type { Exercise } from '../types';

export default function ExercisesPage() {
  const [bodyPart, setBodyPart] = useState('');
  const [equipment, setEquipment] = useState('');
  const [target, setTarget] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filters = {
    bodyPart: bodyPart || undefined,
    equipment: equipment || undefined,
    target: target || undefined,
    difficulty: difficulty || undefined,
  };

  const { data: exercises, isLoading, isError } = useExercises(filters);
  const { data: bodyParts = [] } = useBodyParts();
  const { data: equipmentList = [] } = useEquipment();
  const { data: targets = [] } = useTargets();

  function resetFilters() {
    setBodyPart(''); setEquipment(''); setTarget(''); setDifficulty('');
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Exercises</h1>

      <ExerciseFilters
        bodyPart={bodyPart}
        onBodyPartChange={setBodyPart}
        bodyParts={bodyParts}
        equipment={equipment}
        onEquipmentChange={setEquipment}
        equipmentList={equipmentList}
        target={target}
        onTargetChange={setTarget}
        targets={targets}
        difficulty={difficulty}
        onDifficultyChange={setDifficulty}
        onReset={resetFilters}
      />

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
              <ExerciseCard key={ex.id} exercise={ex} onSelect={setSelected} />
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-4 text-center">{exercises.length} exercises</p>
        </>
      )}
    </div>
  );
}
