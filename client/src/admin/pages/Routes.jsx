import { useEffect, useState, useCallback } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useAdminAuth } from '../context/AdminAuthContext';
import * as adminApi from '../../lib/adminApi';
import Spinner from '../../components/common/Spinner';
import Modal from '../../components/common/Modal';

const emptyForm = { from: '', to: '', distanceKm: '', startingFare: '', description: '' };

export default function RoutesPage() {
  const { token } = useAdminAuth();
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminApi.fetchRoutes(token);
      setRoutes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setFormError('');
    setModalOpen(true);
  }

  function openEdit(route) {
    setEditing(route);
    setForm({
      from: route.from,
      to: route.to,
      distanceKm: route.distanceKm,
      startingFare: route.startingFare,
      description: route.description || '',
    });
    setFormError('');
    setModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSaving(true);

    const payload = {
      from: form.from.trim(),
      to: form.to.trim(),
      distanceKm: Number(form.distanceKm),
      startingFare: Number(form.startingFare),
      description: form.description.trim(),
    };

    try {
      if (editing) {
        const updated = await adminApi.updateRoute(token, editing._id, payload);
        setRoutes((prev) => prev.map((r) => (r._id === editing._id ? updated : r)));
      } else {
        const created = await adminApi.createRoute(token, payload);
        setRoutes((prev) => [created, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this route? This cannot be undone.')) return;

    setDeletingId(id);
    setError('');
    try {
      await adminApi.deleteRoute(token, id);
      setRoutes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-brand-blue-950">Routes</h1>
          <p className="mt-1 text-sm text-slate-500">Manage fixed routes and their starting fares.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-brand-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-700"
        >
          <FiPlus /> Add Route
        </button>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="grid place-items-center py-16">
            <Spinner className="h-6 w-6 text-brand-blue-500" />
          </div>
        ) : routes.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">No routes yet. Add your first one.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">From</th>
                  <th className="px-4 py-3">To</th>
                  <th className="px-4 py-3">Distance (km)</th>
                  <th className="px-4 py-3">Starting Fare</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {routes.map((r) => (
                  <tr key={r._id}>
                    <td className="px-4 py-3 font-medium text-brand-blue-950">{r.from}</td>
                    <td className="px-4 py-3 font-medium text-brand-blue-950">{r.to}</td>
                    <td className="px-4 py-3 text-slate-600">{r.distanceKm}</td>
                    <td className="px-4 py-3 text-slate-600">₹{r.startingFare}</td>
                    <td className="max-w-xs truncate px-4 py-3 text-slate-500">{r.description || '—'}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(r)}
                          aria-label="Edit route"
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-blue-700"
                        >
                          <FiEdit2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === r._id}
                          onClick={() => handleDelete(r._id)}
                          aria-label="Delete route"
                          className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === r._id ? <Spinner className="h-4 w-4" /> : <FiTrash2 className="h-4 w-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Route' : 'Add Route'}>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">From</label>
              <input
                required
                value={form.from}
                onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))}
                className="input"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">To</label>
              <input
                required
                value={form.to}
                onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))}
                className="input"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">Distance (km)</label>
              <input
                required
                type="number"
                min="0"
                step="0.1"
                value={form.distanceKm}
                onChange={(e) => setForm((f) => ({ ...f, distanceKm: e.target.value }))}
                className="input"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">Starting Fare (₹)</label>
              <input
                required
                type="number"
                min="0"
                step="1"
                value={form.startingFare}
                onChange={(e) => setForm((f) => ({ ...f, startingFare: e.target.value }))}
                className="input"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="input resize-none"
            />
          </div>

          {formError && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{formError}</p>}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-700 disabled:opacity-60"
          >
            {saving && <Spinner />}
            {editing ? 'Save Changes' : 'Add Route'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
