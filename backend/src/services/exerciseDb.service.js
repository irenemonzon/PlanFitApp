import axios from 'axios';
import { env } from '../config/env.js';
import { badGateway } from '../utils/errors.js';

const client = axios.create({
  baseURL: `https://${env.RAPIDAPI_HOST}`,
  headers: {
    'x-rapidapi-key': env.RAPIDAPI_KEY,
    'x-rapidapi-host': env.RAPIDAPI_HOST,
  },
});

async function call(fn) {
  try {
    return await fn();
  } catch (err) {
    const data = err.response?.data;
    const msg = (typeof data === 'object' ? data?.message : data) ?? err.message;
    console.error('[ExerciseDB]', err.response?.status, msg);
    throw badGateway(`ExerciseDB error: ${msg}`);
  }
}

export async function listExercises({ bodyPart, equipment, target, difficulty, search, limit = 0, offset = 0 }) {
  return call(async () => {
    let url = '/exercises';
    if (bodyPart) url = `/exercises/bodyPart/${encodeURIComponent(bodyPart)}`;
    else if (equipment) url = `/exercises/equipment/${encodeURIComponent(equipment)}`;
    else if (target) url = `/exercises/target/${encodeURIComponent(target)}`;

    const { data } = await client.get(url, { params: { limit, offset } });

    let results = data;
    if (bodyPart) results = results.filter((e) => e.bodyPart === bodyPart);
    if (equipment) results = results.filter((e) => e.equipment === equipment);
    if (target) results = results.filter((e) => e.target === target);
    if (difficulty) results = results.filter((e) => e.difficulty === difficulty);
    if (search) {
      const q = search.toLowerCase();
      results = results.filter((e) => e.name.toLowerCase().includes(q));
    }
    return results;
  });
}

export async function getExerciseById(id) {
  return call(async () => {
    const { data } = await client.get(`/exercises/exercise/${id}`);
    return data;
  });
}

export async function getBodyParts() {
  return call(async () => {
    const { data } = await client.get('/exercises/bodyPartList');
    return data;
  });
}

export async function getEquipmentList() {
  return call(async () => {
    const { data } = await client.get('/exercises/equipmentList');
    return data;
  });
}

export async function getTargetList() {
  return call(async () => {
    const { data } = await client.get('/exercises/targetList');
    return data;
  });
}

export async function getExerciseImage(id, resolution = 180) {
  return call(async () => {
    const response = await client.get('/image', {
      params: { exerciseId: id, resolution },
      responseType: 'arraybuffer',
    });
    return { data: response.data, contentType: response.headers['content-type'] };
  });
}
