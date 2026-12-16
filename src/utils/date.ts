const pad = (n: number) => String(n).padStart(2, '0');
/** Fecha local (no UTC) en formato AAAA-MM-DD. */
export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** Del 1 al 6 de enero todavía pertenece a la Navidad anterior. */
export const seasonOf = (d = new Date()) =>
  String(d.getMonth() === 0 && d.getDate() <= 6 ? d.getFullYear() - 1 : d.getFullYear());
export const formatDate = (key: string) =>
  new Date(`${key}T00:00:00`).toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' });
