import { Link } from 'react-router-dom';
import { Paper, Sticker, StorageError } from '../../components/ui';
import { ROUTES } from '../../constants';
import { DailyActivityView } from '../daily-activity/DailyActivityView';
import { quoteFor, greeting } from '../../constants/quotes';
import { PixelVillage } from '../../components/ui/PixelArt';
import { useFitHeight } from '../../hooks/useFitHeight';
import { useSeason } from '../../hooks/useSeason';
import { useToday } from '../../hooks/useToday';
import { cardsOf, progressOf } from '../../services/season';
import { formatDate } from '../../utils/date';

export function HomeView() {
  const store = useSeason();
  const today = useToday();
  const fitRef = useFitHeight<HTMLDivElement>();
  const { year, season, error } = store;
  const { done, total, percent } = progressOf(season);
  return (
    <div className="home-view grid gap-4 sm:gap-5 sm:grid-cols-2 sm:items-start -mb-7 sm:-mb-10">
      {error && <div className="sm:col-span-2"><StorageError /></div>}
      <Paper className="text-center !px-4 !pt-5 !pb-3 sm:!p-6">
        <div className="[zoom:0.65] sm:[zoom:1]"><Sticker icon="🎄" /> <Sticker icon="🍪" /> <Sticker icon="⛄" /></div>
        <p className="font-pixel text-sm text-pine">★ My Christmas {year} ★</p>
        <h1 className="title !text-3xl sm:!text-5xl !my-1 sm:!my-3">Christmas Bucket List</h1>
        <p className="text-sm sm:text-base">{greeting()}. Hoy es {formatDate(today)}.</p>
        <p className="font-hand text-lg leading-tight text-cherry mt-1">{quoteFor(today)}</p>
        <p className="font-pixel text-xs opacity-75 mt-1">{total ? `Llevas ${done} de ${total} actividades (${percent} %).` : 'Tu lista está esperando la primera actividad.'}</p>
        <Link className="btn btn-alt mt-3 text-sm max-sm:!hidden" to={ROUTES.list}>Ver mi lista</Link>
        <div className="mt-3"><PixelVillage lit={cardsOf(season, today).length} /></div>
      </Paper>
      <div ref={fitRef}>
        <DailyActivityView key={today} store={store} today={today} />
      </div>
    </div>
  );
}
