import express from 'express';
import cors from 'cors';

import diagnosesRouter from './routes/diagnoses.js';
import patientsRouter from './routes/patients.js';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT ?? 3001);

app.get('/api/ping', (_req, res) => {
  res.send('pong');
});

app.use('/api/diagnoses', diagnosesRouter);
app.use('/api/patients', patientsRouter);

app.listen(PORT, () => {
  console.log(`patientor backend running on port ${PORT}`);
});
