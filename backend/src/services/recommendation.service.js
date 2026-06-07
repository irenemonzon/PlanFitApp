import { listExercises } from './exerciseDb.service.js';
import { unprocessable } from '../utils/errors.js';

const LEVEL_CONFIG = {
  beginner:     { minExercises: 4, maxExercises: 6, minSets: 2, maxSets: 3 },
  intermediate: { minExercises: 6, maxExercises: 8, minSets: 3, maxSets: 4 },
  advanced:     { minExercises: 8, maxExercises: 10, minSets: 4, maxSets: 5 },
};

const GOAL_CONFIG = {
  strength:    { minReps: 3,  maxReps: 5,  minRest: 120, maxRest: 180, preferCompound: false },
  hypertrophy: { minReps: 8,  maxReps: 12, minRest: 60,  maxRest: 90,  preferCompound: false },
  endurance:   { minReps: 15, maxReps: 20, minRest: 30,  maxRest: 45,  preferCompound: false },
  weight_loss: { minReps: 12, maxReps: 15, minRest: 30,  maxRest: 45,  preferCompound: true  },
};

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export async function generateRecommendation({ level, goal, equipment, days_per_week = 3 }) {
  const levelCfg = LEVEL_CONFIG[level];
  const goalCfg = GOAL_CONFIG[goal];

  let candidates = [];

  for (const equip of equipment) {
    const results = await listExercises({ equipment: equip, limit: 100 });
    candidates.push(...results);
  }

  // deduplicate by id
  const seen = new Set();
  candidates = candidates.filter((e) => {
    if (seen.has(e.id)) return false;
    seen.add(e.id);
    return true;
  });

  if (goalCfg.preferCompound) {
    const compound = candidates.filter((e) =>
      ['barbell', 'body weight', 'cable'].some((t) => e.equipment?.includes(t))
    );
    if (compound.length > 0) candidates = compound;
  }

  if (candidates.length === 0) {
    throw unprocessable(
      'No exercises found for the given equipment. Try adding more equipment options.',
      'no_exercises_for_equipment'
    );
  }

  const count = rand(levelCfg.minExercises, levelCfg.maxExercises);
  const selected = shuffle(candidates).slice(0, count);

  const exercises = selected.map((exercise, i) => ({
    exercise_id: exercise.id,
    exercise_name: exercise.name,
    body_part: exercise.bodyPart,
    target: exercise.target,
    equipment: exercise.equipment,
    sets: rand(levelCfg.minSets, levelCfg.maxSets),
    reps: rand(goalCfg.minReps, goalCfg.maxReps),
    rest_seconds: rand(goalCfg.minRest, goalCfg.maxRest),
    position: i,
  }));

  return {
    name: `${level.charAt(0).toUpperCase() + level.slice(1)} ${goal.replace('_', ' ')} routine`,
    level,
    goal,
    days_per_week,
    exercises,
  };
}
