const DIFFICULTIES = ['beginner', 'intermediate', 'advanced'];

interface ExerciseFiltersProps {
  bodyPart: string;
  onBodyPartChange: (value: string) => void;
  bodyParts: string[];
  equipment: string;
  onEquipmentChange: (value: string) => void;
  equipmentList: string[];
  target: string;
  onTargetChange: (value: string) => void;
  targets: string[];
  difficulty: string;
  onDifficultyChange: (value: string) => void;
  onReset: () => void;
}

const selectClass = (active: boolean) =>
  `border rounded-lg px-3 py-2 text-sm bg-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
    active ? 'border-indigo-400 text-indigo-700 bg-indigo-50' : 'border-gray-200 text-gray-700 hover:border-gray-300'
  }`;

export function ExerciseFilters({
  bodyPart, onBodyPartChange, bodyParts,
  equipment, onEquipmentChange, equipmentList,
  target, onTargetChange, targets,
  difficulty, onDifficultyChange,
  onReset,
}: ExerciseFiltersProps) {
  const hasFilters = !!(bodyPart || equipment || target || difficulty);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
      <div className="flex flex-wrap gap-2 items-center">
        <select className={selectClass(!!bodyPart)} value={bodyPart} onChange={(e) => onBodyPartChange(e.target.value)}>
          <option value="">Body part</option>
          {bodyParts.map((b) => <option key={b} value={b} className="capitalize">{b}</option>)}
        </select>
        <select className={selectClass(!!equipment)} value={equipment} onChange={(e) => onEquipmentChange(e.target.value)}>
          <option value="">Equipment</option>
          {equipmentList.map((e) => <option key={e} value={e} className="capitalize">{e}</option>)}
        </select>
        <select className={selectClass(!!target)} value={target} onChange={(e) => onTargetChange(e.target.value)}>
          <option value="">Target muscle</option>
          {targets.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
        </select>
        <select className={selectClass(!!difficulty)} value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)}>
          <option value="">Difficulty</option>
          {DIFFICULTIES.map((d) => <option key={d} value={d} className="capitalize">{d}</option>)}
        </select>
        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            ✕ Reset
          </button>
        )}
      </div>
    </div>
  );
}
