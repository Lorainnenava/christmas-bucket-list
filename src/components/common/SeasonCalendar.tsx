import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants';
import type { Season } from '../../models';
import { cardsOf, type Card } from '../../services/season';
import { PixelArt } from '../ui/PixelArt';
import { Modal } from '../ui';
import { ChristmasCard } from './ChristmasCard';

export function SeasonCalendar({ season, year, today }: { season: Season; year: string; today: string }) {
  const [open, setOpen] = useState<Card | null>(null);
  const cards = cardsOf(season, today);
  const offset = (new Date(Number(year), 11, 1).getDay() + 6) % 7; // semana desde lunes

  return (
    <>
      <div className="rings" aria-hidden><i /><i /><i /><i /><i /></div>
      <h2 className="title">Diciembre {year}</h2>
      <div className="grid grid-cols-7 gap-1 text-center text-sm font-bold">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <b key={i} className="text-pine font-pixel">{d}</b>)}
        {Array.from({ length: offset }, (_, i) => <span key={`v${i}`} />)}
        {Array.from({ length: 31 }, (_, i) => {
          const day = i + 1;
          const date = `${year}-12-${String(day).padStart(2, '0')}`;
          const card = cards.find(c => c.date === date);
          if (card) return (
            <button key={date} type="button" className="day" onClick={() => setOpen(card)} aria-label={`${day}: ${card.done ? 'completada' : 'descubierta'}`}>
              {day}{card.done ? <PixelArt name="star" size={22} /> : <PixelArt name="envelope" size={22} />}
            </button>
          );
          if (date === today) return <Link key={date} to={ROUTES.home} className="day !border-2 !border-cherry" aria-label={`${day}: hoy, abrir el sobre`}>{day}<PixelArt name="gift" size={22} /></Link>;
          const future = date > today;
          return <div key={date} className={`day ${future ? 'opacity-60' : ''}`} aria-label={`${day}: ${future ? 'por llegar' : 'sin abrir'}`}>{day}{future ? <PixelArt name="flake" size={16} /> : <span aria-hidden>·</span>}</div>;
        })}
      </div>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs mt-4">
        {([['flake', 'por llegar'], ['gift', 'hoy'], ['envelope', 'descubierta'], ['star', 'completada']] as const).map(([art, text]) => <li key={art} className="flex items-center gap-1"><PixelArt name={art} size={14} />{text}</li>)}
        <li>· sin abrir</li>
      </ul>
      {open && <Modal label="Carta del día" onClose={() => setOpen(null)}><ChristmasCard {...open} /></Modal>}
    </>
  );
}
