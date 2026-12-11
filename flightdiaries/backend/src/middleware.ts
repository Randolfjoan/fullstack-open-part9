import { type NextFunction, type Request, type Response } from 'express';
import { z } from 'zod';

import { NewEntrySchema } from './types.js';

export const newDiaryParser = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    NewEntrySchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

export const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });

    return;
  }

  next(error);
};
