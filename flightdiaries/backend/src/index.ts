import express from 'express';
import cors from 'cors';

import diaryRouter from './routes/diaries.js';

const app = express();

app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT ?? 3002);

app.get('/ping', (_req, res) => {
  res.send('pong');
});

app.use('/api/diaries', diaryRouter);

app.listen(PORT, () => {
  console.log(`flightdiaries backend running on port ${PORT}`);
});
