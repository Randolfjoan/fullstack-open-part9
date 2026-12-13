import { pathToFileURL } from 'node:url';

/**
 * Exercise 9.1 - Body mass index.
 *
 * BMI = weight (kg) / (height (m) ^ 2). The height is given in centimeters,
 * so it is converted to meters before the formula is applied.
 */
export const numericBmi = (heightCm: number, weightKg: number): number => {
  const heightM = heightCm / 100;

  return weightKg / (heightM * heightM);
};

export const describeBmi = (bmi: number): string => {
  if (bmi < 18.5) {
    return 'Underweight';
  }

  if (bmi < 25) {
    return 'Normal range';
  }

  return 'Overweight';
};

/**
 * Returns a message that suits the BMI result.
 * console.log(calculateBmi(180, 74)) prints "Normal range".
 */
export const calculateBmi = (heightCm: number, weightKg: number): string =>
  describeBmi(numericBmi(heightCm, weightKg));

const isMain = (): boolean => {
  const entry = process.argv[1];

  return typeof entry === 'string' && import.meta.url === pathToFileURL(entry).href;
};

if (isMain()) {
  const height = Number(process.argv[2]);
  const weight = Number(process.argv[3]);

  if (process.argv.length !== 4 || !Number.isFinite(height) || !Number.isFinite(weight)) {
    console.error('Usage: npm run calculateBmi <height in cm> <weight in kg>');
    process.exit(1);
  }

  console.log(calculateBmi(height, weight));
}
