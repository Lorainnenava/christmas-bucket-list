import { Link } from 'react-router-dom';
import { Paper, Sticker, StorageError } from '../../components/ui';
import { ROUTES } from '../../constants';
import { DailyActivityView } from '../daily-activity/DailyActivityView';
import { useFitHeight } from '../../hooks/useFitHeight';
import { useSeason } from '../../hooks/useSeason';
import { useToday } from '../../hooks/useToday';
import { progressOf } from '../../services/season';
import { formatDate } from '../../utils/date';

export function HomeView() {
  const store = useSeason();
  const today = useToday();
  const fitRef = useFitHeight<HTMLDivElement>();
  const { year, season, error } = store;
  const { done, total, percent } = progressOf(season);
  return (
    <div className="home-view grid gap-3 sm:grid-cols-2 sm:items-start -mb-10">
      {error && <div className="sm:col-span-2"><StorageError /></div>}
      <Paper className="text-center !p-4 sm:!p-6">
        <div className="[zoom:0.65] sm:[zoom:1]"><Sticker icon="🎄" /> <Sticker icon="🍪" /> <Sticker icon="⛄" /></div>
        <h1 className="font-script text-3xl sm:text-5xl text-cherry my-1 sm:my-3">Christmas Bucket List</h1>
        <p className="text-sm sm:text-base">Hoy es {formatDate(today)}. Que la Navidad {year} se sienta despacio.</p>
        <p className="text-xs opacity-70 mt-1">{total ? `Llevas ${done} de ${total} actividades (${percent} %).` : 'Tu lista está esperando la primera actividad.'}</p>
        <Link className="btn btn-alt mt-3 text-sm" to={ROUTES.list}>Ver mi lista</Link>
      </Paper>
      <div ref={fitRef}>
        <DailyActivityView key={today} store={store} today={today} />
      </div>
    </div>
  );
}
