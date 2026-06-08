import * as exerciseDb from '../services/exerciseDb.service.js';
import { notFound } from '../utils/errors.js';

export async function listExercises(req, res) {
  const { bodyPart, equipment, target, difficulty, search, limit, offset } = req.query;
  const exercises = await exerciseDb.listExercises({ bodyPart, equipment, target, difficulty, search, limit, offset });
  res.json(exercises);
}

export async function getExercise(req, res) {
  const exercise = await exerciseDb.getExerciseById(req.params.id);
  if (!exercise) throw notFound('Exercise not found');
  res.json(exercise);
}

export async function getExerciseImage(req, res) {
  const resolution = req.query.resolution ? Number(req.query.resolution) : undefined;
  const { data, contentType } = await exerciseDb.getExerciseImage(req.params.id, resolution);
  res.set('Content-Type', contentType);
  res.send(data);
}

export async function getBodyParts(req, res) {
  const data = await exerciseDb.getBodyParts();
  res.json(data);
}

export async function getEquipment(req, res) {
  const data = await exerciseDb.getEquipmentList();
  res.json(data);
}

export async function getTargets(req, res) {
  const data = await exerciseDb.getTargetList();
  res.json(data);
}

