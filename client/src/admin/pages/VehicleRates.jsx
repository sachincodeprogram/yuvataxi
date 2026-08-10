import { useEffect, useState, useCallback } from 'react';
import { FiCheck } from 'react-icons/fi';
import { useAdminAuth } from '../context/AdminAuthContext';
import * as adminApi from '../../lib/adminApi';
import Spinner from '../../components/common/Spinner';

export default function VehicleRates() {
  const { token } = useAdminAuth();
  const [rates, setRates] = useState([]);
  const [edits, setEdits] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [savedId, setSavedId] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminApi.fetchVehicleRates(token);
      setRates(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  function handleEdit(id, value) {
    setEdits((prev) => ({ ...prev, [id]: value }));
  }

  async function handleSave(id) {
    const value = edits[id];
    if (value === undefined || value === '' || Number(value) <= 0) return;

    setSavingId(id);
    setError('');
    try {
      const updated = await adminApi.updateVehicleRate(token, id, { ratePerKm: Number(value) });
      setRates((prev) => prev.map((r) => (r._id === id ? updated : r)));
      setEdits((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setSavedId(id);
      setTimeout(() => setSavedId((cur) => (cur === id ? null : cur)), 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-brand-blue-950">Vehicle Rates</h1>
      <p className="mt-1 text-sm text-slate-500">Update the per-km rate used to calculate fare estimates.</p>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="grid place-items-center py-16">
            <Spinner className="h-6 w-6 text-brand-blue-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Seats</th>
                  <th className="px-4 py-3">Rate / km (₹)</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rates.map((r) => {
                  const editValue = edits[r._id] ?? r.ratePerKm;
                  const dirty = edits[r._id] !== undefined && Number(edits[r._id]) !== r.ratePerKm;
                  return (
                    <tr key={r._id}>
                      <td className="px-4 py-3 font-medium text-brand-blue-950">{r.name}</td>
                      <td className="px-4 py-3 text-slate-600">{r.category}</td>
                      <td className="px-4 py-3 text-slate-600">{r.seats}</td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={editValue}
                          onChange={(e) => handleEdit(r._id, e.target.value)}
                          className="w-24 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-sm outline-none focus:border-brand-blue-400 focus:bg-white"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                            r.active
                              ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                              : 'bg-slate-100 text-slate-500 ring-slate-200'
                          }`}
                        >
                          {r.active ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          disabled={!dirty || savingId === r._id}
                          onClick={() => handleSave(r._id)}
                          className="flex items-center gap-1.5 rounded-lg bg-brand-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          {savingId === r._id ? (
                            <Spinner className="h-3.5 w-3.5" />
                          ) : savedId === r._id ? (
                            <FiCheck />
                          ) : null}
                          {savedId === r._id ? 'Saved' : 'Save'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
