import type { Card } from '../../services/season';
import { formatDate, seasonOf } from '../../utils/date';
import { PixelArt, type SpriteName } from '../ui/PixelArt';
import { Stamp } from '../ui';

const ART: SpriteName[] = ['tree', 'cookie', 'snowman', 'gift', 'candy', 'bell', 'star'];
export const artFor = (date: string) => ART[Number(date.slice(8)) % ART.length] ?? 'tree';

export const ChristmasCard = ({ date, name, description, done, animate = false }: Card & { animate?: boolean }) => (
  <article className="card flex flex-col text-center text-cream" style={animate ? undefined : { animation: 'none' }}>
    <p className="text-sm font-pixel">{formatDate(date)}</p>
    <h2 className="font-script text-3xl break-words">{name}</h2>
    <div className="lace my-3 flex-1 min-h-24 grid place-items-center rounded-t-full bg-cherry border-2 border-cream">
      <span className="sticker"><PixelArt name={artFor(date)} size={84} /></span>
    </div>
    <p className="paper !outline-pine text-[#3b2420] p-4 text-sm break-words">{description}</p>
    <p className="text-xs mt-2">♥ Colección Navidad {seasonOf(new Date(`${date}T00:00:00`))} ♥ {done && <Stamp />}</p>
  </article>
);
