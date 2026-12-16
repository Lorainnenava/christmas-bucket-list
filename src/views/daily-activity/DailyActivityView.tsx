import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Paper, Sticker, Title } from '../../components/ui';
import { ROUTES } from '../../constants';
import type { useSeason } from '../../hooks/useSeason';
import { drawForDay, updateActivity } from '../../services/season';

/** 'idle': sin apertura en curso. 'revealed': se acaba de abrir. */
type Stage = 'idle' | 'opening' | 'revealed';
interface Props { store: ReturnType<typeof useSeason>; today: string }

export function DailyActivityView({ store, today }: Props) {
  const { year, season, error, update } = store;
  const [stage, setStage] = useState<Stage>('idle');
  const draw = season.draws[today];
  const activity = season.activities.find(a => a.id === draw?.activityId);
  const available = Boolean(draw) || season.activities.some(a => !a.completedOn);

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = setTimeout(() => setStage('revealed'), 1000);
    return () => clearTimeout(timer);
  }, [stage]);

  const open = () => { if (update(s => drawForDay(s, today))) setStage('opening'); };

  if (error) return null; // Home muestra el aviso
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
            <span className="flap" /><span className="seal">🎀</span>
          </button>
          <p>Toca el sobre para abrirlo</p>
        </>
      ) : (
        <>
          <article className="card flex flex-col text-cream" style={stage === 'revealed' ? undefined : { animation: 'none' }}>
            <h2 className="font-script text-3xl break-words">{activity?.name ?? draw.name}</h2>
            <div className="lace my-3 flex-1 min-h-24 grid place-items-center rounded-t-full bg-cherry border-2 border-cream">
              <span className="text-7xl" aria-hidden>🎄</span>
            </div>
            <p className="paper !outline-pine text-[#3b2420] p-4 text-sm break-words">{activity?.description ?? draw.description}</p>
            <p className="text-xs mt-2">♥ Colección Navidad {year} ♥</p>
          </article>
          {activity && (activity.completedOn
            ? <p>¡Actividad realizada! 🎁</p>
            : <button className="btn btn-alt" onClick={() => update(s => updateActivity(s, activity.id, { completedOn: today }))}>Marcar como hecha</button>)}
        </>
      )}
    </Paper>
  );
}
