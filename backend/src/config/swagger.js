import swaggerJsdoc from 'swagger-jsdoc';
import { env } from './env.js';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'PlanFit API',
      version: '1.0.0',
      description:
        "This is the backend for the gym routine app. It fetches exercises from ExerciseDB, " +
        "stores your profile and routines in the database, and can build a workout plan for you. " +
        "There is one demo user (id 1) — no login is needed yet.",
    },
    servers: [{ url: `http://localhost:${env.PORT}/api`, description: 'Local server' }],
    security: [{ BearerAuth: [] }],
    components: {
      schemas: {
        Error: {
          type: 'object',
          description: 'The shape every error response uses.',
          properties: {
            error: { type: 'string', example: 'not_found' },
            message: { type: 'string', example: 'Routine not found' },
          },
        },
        User: {
          type: 'object',
          description: 'A user profile: training level, goal, and the equipment they have access to.',
          properties: {
            id: { type: 'integer', example: 1 },
            email: { type: 'string', example: 'demo@planfit.dev' },
            level: { type: 'string', enum: ['beginner', 'intermediate', 'advanced'], example: 'beginner' },
            goal: { type: 'string', enum: ['strength', 'hypertrophy', 'endurance', 'weight_loss'], example: 'hypertrophy' },
            equipmentAccess: { type: 'array', items: { type: 'string' }, example: ['body weight', 'dumbbell'] },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Exercise: {
          type: 'object',
          description: 'An exercise as returned by ExerciseDB (proxied through this backend).',
          properties: {
            id: { type: 'string', example: '0001', description: "ExerciseDB's id for the exercise (text, not a local number)." },
            name: { type: 'string', example: '3/4 sit-up' },
            bodyPart: { type: 'string', example: 'waist' },
            equipment: { type: 'string', example: 'body weight' },
            target: { type: 'string', example: 'abs' },
            difficulty: { type: 'string', example: 'beginner' },
            category: { type: 'string', example: 'strength' },
            description: { type: 'string', example: 'The 3/4 sit-up is an abdominal exercise...' },
            secondaryMuscles: { type: 'array', items: { type: 'string' }, example: ['hip flexors', 'lower back'] },
            instructions: { type: 'array', items: { type: 'string' } },
          },
        },
        RoutineExercise: {
          type: 'object',
          description: 'One exercise inside a routine, with how many sets/reps and how long to rest.',
          properties: {
            id: { type: 'integer', example: 12, description: 'Row id — used to update or remove this exercise from the routine.' },
            routineId: { type: 'integer', example: 3 },
            exerciseId: { type: 'string', example: '0001', description: "ExerciseDB's id for the exercise (text, not a local number)." },
            sets: { type: 'integer', example: 3 },
            reps: { type: 'integer', example: 10 },
            restSeconds: { type: 'integer', example: 60 },
            position: { type: 'integer', example: 0, description: 'Order of the exercise inside the routine, starting at 0.' },
          },
        },
        RoutineExerciseInput: {
          type: 'object',
          description: 'What you send to add an exercise to a routine.',
          required: ['exercise_id', 'sets', 'reps', 'rest_seconds', 'position'],
          properties: {
            exercise_id: { type: 'string', example: '0001' },
            sets: { type: 'integer', example: 3 },
            reps: { type: 'integer', example: 10 },
            rest_seconds: { type: 'integer', example: 60 },
            position: { type: 'integer', example: 0 },
          },
        },
        Routine: {
          type: 'object',
          description: 'A saved workout routine that belongs to a user, with its list of exercises.',
          properties: {
            id: { type: 'integer', example: 3 },
            userId: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Push day' },
            createdAt: { type: 'string', format: 'date-time' },
            exercises: { type: 'array', items: { $ref: '#/components/schemas/RoutineExercise' } },
          },
        },
        RecommendationExercise: {
          type: 'object',
          description: 'A suggested exercise inside a generated routine (not saved yet).',
          properties: {
            exercise_id: { type: 'string', example: '0001' },
            name: { type: 'string', example: 'push-up' },
            sets: { type: 'integer', example: 3 },
            reps: { type: 'integer', example: 10 },
            rest_seconds: { type: 'integer', example: 60 },
            position: { type: 'integer', example: 0 },
          },
        },
        Recommendation: {
          type: 'object',
          description: 'A freshly generated workout suggestion. It is NOT saved — call POST /routines yourself if you like it.',
          properties: {
            name: { type: 'string', example: 'Beginner hypertrophy routine' },
            level: { type: 'string', example: 'beginner' },
            goal: { type: 'string', example: 'hypertrophy' },
            exercises: { type: 'array', items: { $ref: '#/components/schemas/RecommendationExercise' } },
          },
        },
      },
      parameters: {
        RoutineId: {
          in: 'path',
          name: 'id',
          required: true,
          schema: { type: 'integer', example: 3 },
          description: 'The id of the routine.',
        },
        ExerciseRowId: {
          in: 'path',
          name: 'exerciseRowId',
          required: true,
          schema: { type: 'integer', example: 12 },
          description: "The row id of the exercise inside the routine (not ExerciseDB's exercise id).",
        },
      },
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'UUID',
          description: 'Get a token via POST /auth/token, then paste it here (without the "Bearer " prefix).',
        },
      },
      responses: {
        Unauthorized: {
          description: 'Missing or invalid API key.',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: 'unauthorized', message: 'Invalid API key' } } },
        },
        NotFound: {
          description: "The thing you asked for does not exist, or does not belong to you.",
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: 'not_found', message: 'Routine not found' } } },
        },
        BadRequest: {
          description: 'Your request body or query is missing something or has the wrong shape.',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: 'bad_request', message: 'Validation failed' } } },
        },
        Unprocessable: {
          description: "We understood your request, but can't act on it (for example: no exercises match your equipment).",
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: 'unprocessable', message: 'No exercises match your equipment' } } },
        },
        BadGateway: {
          description: 'The ExerciseDB service (which we depend on) failed to respond properly.',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: 'bad_gateway', message: 'ExerciseDB request failed' } } },
        },
      },
    },
  },
  apis: ['./src/routes/*.routes.js'],
};

export const swaggerSpec = swaggerJsdoc(options);
