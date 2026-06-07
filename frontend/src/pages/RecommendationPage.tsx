import { useState } from 'react';
import { useRecommendation } from '../hooks/useRecommendations';
import { useCreateRoutine } from '../hooks/useRoutines';
import { useProfile } from '../hooks/useProfile';
import { useNavigate } from 'react-router-dom';
import type { Recommendation } from '../types';

export default function RecommendationPage() {
  const navigate = useNavigate();
  const { data: profile } = useProfile();
  const generate = useRecommendation();
  const createRoutine = useCreateRoutine();
  const [result, setResult] = useState<Recommendation | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleGenerate() {
    setSaved(false);
    const rec = await generate.mutateAsync({});
    setResult(rec);
  }

  async function handleSave() {
    if (!result) return;
    await createRoutine.mutateAsync({
      name: result.name,
      exercises: result.exercises.map((e) => ({
        exercise_id: e.exercise_id,
        sets: e.sets,
        reps: e.reps,
        rest_seconds: e.rest_seconds,
        position: e.position,
      })),
    });
    setSaved(true);
    setTimeout(() => navigate('/routines'), 1000);
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Recommendation</h1>
      {profile && (
        <p className="text-sm text-gray-500 mb-6">
          Based on your profile: <span className="capitalize font-medium">{profile.level}</span> · <span className="capitalize font-medium">{profile.goal.replace('_', ' ')}</span> · {profile.equipmentAccess.join(', ')}
        </p>
      )}

      <button
        onClick={handleGenerate}
        disabled={generate.isPending}
        className="bg-indigo-600 text-white px-6 py-2 rounded font-medium hover:bg-indigo-700 disabled:opacity-50 mb-6"
      >
        {generate.isPending ? 'Generating…' : result ? 'Re-generate' : 'Generate routine'}
      </button>

      {generate.isError && (
        <p className="text-red-500 text-sm mb-4">
          Failed to generate. Make sure your profile has equipment set, or the equipment pool may be empty.
        </p>
      )}

      {result && (
        <div className="border rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-1">{result.name}</h2>
          <p className="text-sm text-gray-500 mb-4">{result.exercises.length} exercises · {result.days_per_week} days/week</p>

          <ul className="space-y-3 mb-6">
            {result.exercises.map((ex, i) => (
              <li key={i} className="flex items-center justify-between text-sm border-b pb-2">
                <div>
                  <p className="font-medium capitalize">{ex.exercise_name}</p>
                  <p className="text-xs text-gray-400 capitalize">{ex.body_part} · {ex.equipment}</p>
                </div>
                <div className="text-right text-xs text-gray-600">
                  <p>{ex.sets} sets · {ex.reps} reps</p>
                  <p>{ex.rest_seconds}s rest</p>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={handleSave}
            disabled={createRoutine.isPending || saved}
            className="w-full bg-green-600 text-white py-2 rounded font-medium hover:bg-green-700 disabled:opacity-50"
          >
            {saved ? 'Saved! Redirecting…' : createRoutine.isPending ? 'Saving…' : 'Save as routine'}
          </button>
        </div>
      )}
    </div>
  );
}
