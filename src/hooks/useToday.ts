import { useEffect, useState } from 'react';
import { dateKey } from '../utils/date';

/** Fecha local actual; se actualiza si cambia el día con la app abierta. */
export function useToday() {
  const [today, setToday] = useState(() => dateKey());
  useEffect(() => {
    const check = () => setToday(dateKey());
    const timer = setInterval(check, 30_000);
    document.addEventListener('visibilitychange', check);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', check); };
  }, []);
  return today;
}
