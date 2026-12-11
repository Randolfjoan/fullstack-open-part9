import { Router, type Request, type Response } from 'express';

import patientService from '../services/patientService.js';
import { Gender, type NewEntry, type PatientFormValues } from '../types.js';

const router = Router();

const REQUIRED_FIELDS: (keyof PatientFormValues)[] = [
  'name',
  'dateOfBirth',
  'ssn',
  'gender',
  'occupation',
];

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
  const body = (req.body ?? {}) as Partial<PatientFormValues>;

  const missing = REQUIRED_FIELDS.filter((field) => !isFilled(body[field]));

  if (missing.length > 0) {
    res.status(400).send({ error: `missing required fields: ${missing.join(', ')}` });

    return;
  }

  if (!Object.values(Gender).includes(body.gender as Gender)) {
    res.status(400).send({ error: 'invalid gender' });

    return;
  }

  const created = patientService.create(body as PatientFormValues);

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
