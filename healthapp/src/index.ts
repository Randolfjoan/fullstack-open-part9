import express, { type Request, type Response } from 'express';

import { calculateBmi, numericBmi } from './bmiCalculator.js';
import { calculateExercises } from './exerciseCalculator.js';
import type { BmiResult, ExerciseResult } from './types.js';

const app = express();

app.use(express.json());

const PORT = Number(process.env.PORT ?? 3000);

const parseNumber = (value: unknown): number | null => {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value;
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);

    return Number.isFinite(parsed) ? parsed : null;
  }

  return null;
};

app.get('/hello', (_req: Request, res: Response) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req: Request, res: Response<BmiResult | { error: string }>) => {
  const height = parseNumber(req.query.height);
  const weight = parseNumber(req.query.weight);

  if (height === null || weight === null) {
    res.status(400).send({ error: 'malformatted parameters' });

    return;
  }

  res.send({
    weight,
    height,
    bmi: numericBmi(height, weight).toFixed(2),
  });
});

app.post(
  '/exercises',
  (req: Request, res: Response<ExerciseResult | { error: string }>) => {
    const body: unknown = req.body;

    if (
      typeof body !== 'object' ||
      body === null ||
      !('daily_exercises' in body) ||
      !('target' in body)
    ) {
      res.status(400).send({ error: 'parameters missing' });

      return;
    }

    const { daily_exercises: dailyExercises, target } = body as {
      daily_exercises: unknown;
      target: unknown;
    };

    if (!Array.isArray(dailyExercises)) {
      res.status(400).send({ error: 'malformatted parameters' });

      return;
    }

    const parsedTarget = parseNumber(target);

    if (parsedTarget === null) {
      res.status(400).send({ error: 'malformatted parameters' });

      return;
    }

    const parsedDays: number[] = [];

    for (const value of dailyExercises) {
      const parsed = parseNumber(value);

      if (parsed === null) {
        res.status(400).send({ error: 'malformatted parameters' });

        return;
      }

      parsedDays.push(parsed);
    }

    res.send(calculateExercises(parsedDays, parsedTarget));
  },
);

app.listen(PORT, () => {
  console.log(`healthapp server running on port ${PORT}`);
  console.log(calculateBmi(180, 74));
});
