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

export function ExerciseFilters({
  bodyPart,
  onBodyPartChange,
  bodyParts,
  equipment,
  onEquipmentChange,
  equipmentList,
  target,
  onTargetChange,
  targets,
  difficulty,
  onDifficultyChange,
  onReset,
}: ExerciseFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <select className="border rounded px-3 py-2 text-sm" value={bodyPart} onChange={(e) => onBodyPartChange(e.target.value)}>
        <option value="">All body parts</option>
        {bodyParts.map((b) => <option key={b} value={b}>{b}</option>)}
      </select>
      <select className="border rounded px-3 py-2 text-sm" value={equipment} onChange={(e) => onEquipmentChange(e.target.value)}>
        <option value="">All equipment</option>
        {equipmentList.map((e) => <option key={e} value={e}>{e}</option>)}
      </select>
      <select className="border rounded px-3 py-2 text-sm" value={target} onChange={(e) => onTargetChange(e.target.value)}>
        <option value="">All targets</option>
        {targets.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <select className="border rounded px-3 py-2 text-sm capitalize" value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)}>
        <option value="">All difficulties</option>
        {DIFFICULTIES.map((d) => <option key={d} value={d} className="capitalize">{d}</option>)}
      </select>
      <button className="border rounded px-3 py-2 text-sm hover:bg-gray-100" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
