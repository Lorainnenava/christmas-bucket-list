import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Paper, Sticker, Title } from '../../components/ui';
import { ROUTES } from '../../constants';
import type { useSeason } from '../../hooks/useSeason';
import { drawForDay, isDecember, updateActivity, visibleActivities } from '../../services/season';
import { PixelArt } from '../../components/ui/PixelArt';
import { ChristmasCard } from '../../components/common/ChristmasCard';
import { celebrate } from '../../constants/quotes';

/** 'idle': sin apertura en curso. 'revealed': se acaba de abrir. */
type Stage = 'idle' | 'opening' | 'revealed';
interface Props { store: ReturnType<typeof useSeason>; today: string }

export function DailyActivityView({ store, today }: Props) {
  const { season, error, update } = store;
  const [stage, setStage] = useState<Stage>('idle');
  const draw = season.draws[today];
  const activity = visibleActivities(season).find(a => a.id === draw?.activityId);
  const available = Boolean(draw) || visibleActivities(season).some(a => !a.completedOn);

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = setTimeout(() => setStage('revealed'), 1000);
    return () => clearTimeout(timer);
  }, [stage]);

  const open = () => { if (update(s => drawForDay(s, today))) setStage('opening'); };

  if (error) return null; // Home muestra el aviso
  if (!draw && !isDecember(today)) return (
    <Paper className="text-center"><Sticker icon="❄️" /><Title>Los sobres están guardados</Title><p>Vuelven cada diciembre, del 1 al 31.</p></Paper>
  );
  if (!available) return (
    <Paper className="text-center">
      <Sticker icon="⛄" /><Title>El sobre está vacío</Title>
      <p className="mb-5">No tienes actividades pendientes. Crea una para recibir tu sorpresa.</p>
      <Link className="btn" to={ROUTES.list}>Crear actividades</Link>
    </Paper>
  );

  return (
    <Paper className="flex flex-col items-center text-center gap-3 !p-5">
      <Title>Tu sorpresa de hoy</Title>
      {!draw || stage === 'opening' ? (
        <>
          <button className={`envelope ${stage === 'opening' ? 'opening' : ''}`} onClick={open} disabled={stage !== 'idle'} aria-label="Abrir el sobre">
            <span className="lace absolute inset-x-4 bottom-8 h-6 bg-cream" />
            <span className="flap" /><span className="seal sticker"><PixelArt name="heart" size={56} /></span>
          </button>
          <p>Toca el sobre para abrirlo</p>
        </>
      ) : (
        <>
          <ChristmasCard date={today} name={draw.name} description={draw.description} done={Boolean(activity?.completedOn)} animate={stage === 'revealed'} />
          {activity && (activity.completedOn
            ? <p role="status" className="text-pine">{celebrate(today)}</p>
            : <button className="btn btn-alt" onClick={() => update(s => updateActivity(s, activity.id, { completedOn: today }))}>Marcar como hecha</button>)}
        </>
      )}
    </Paper>
  );
}
