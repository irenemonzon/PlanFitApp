import { useState, useEffect } from 'react';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useEquipment } from '../hooks/useExercises';
import type { User } from '../types';

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();
  const { data: allEquipment = [] } = useEquipment();
  const update = useUpdateProfile();

  const [level, setLevel] = useState<User['level']>('beginner');
  const [goal, setGoal] = useState<User['goal']>('hypertrophy');
  const [selectedEquip, setSelectedEquip] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (profile) {
      setLevel(profile.level);
      setGoal(profile.goal);
      setSelectedEquip(profile.equipmentAccess);
    }
  }, [profile]);

  function toggleEquip(item: string) {
    setSelectedEquip((prev) => prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]);
  }

  async function handleSave() {
    await update.mutateAsync({ level, goal, equipment_access: selectedEquip });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (isLoading) return <p className="p-6 text-gray-500">Loading profile…</p>;
  if (isError) return <p className="p-6 text-red-500">Failed to load profile.</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6">Profile</h1>

      <label className="block mb-4">
        <span className="text-sm font-medium text-gray-700">Fitness level</span>
        <select className="mt-1 block w-full border rounded px-3 py-2" value={level} onChange={(e) => setLevel(e.target.value as User['level'])}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </label>

      <label className="block mb-4">
        <span className="text-sm font-medium text-gray-700">Goal</span>
        <select className="mt-1 block w-full border rounded px-3 py-2" value={goal} onChange={(e) => setGoal(e.target.value as User['goal'])}>
          <option value="strength">Strength</option>
          <option value="hypertrophy">Hypertrophy</option>
          <option value="endurance">Endurance</option>
          <option value="weight_loss">Weight loss</option>
        </select>
      </label>

      <fieldset className="mb-6">
        <legend className="text-sm font-medium text-gray-700 mb-2">Equipment access</legend>
        <div className="flex flex-wrap gap-2">
          {allEquipment.map((item) => (
            <button
              key={item}
              onClick={() => toggleEquip(item)}
              className={`px-3 py-1 rounded-full text-sm border transition capitalize ${selectedEquip.includes(item) ? 'bg-indigo-600 text-white border-indigo-600' : 'border-gray-300 hover:border-indigo-400'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        onClick={handleSave}
        disabled={update.isPending}
        className="w-full bg-indigo-600 text-white rounded px-4 py-2 font-medium hover:bg-indigo-700 disabled:opacity-50"
      >
        {update.isPending ? 'Saving…' : saved ? 'Saved!' : 'Save changes'}
      </button>
    </div>
  );
}
