import { useState, useEffect } from 'react';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useEquipment } from '../hooks/useExercises';
import type { User } from '../types';

type FormState = { level: User['level']; goal: User['goal']; selectedEquip: string[] };

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();
  const { data: allEquipment = [] } = useEquipment();
  const update = useUpdateProfile();

  const [form, setForm] = useState<FormState>({ level: 'beginner', goal: 'hypertrophy', selectedEquip: [] });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({ level: profile.level, goal: profile.goal, selectedEquip: profile.equipmentAccess });
    }
  }, [profile]);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [saved]);

  function toggleEquip(item: string) {
    setForm((prev) => ({
      ...prev,
      selectedEquip: prev.selectedEquip.includes(item)
        ? prev.selectedEquip.filter((e) => e !== item)
        : [...prev.selectedEquip, item],
    }));
  }

  async function handleSave() {
    await update.mutateAsync({ level: form.level, goal: form.goal, equipment_access: form.selectedEquip });
    setSaved(true);
  }

  if (isLoading) return <p className="p-6 text-gray-500">Loading profile…</p>;
  if (isError) return <p className="p-6 text-red-500">Failed to load profile.</p>;

  const selectClass = 'mt-1 w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition';

  return (
    <div className="p-6 max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Your training preferences</p>
      </div>

      <div className="space-y-4 mb-6">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">Fitness level</span>
            <select className={selectClass} value={form.level} onChange={(e) => setForm((p) => ({ ...p, level: e.target.value as User['level'] }))}>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </label>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">Goal</span>
            <select className={selectClass} value={form.goal} onChange={(e) => setForm((p) => ({ ...p, goal: e.target.value as User['goal'] }))}>
              <option value="strength">Strength</option>
              <option value="hypertrophy">Hypertrophy</option>
              <option value="endurance">Endurance</option>
              <option value="weight_loss">Weight loss</option>
            </select>
          </label>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <p className="text-sm font-semibold text-gray-700 mb-3">Equipment access</p>
          <div className="flex flex-wrap gap-2">
            {allEquipment.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleEquip(item)}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors capitalize ${
                  form.selectedEquip.includes(item)
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 bg-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          {form.selectedEquip.length > 0 && (
            <p className="text-xs text-gray-400 mt-3">{form.selectedEquip.length} selected</p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleSave}
        disabled={update.isPending}
        className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${
          saved
            ? 'bg-green-500 text-white'
            : 'bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40'
        }`}
      >
        {update.isPending ? 'Saving…' : saved ? '✓ Saved' : 'Save changes'}
      </button>
    </div>
  );
}
