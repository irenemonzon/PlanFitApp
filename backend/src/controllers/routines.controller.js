import prisma from '../db/client.js';
import { notFound } from '../utils/errors.js';

const exerciseInclude = {
  exercises: { orderBy: { position: 'asc' } },
};

async function findRoutineForUser(id, userId) {
  const routine = await prisma.routine.findFirst({
    where: { id: Number(id), userId },
    include: exerciseInclude,
  });
  if (!routine) throw notFound('Routine not found');
  return routine;
}

export async function listRoutines(req, res) {
  const routines = await prisma.routine.findMany({
    where: { userId: req.userId },
    include: exerciseInclude,
    orderBy: { createdAt: 'desc' },
  });
  res.json(routines);
}

export async function createRoutine(req, res) {
  const { name, exercises = [] } = req.body;
  const routine = await prisma.routine.create({
    data: {
      name,
      userId: req.userId,
      exercises: {
        create: exercises.map((e) => ({
          exerciseId: e.exercise_id,
          sets: e.sets,
          reps: e.reps,
          restSeconds: e.rest_seconds,
          position: e.position,
        })),
      },
    },
    include: exerciseInclude,
  });
  res.status(201).json(routine);
}

export async function getRoutine(req, res) {
  const routine = await findRoutineForUser(req.params.id, req.userId);
  res.json(routine);
}

export async function patchRoutine(req, res) {
  await findRoutineForUser(req.params.id, req.userId);
  const routine = await prisma.routine.update({
    where: { id: Number(req.params.id) },
    data: req.body,
    include: exerciseInclude,
  });
  res.json(routine);
}

export async function deleteRoutine(req, res) {
  await findRoutineForUser(req.params.id, req.userId);
  await prisma.routine.delete({ where: { id: Number(req.params.id) } });
  res.status(204).send();
}

export async function addExercise(req, res) {
  await findRoutineForUser(req.params.id, req.userId);
  const { exercise_id, sets, reps, rest_seconds, position } = req.body;
  const exercise = await prisma.routineExercise.create({
    data: {
      routineId: Number(req.params.id),
      exerciseId: exercise_id,
      sets,
      reps,
      restSeconds: rest_seconds,
      position,
    },
  });
  res.status(201).json(exercise);
}

export async function patchExercise(req, res) {
  await findRoutineForUser(req.params.id, req.userId);
  const { sets, reps, rest_seconds, position } = req.body;
  const exercise = await prisma.routineExercise.update({
    where: { id: Number(req.params.exerciseRowId) },
    data: {
      ...(sets !== undefined && { sets }),
      ...(reps !== undefined && { reps }),
      ...(rest_seconds !== undefined && { restSeconds: rest_seconds }),
      ...(position !== undefined && { position }),
    },
  });
  res.json(exercise);
}

export async function deleteExercise(req, res) {
  await findRoutineForUser(req.params.id, req.userId);
  await prisma.routineExercise.delete({ where: { id: Number(req.params.exerciseRowId) } });
  res.status(204).send();
}
