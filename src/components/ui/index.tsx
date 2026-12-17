import { PixelArt, type SpriteName } from './PixelArt';
import { useEffect, useRef, type ReactNode } from 'react';

export const Paper = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <section className={`paper sheet ${className}`}>{children}</section>;
const ICONS: Record<string, SpriteName> = { '🎄': 'tree', '🍪': 'cookie', '⛄': 'snowman', '🎁': 'gift', '🍬': 'candy', '❄️': 'flake', '🔔': 'bell', '📔': 'book' };
export const Sticker = ({ icon }: { icon: string }) => <span className="sticker"><PixelArt name={ICONS[icon] ?? 'star'} /></span>;
export const Title = ({ children }: { children: ReactNode }) =>
  <h1 className="title">{children}</h1>;
export const Progress = ({ percent }: { percent: number }) =>
  <div role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-4 rounded-full border-2 border-pine overflow-hidden my-3">
    <div className="h-full transition-all" style={{ width: `${percent}%`, background: 'repeating-linear-gradient(45deg,#9e1b32 0 10px,#fbf4e4 10px 16px)' }} />
  </div>;
export const StorageError = () =>
  <p role="alert" className="paper p-5 text-cherry">No se pudieron leer o guardar tus datos. Revisa el almacenamiento del navegador; no se sobrescribió nada.</p>;
export const Stamp = () => <span className="stamp">♥ Hecha</span>;

export function Modal({ label, onClose, children }: { label: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (ref.current && !ref.current.open) ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} className="m-auto bg-transparent p-4 backdrop:bg-black/60">
      <div className="flex flex-col items-center gap-5">{children}
        <button type="button" className="btn" onClick={() => ref.current?.close()}>Cerrar</button>
      </div>
    </dialog>
  );
}
