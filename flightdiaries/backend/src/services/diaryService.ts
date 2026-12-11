import diaryEntries from '../data/entries.js';
import type { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from '../types.js';

const diaries: DiaryEntry[] = diaryEntries.map((entry) => ({ ...entry }));

const getEntries = (): DiaryEntry[] => diaries;

const getNonSensitiveEntries = (): NonSensitiveDiaryEntry[] =>
  diaries.map(({ id, date, weather, visibility }) => ({
    id,
    date,
    weather,
    visibility,
  }));

const findById = (id: number): DiaryEntry | undefined =>
  diaries.find((entry) => entry.id === id);

const addDiary = (entry: NewDiaryEntry): DiaryEntry => {
  const newDiaryEntry: DiaryEntry = {
    id: diaries.reduce((max, diary) => Math.max(max, diary.id), 0) + 1,
    ...entry,
  };

  diaries.push(newDiaryEntry);

  return newDiaryEntry;
};

export default {
  getEntries,
  getNonSensitiveEntries,
  addDiary,
  findById,
};
