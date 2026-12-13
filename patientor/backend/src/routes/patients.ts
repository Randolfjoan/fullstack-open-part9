import { Router, type Request, type Response } from 'express';

import patientService from '../services/patientService.js';
import { NewPatientSchema, type NewEntry } from '../types.js';

const router = Router();

const isFilled = (value: unknown): boolean =>
  typeof value === 'string' && value.trim() !== '';

const parseEntry = (body: unknown): NewEntry | null => {
  if (typeof body !== 'object' || body === null) {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const { type } = candidate;

  if (
    type !== 'Hospital' &&
    type !== 'OccupationalHealthcare' &&
    type !== 'HealthCheck'
  ) {
    return null;
  }

  if (
    !isFilled(candidate.date) ||
    !isFilled(candidate.description) ||
    !isFilled(candidate.specialist)
  ) {
    return null;
  }

  if (type === 'Hospital') {
    const discharge = candidate.discharge as Record<string, unknown> | undefined;

    if (!discharge || !isFilled(discharge.date) || !isFilled(discharge.criteria)) {
      return null;
    }
  }

  if (type === 'OccupationalHealthcare' && !isFilled(candidate.employerName)) {
    return null;
  }

  return candidate as unknown as NewEntry;
};

router.get('/', (_req: Request, res: Response) => {
  res.json(patientService.getAll());
});

router.post('/', (req: Request, res: Response) => {
  const parsed = NewPatientSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).send({ error: parsed.error.issues });

    return;
  }

  const created = patientService.create(parsed.data);

  res.status(200).json(created);
});

router.get('/:id', (req: Request, res: Response) => {
  const patient = patientService.getOne(req.params.id);

  if (!patient) {
    res.status(404).send({ error: 'patient not found' });

    return;
  }

  res.json(patient);
});

router.post('/:id/entries', (req: Request, res: Response) => {
  const entry = parseEntry(req.body);

  if (!entry) {
    res.status(400).send({ error: 'invalid entry' });

    return;
  }

  const created = patientService.addEntry(req.params.id, entry);

  if (!created) {
    res.status(404).send({ error: 'patient not found' });

    return;
  }

  res.status(201).json(created);
});

export default router;
