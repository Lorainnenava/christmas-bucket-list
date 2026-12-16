import type { Activity, ActivityInput, Season } from '../models';

export const emptySeason = (): Season => ({ activities: [], draws: {} });
export const addActivity = (s: Season, input: ActivityInput): Season =>
  ({ ...s, activities: [...s.activities, { ...input, id: crypto.randomUUID(), completedOn: null }] });
export const updateActivity = (s: Season, id: string, patch: Partial<Activity>): Season =>
  ({ ...s, activities: s.activities.map(a => (a.id === id ? { ...a, ...patch } : a)) });
export const removeActivity = (s: Season, id: string): Season =>
  ({ ...s, activities: s.activities.filter(a => a.id !== id) });

/** Una sola sorpresa por día, elegida entre las pendientes. */
export function drawForDay(s: Season, day: string): Season {
  if (s.draws[day]) return s;
  const pending = s.activities.filter(a => !a.completedOn);
  const pick = pending[Math.floor(Math.random() * pending.length)];
  if (!pick) return s;
  const { id, name, description } = pick;
  return { ...s, draws: { ...s.draws, [day]: { activityId: id, name, description } } };
}
export function progressOf({ activities }: Season) {
  const total = activities.length;
  const done = activities.filter(a => a.completedOn).length;
  return { total, done, pending: total - done, percent: total ? Math.round((done / total) * 100) : 0 };
}
