import { Router, type Request, type Response } from 'express';

import diagnoses from '../data/diagnoses.js';
import type { Diagnosis } from '../types.js';

const router = Router();

router.get('/', (_req: Request, res: Response<Diagnosis[]>) => {
  res.json(diagnoses);
});

export default router;
