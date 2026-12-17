import { useRef, useState, type FormEvent } from 'react';
import { Check, Pencil, Plus, Trash2, Undo2 } from 'lucide-react';
import { Paper, Stamp, Sticker, StorageError, Title } from '../../components/ui';
import { PixelArt } from '../../components/ui/PixelArt';
import { useSeason } from '../../hooks/useSeason';
import type { Activity, ActivityInput } from '../../models';
import { addActivity, removeActivity, updateActivity, visibleActivities } from '../../services/season';
import { celebrate } from '../../constants/quotes';
import { dateKey } from '../../utils/date';

const blank: ActivityInput = { name: '', description: '' };

export function BucketListView() {
  const { season, error, update } = useSeason();
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();
  const confirmDialog = useRef<HTMLDialogElement>(null);
  const [toDelete, setToDelete] = useState<Activity | null>(null);

  const [cheer, setCheer] = useState('');
  const activities = visibleActivities(season);
  function toggleDone(a: Activity) {
    const saved = update(s => updateActivity(s, a.id, { completedOn: a.completedOn ? null : dateKey() }));
    setCheer(saved && !a.completedOn ? celebrate(dateKey()) : '');
  }

  function askDelete(activity: Activity) {
    setToDelete(activity);
    confirmDialog.current?.showModal();
  }
  function confirmDelete() {
    if (toDelete && update(s => removeActivity(s, toDelete.id, dateKey()))) confirmDialog.current?.close();
  }

  /** Sin actividad crea una nueva; con actividad la edita. */
  function openModal(activity?: Activity) {
    setForm(activity ? { name: activity.name, description: activity.description } : blank);
    setEditing(activity?.id ?? null);
    dialog.current?.showModal();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const input = { name: form.name.trim(), description: form.description.trim() };
    if (!input.name || !input.description) return;
    if (update(s => (editing ? updateActivity(s, editing, input) : addActivity(s, input)))) close();
  }

  return (
    <>
      {error && <StorageError />}
      <Paper>
        <header className="flex items-center justify-between gap-4 border-b-4 border-double border-cherry pb-2">
          <div className="flex items-center gap-3">
            <Sticker icon="🎄" />
            <Title>Mi lista</Title>
          </div>
          <button type="button" className="btn shrink-0 !p-3" aria-label="Agregar actividad" onClick={() => openModal()}><Plus size={22} /></button>
        </header>
        <p role="status" className="text-center text-pine pt-2">{cheer}</p>
        {activities.length === 0 && <p className="text-center py-8">Aún no hay actividades. Toca el botón + para escribir la primera.</p>}
        <ul className="ruled">
          {activities.map(a => (
            <li key={a.id} className="grid grid-cols-[auto_1fr] sm:flex items-center gap-3 py-4">
              <span className="box" aria-hidden>{a.completedOn && <PixelArt name="heart" size={14} />}</span>
              <div className="flex-1 min-w-0">
                <h2 className={`text-xl font-semibold break-words ${a.completedOn ? 'line-through text-pine' : ''}`}>{a.name}</h2>
                <p className="break-words">{a.description}</p>
                <p className={`text-sm ${a.completedOn ? 'text-pine' : 'text-cherry'}`}>{a.completedOn ? <Stamp /> : 'Pendiente'}</p>
              </div>
              <div className="col-span-2 flex gap-3 shrink-0">
                <button type="button" className="btn btn-alt" onClick={() => toggleDone(a)}>
                  {a.completedOn ? <Undo2 size={16} /> : <Check size={16} />}{a.completedOn ? 'Deshacer' : 'Hecha'}
                </button>
                <button type="button" className="btn" aria-label={`Editar ${a.name}`} onClick={() => openModal(a)}><Pencil size={16} /></button>
                <button type="button" className="btn" aria-label={`Eliminar ${a.name}`} onClick={() => askDelete(a)}><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      </Paper>
      <dialog ref={dialog} aria-label={editing ? 'Editar actividad' : 'Nueva actividad'} className="paper m-auto w-[min(28rem,92vw)] p-7 backdrop:bg-black/50">
        <Title>{editing ? 'Editar actividad' : 'Nueva actividad'}</Title>
        {error && <StorageError />}
        <form onSubmit={submit} className="space-y-3">
          <label className="block">Nombre
            <input className="field" required maxLength={60} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </label>
          <label className="block">Descripción
            <textarea className="field" required maxLength={220} rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </label>
          <div className="flex gap-4 justify-end">
            <button type="button" className="btn btn-alt" onClick={close}>Cancelar</button>
            <button className="btn">Guardar</button>
          </div>
        </form>
      </dialog>
      {/* Un <dialog> modal no se cierra al hacer clic fuera; Escape sí lo cierra sin eliminar. */}
      <dialog ref={confirmDialog} aria-labelledby="delete-title" aria-describedby="delete-text" className="paper m-auto w-[min(24rem,92vw)] p-7 text-center backdrop:bg-black/50">
        <Sticker icon="🍪" />
        <h2 id="delete-title" className="font-script text-3xl text-cherry my-2">¿Eliminar esta actividad?</h2>
        <p className="font-semibold text-pine break-words mb-2">«{toDelete?.name}»</p>
        <p id="delete-text" className="mb-5">Esta actividad se eliminará de tu lista. ¿Estás segura de que quieres continuar?</p>
        {error && <StorageError />}
        <div className="flex flex-wrap justify-center gap-5">
          <button type="button" autoFocus className="btn btn-alt" onClick={() => confirmDialog.current?.close()}>Cancelar</button>
          <button type="button" className="btn" onClick={confirmDelete}>Sí, eliminar</button>
        </div>
      </dialog>
    </>
  );
}
