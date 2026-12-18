import { Link, Navigate, useParams } from 'react-router-dom';
import { BackupPanel } from '../../components/common/BackupPanel';
import { CardAlbum } from '../../components/common/CardAlbum';
import { SeasonCalendar } from '../../components/common/SeasonCalendar';
import { Paper, Progress, Sticker, StorageError, Title } from '../../components/ui';
import { ROUTES } from '../../constants';
import { useSeason } from '../../hooks/useSeason';
import { useToday } from '../../hooks/useToday';
import { cardsOf, emptySeason, recapOf } from '../../services/season';
import { formatDate } from '../../utils/date';

export function StoriesView() {
  const { year, seasons, error, reload } = useSeason();
  const today = useToday();
  if (error) return <><StorageError /><BackupPanel onRestored={reload} /></>;
  const years = [...new Set([year, ...Object.keys(seasons)])].sort().reverse();
  return (
    <>
    <Paper>
      <Title>Mis Navidades</Title>
      <ul className="shelf grid grid-cols-2 gap-3 items-end">
        {years.map(y => {
          const s = seasons[y] ?? emptySeason();
          return (
            <li key={y}>
              <Link to={`${ROUTES.stories}/${y}`} className="book block text-cream text-center px-2 py-6">
                <Sticker icon="📔" />
                <h2 className="font-script text-xl sm:text-3xl">Christmas {y}</h2>
                <p className="text-sm">{cardsOf(s, today).length} cartas · {recapOf(s).done} actividades hechas</p>
                <p className="text-xs">{y === year ? 'Diario en curso' : 'Recuerdo guardado'}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </Paper>
    <BackupPanel onRestored={reload} />
    </>
  );
}

/** Última página del diario. Es de solo lectura: no contiene acciones de edición. */
export function RecapView() {
  const { year: selected = '' } = useParams();
  const { year, seasons, error } = useSeason();
  const today = useToday();
  if (error) return <StorageError />;
  const season = seasons[selected] ?? (selected === year ? emptySeason() : null);
  if (!season) return <Navigate to={ROUTES.stories} replace />;

  const { total, done, pending, percent } = recapOf(season);
  const cards = cardsOf(season, today);
  const days = [...new Set([...cards.map(c => c.date), ...season.activities.flatMap(a => a.completedOn ?? [])])].sort();
  const stats: [string, number][] = [['Planificadas', total], ['Completadas', done], ['Pendientes', pending], ['Cartas', cards.length]];

  return (
    <>
      <Paper>
        <Link to={ROUTES.stories} className="text-sm underline">← Mis Navidades</Link>
        <Title>Christmas Recap {selected}</Title>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mb-3">
          {stats.map(([label, n]) => <div key={label} className="stat flex flex-col-reverse"><dt className="text-sm">{label}</dt><dd className="text-4xl text-cherry">{n}</dd></div>)}
        </dl>
        <Progress percent={percent} />
        <p className="text-center">{percent} % de tu lista completada <span aria-hidden>🎄🎁🔔</span></p>
      </Paper>
      <Paper className="!px-2 sm:!px-6"><SeasonCalendar season={season} year={selected} today={today} /></Paper>
      <Paper><Title>Cartas descubiertas</Title><CardAlbum season={season} today={today} /></Paper>
      <Paper>
        <Title>Momento a momento</Title>
        {!days.length && <p>Todavía no hay momentos registrados.</p>}
        <ol className="space-y-3">
          {days.map(day => (
            <li key={day} className="border-l-4 border-double border-cherry pl-4">
              <h3 className="font-semibold">{formatDate(day)}</h3>
              {cards.filter(c => c.date === day).map(c => <p key={c.date}>💌 Carta: {c.name}</p>)}
              {season.activities.filter(a => a.completedOn === day).map(a => <p key={a.id}>♥ Realizada: {a.name}</p>)}
            </li>
          ))}
        </ol>
      </Paper>
    </>
  );
}
