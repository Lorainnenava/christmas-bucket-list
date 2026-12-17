import type { Activity, ActivityInput, Season } from '../models';

export const emptySeason = (): Season => ({ activities: [], draws: {} });
export const addActivity = (s: Season, input: ActivityInput): Season =>
  ({ ...s, activities: [...s.activities, { ...input, id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`, completedOn: null }] });
export const updateActivity = (s: Season, id: string, patch: Partial<Activity>): Season =>
  ({ ...s, activities: s.activities.map(a => (a.id === id ? { ...a, ...patch } : a)) });
export const visibleActivities = (s: Season) => s.activities.filter(a => !a.deletedOn);

/** Si la actividad ya dejó recuerdos (carta o sello), solo se oculta. */
export function removeActivity(s: Season, id: string, day: string): Season {
  const remembered = Object.values(s.draws).some(d => d.activityId === id) || s.activities.some(a => a.id === id && a.completedOn);
  return remembered ? updateActivity(s, id, { deletedOn: day })
    : { ...s, activities: s.activities.filter(a => a.id !== id) };
}
export const isDecember = (day: string) => day.slice(5, 7) === '12';

/** Una carta por día de diciembre; primero las actividades que nunca han salido. */
export function drawForDay(s: Season, day: string): Season {
  if (s.draws[day] || !isDecember(day)) return s;
  const pending = visibleActivities(s).filter(a => !a.completedOn);
  const drawn = new Set(Object.values(s.draws).map(d => d.activityId));
  const fresh = pending.filter(a => !drawn.has(a.id));
  const pool = fresh.length ? fresh : pending;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return s;
  const { id, name, description } = pick;
  return { ...s, draws: { ...s.draws, [day]: { activityId: id, name, description } } };
}

/** Cartas descubiertas hasta hoy: única fuente para calendario y colección. */
export const cardsOf = (s: Season, today: string) => Object.entries(s.draws)
  .filter(([date]) => date <= today)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([date, d]) => ({ date, name: d.name, description: d.description, done: Boolean(s.activities.find(a => a.id === d.activityId)?.completedOn) }));
export type Card = ReturnType<typeof cardsOf>[number];

function count(list: Activity[]) {
  const total = list.length;
  const done = list.filter(a => a.completedOn).length;
  return { total, done, pending: total - done, percent: total ? Math.round((done / total) * 100) : 0 };
}
export const progressOf = (s: Season) => count(visibleActivities(s));
/** El resumen también cuenta los recuerdos de actividades ocultas. */
export const recapOf = (s: Season) => count(s.activities);
