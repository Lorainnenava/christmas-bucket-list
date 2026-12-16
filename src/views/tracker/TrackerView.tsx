import { useState } from 'react';
import { Paper, Progress, Sticker, StorageError, Title } from '../../components/ui';
import { useSeason } from '../../hooks/useSeason';
import { emptySeason, progressOf } from '../../services/season';
import { formatDate } from '../../utils/date';

export function TrackerView() {
  const { year, seasons, error } = useSeason();
  const [selected, setSelected] = useState(year);
  const season = seasons[selected] ?? emptySeason();
  const { total, done, pending, percent } = progressOf(season);
  const years = [...new Set([year, ...Object.keys(seasons)])].sort().reverse();
  const days = [...new Set([...Object.keys(season.draws), ...season.activities.flatMap(a => a.completedOn ?? [])])].sort().reverse();

  return (
    <>
      {error && <StorageError />}
      <Paper>
        <Title>Seguimiento</Title>
        <label>Temporada <select className="field !w-auto" value={selected} onChange={e => setSelected(e.target.value)}>
          {years.map(y => <option key={y} value={y}>Navidad {y}</option>)}
        </select></label>
        <dl className="grid grid-cols-3 text-center mt-4">
          {[['Completadas', done], ['Pendientes', pending], ['Total', total]].map(([label, n]) =>
            <div key={label} className="flex flex-col-reverse"><dt>{label}</dt><dd className="text-4xl text-cherry">{n}</dd></div>)}
        </dl>
        <Progress percent={percent} />
        <p className="text-center">{percent} % de tu Navidad {selected}</p>
      </Paper>
      <Paper>
        <Title>Historial</Title>
        {days.length === 0 && <p><Sticker icon="❄️" /> Todavía no hay momentos registrados.</p>}
        <ol className="space-y-4">
          {days.map(day => (
            <li key={day} className="border-l-4 border-double border-cherry pl-4">
              <h2 className="font-semibold first-letter:uppercase">{formatDate(day)}</h2>
              {season.draws[day] && <p>💌 Sorpresa: {season.draws[day]?.name}</p>}
              {season.activities.filter(a => a.completedOn === day).map(a => <p key={a.id}>🎁 Realizada: {a.name}</p>)}
            </li>
          ))}
        </ol>
      </Paper>
    </>
  );
}
