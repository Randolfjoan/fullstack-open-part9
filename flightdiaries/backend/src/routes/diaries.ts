import express, { type Request, type Response } from 'express';

import diaryService from '../services/diaryService.js';
import { errorMiddleware, newDiaryParser } from '../middleware.js';
import type { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from '../types.js';

const router = express.Router();

router.get('/', (_req: Request, res: Response<NonSensitiveDiaryEntry[]>) => {
  res.send(diaryService.getNonSensitiveEntries());
});

router.get('/:id', (req: Request, res: Response) => {
  const diary = diaryService.findById(Number(req.params.id));

  if (diary) {
    res.send(diary);
  } else {
    res.sendStatus(404);
  }
});

router.post(
  '/',
  newDiaryParser,
  (req: Request<unknown, unknown, NewDiaryEntry>, res: Response<DiaryEntry>) => {
    const addedEntry = diaryService.addDiary(req.body);
    res.status(201).json(addedEntry);
  },
);

router.use(errorMiddleware);

export default router;
