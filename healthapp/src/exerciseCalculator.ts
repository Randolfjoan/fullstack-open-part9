import { pathToFileURL } from 'node:url';

import type { ExerciseResult } from './types.js';

const round = (value: number): number => Math.round(value * 100) / 100;

/**
 * Exercise 9.2 - Exercise calculator.
 *
 * Calculates the average time of daily exercise hours, compares it to the
 * target amount of daily hours and describes how well the target was met.
 */
export const calculateExercises = (
  dailyExerciseHours: number[],
  targetAmountOfExercise: number,
): ExerciseResult => {
  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter((hours) => hours > 0).length;
  const total = dailyExerciseHours.reduce((sum, hours) => sum + hours, 0);
  const average = periodLength === 0 ? 0 : round(total / periodLength);
  const success = average >= targetAmountOfExercise;

  const ratio = periodLength === 0 ? 0 : trainingDays / periodLength;

  let rating = 1;
  let ratingDescription = 'You did not meet the target on most days';

  if (ratio >= 0.9) {
    rating = 3;
    ratingDescription = 'You trained almost every day of the period';
  } else if (ratio >= 0.5) {
    rating = 2;
    ratingDescription = 'You trained on half of the days of the period';
  } else {
    rating = 1;
    ratingDescription = 'You trained on few days of the period';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target: targetAmountOfExercise,
    average,
  };
};

const isMain = (): boolean => {
  const entry = process.argv[1];

  return typeof entry === 'string' && import.meta.url === pathToFileURL(entry).href;
};

if (isMain()) {
  const target = Number(process.argv[2]);
  const dailyHours = process.argv.slice(3).map(Number);

  if (
    process.argv.length < 4 ||
    !Number.isFinite(target) ||
    dailyHours.some((hours) => !Number.isFinite(hours))
  ) {
    console.error('Usage: npm run calculateExercises <target> <day1> <day2> ...');
    process.exit(1);
  }

  console.log(calculateExercises(dailyHours, target));
}
