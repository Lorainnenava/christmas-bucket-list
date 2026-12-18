import { useState } from 'react';
import type { AppData, Season } from '../models';
import { loadData, saveData } from '../services/storage';
import { emptySeason } from '../services/season';
import { seasonOf } from '../utils/date';

function read(): { data: AppData; error: boolean } {
  try { return { data: loadData(), error: false }; }
  catch { return { data: { version: 1, seasons: {} }, error: true }; }
}

export function useSeason() {
  const [state, setState] = useState(read);
  const year = seasonOf();
  const season = state.data.seasons[year] ?? emptySeason();

  /** Relee antes de escribir para no pisar cambios de otra pestaña. */
  function update(change: (s: Season) => Season): boolean {
    try {
      const data = loadData();
      const next: AppData = { ...data, seasons: { ...data.seasons, [year]: change(data.seasons[year] ?? emptySeason()) } };
      saveData(next);
      setState({ data: next, error: false });
      return true;
    } catch {
      setState(s => ({ ...s, error: true }));
      return false;
    }
  }
  return { year, season, seasons: state.data.seasons, error: state.error, update, reload: () => setState(read) };
}
