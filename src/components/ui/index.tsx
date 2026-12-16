import type { ReactNode } from 'react';

export const Paper = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <section className={`paper p-7 ${className}`}>{children}</section>;
export const Sticker = ({ icon }: { icon: string }) => <span className="sticker" aria-hidden>{icon}</span>;
export const Title = ({ children }: { children: ReactNode }) =>
  <h1 className="font-script text-4xl text-cherry mb-3">{children}</h1>;
export const Progress = ({ percent }: { percent: number }) =>
  <div role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-4 rounded-full border-2 border-pine overflow-hidden my-3">
    <div className="h-full transition-all" style={{ width: `${percent}%`, background: 'repeating-linear-gradient(45deg,#9e1b32 0 10px,#fbf4e4 10px 16px)' }} />
  </div>;
export const StorageError = () =>
  <p role="alert" className="paper p-5 text-cherry">No se pudieron leer o guardar tus datos. Revisa el almacenamiento del navegador; no se sobrescribió nada.</p>;
