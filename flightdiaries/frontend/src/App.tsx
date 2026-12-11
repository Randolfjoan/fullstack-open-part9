import { useEffect, useState } from 'react';
import axios from 'axios';

import diaryService from './services/diaries';
import {
  Visibility,
  Weather,
  type DiaryEntry,
  type NewDiaryEntry,
} from './types';

const weatherOptions: Weather[] = Object.values(Weather);
const visibilityOptions: Visibility[] = Object.values(Visibility);

const App = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<Weather>(Weather.Sunny);
  const [visibility, setVisibility] = useState<Visibility>(Visibility.Great);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchEntries = async (): Promise<void> => {
      const fetched = await diaryService.getAll();
      setEntries(fetched);
    };

    void fetchEntries();
  }, []);

  const addEntry = async (): Promise<void> => {
    const newEntry: NewDiaryEntry = {
      date,
      weather,
      visibility,
      comment: comment === '' ? undefined : comment,
    };

    try {
      const created = await diaryService.create(newEntry);
      setEntries(entries.concat(created));
      setDate('');
      setComment('');
      setError(undefined);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        const data = e.response?.data;
        const message =
          typeof data === 'string'
            ? data
            : Array.isArray(data)
              ? data.map((issue) => String(issue)).join(', ')
              : 'The backend rejected the entry';
        setError(message);
      } else {
        setError('Unknown error');
      }
    }
  };

  return (
    <div className="App">
      <h1>Flight diaries</h1>

      <h2>Entries</h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.date} - {entry.weather} - {entry.visibility}
            {entry.comment ? ` - ${entry.comment}` : ''}
          </li>
        ))}
      </ul>

      <h2>Add a new entry</h2>
      {error ? <p role="alert">{error}</p> : null}

      <div>
        <label htmlFor="entry-date">Date</label>
        <input
          id="entry-date"
          type="date"
          value={date}
          onChange={({ target }) => setDate(target.value)}
        />
      </div>

      <fieldset>
        <legend>Weather</legend>
        {weatherOptions.map((option) => (
          <label key={option} htmlFor={`weather-${option}`}>
            <input
              id={`weather-${option}`}
              type="radio"
              name="weather"
              value={option}
              checked={weather === option}
              onChange={() => setWeather(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Visibility</legend>
        {visibilityOptions.map((option) => (
          <label key={option} htmlFor={`visibility-${option}`}>
            <input
              id={`visibility-${option}`}
              type="radio"
              name="visibility"
              value={option}
              checked={visibility === option}
              onChange={() => setVisibility(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="entry-comment">Comment</label>
        <input
          id="entry-comment"
          type="text"
          value={comment}
          onChange={({ target }) => setComment(target.value)}
        />
      </div>

      <button type="button" onClick={() => void addEntry()}>
        Add diary entry
      </button>
    </div>
  );
};

export default App;
