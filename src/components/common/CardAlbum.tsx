import { useState } from 'react';
import type { Season } from '../../models';
import { cardsOf, type Card } from '../../services/season';
import { formatDate } from '../../utils/date';
import { Modal, Stamp } from '../ui';
import { PixelArt } from '../ui/PixelArt';
import { ChristmasCard, artFor } from './ChristmasCard';

export function CardAlbum({ season, today }: { season: Season; today: string }) {
  const [open, setOpen] = useState<Card | null>(null);
  const cards = cardsOf(season, today);
  if (!cards.length) return <p className="text-center">El álbum todavía está vacío.</p>;
  return (
    <>
      <ul className="album grid grid-cols-2 sm:grid-cols-3 gap-5 p-2">
        {cards.map(c => (
          <li key={c.date}>
            <button type="button" onClick={() => setOpen(c)} className="card !w-full flex flex-col items-center justify-between text-cream text-center cursor-pointer transition-transform hover:-rotate-2" style={{ animation: 'none' }}>
              <span className="text-xs font-pixel">{formatDate(c.date)}</span>
              <span className="sticker"><PixelArt name={artFor(c.date)} size={44} /></span>
              <span className="font-script text-xl break-words w-full line-clamp-3">{c.name}</span>
              {c.done ? <Stamp /> : <span className="text-xs">Pendiente</span>}
            </button>
          </li>
        ))}
      </ul>
      {open && <Modal label="Carta de la colección" onClose={() => setOpen(null)}><ChristmasCard {...open} /></Modal>}
    </>
  );
}
