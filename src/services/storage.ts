import { STORAGE_KEY } from '../constants';
import type { AppData } from '../models';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const hasText = (v: unknown) => isRecord(v) && typeof v.name === 'string' && typeof v.description === 'string';
const isSeason = (v: unknown) => isRecord(v) && Array.isArray(v.activities) && v.activities.every(hasText) &&
  isRecord(v.draws) && Object.values(v.draws).every(hasText);

const isAppData = (v: unknown): v is AppData =>
  typeof v === 'object' && v !== null && 'version' in v && v.version === 1 &&
  'seasons' in v && typeof v.seasons === 'object' && v.seasons !== null && Object.values(v.seasons).every(isSeason);

/** Lanza un error si hay datos ilegibles, para no sobrescribirlos. */
export function loadData(): AppData {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return { version: 1, seasons: {} };
  const parsed: unknown = JSON.parse(raw);
  if (!isAppData(parsed)) throw new Error('Formato de datos no reconocido');
  return parsed;
}
export const saveData = (data: AppData) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
