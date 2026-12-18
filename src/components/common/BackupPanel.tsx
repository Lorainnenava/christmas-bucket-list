import { useRef, useState, type ChangeEvent } from 'react';
import type { AppData } from '../../models';
import { parseBackup, rawData, saveData } from '../../services/storage';
import { dateKey } from '../../utils/date';
import { Paper, Title } from '../ui';

export function BackupPanel({ onRestored }: { onRestored: () => void }) {
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState<AppData | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function exportBackup() {
    const raw = rawData();
    if (!raw) return setMessage('Todavía no hay datos para respaldar.');
    const url = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `christmas-bucket-list-respaldo-${dateKey()}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('Respaldo descargado. Guárdalo en un lugar seguro. ♥');
  }

  async function chooseFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ''; // permite volver a elegir el mismo archivo
    if (!file) return;
    try {
      setPending(parseBackup(await file.text()));
      setMessage('');
      dialog.current?.showModal();
    } catch {
      setMessage('Ese archivo no es un respaldo válido. No se cambió nada.');
    }
  }

  function restore() {
    if (!pending) return;
    try {
      saveData(pending);
      onRestored();
      setMessage('Respaldo restaurado. ¡Tu diario volvió! 🎄');
    } catch {
      setMessage('No se pudo guardar. Tus datos siguen como estaban.');
    }
    dialog.current?.close();
  }

  return (
    <Paper className="text-center">
      <Title>Guarda tus recuerdos</Title>
      <p className="mb-4">Descarga una copia de todas tus Navidades o recupérala desde un archivo.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <button type="button" className="btn" onClick={exportBackup}>Exportar respaldo</button>
        <button type="button" className="btn btn-alt" onClick={() => fileInput.current?.click()}>Importar respaldo</button>
        <input ref={fileInput} type="file" accept=".json,application/json" hidden onChange={chooseFile} />
      </div>
      <p role="status" className="mt-3 text-pine">{message}</p>
      <dialog ref={dialog} aria-labelledby="restore-title" className="paper m-auto w-[min(24rem,92vw)] p-7 text-center backdrop:bg-black/50">
        <h2 id="restore-title" className="title">¿Reemplazar tus datos?</h2>
        <p className="mb-2">El respaldo contiene: {Object.keys(pending?.seasons ?? {}).sort().map(y => `Navidad ${y}`).join(', ') || 'ninguna temporada'}.</p>
        <p className="mb-5">Lo que hay ahora en este navegador se reemplazará. Si quieres conservarlo, cancela y expórtalo primero.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button type="button" autoFocus className="btn btn-alt" onClick={() => dialog.current?.close()}>Cancelar</button>
          <button type="button" className="btn" onClick={restore}>Sí, reemplazar</button>
        </div>
      </dialog>
    </Paper>
  );
}
