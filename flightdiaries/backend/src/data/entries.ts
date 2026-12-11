import type { DiaryEntry } from '../types.js';

const entries: DiaryEntry[] = [
  {
    id: 1,
    date: '2026-05-02',
    weather: 'sunny',
    visibility: 'great',
    comment: 'The first diary entry of the course project.',
  },
  {
    id: 2,
    date: '2026-05-09',
    weather: 'rainy',
    visibility: 'ok',
    comment: 'Flying through heavy rain, the instruments were wet.',
  },
  {
    id: 3,
    date: '2026-05-16',
    weather: 'stormy',
    visibility: 'poor',
    comment: 'Rough turbulence the whole way home.',
  },
  {
    id: 4,
    date: '2026-05-23',
    weather: 'windy',
    visibility: 'good',
    comment: 'Strong sidewinds, but a clear sky.',
  },
];

export default entries;
