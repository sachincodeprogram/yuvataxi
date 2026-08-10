import { useEffect, useState, useCallback } from 'react';
import { useAdminAuth } from '../context/AdminAuthContext';
import * as adminApi from '../../lib/adminApi';
import Spinner from '../../components/common/Spinner';

const STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];

const STATUS_STYLES = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  confirmed: 'bg-blue-50 text-blue-700 ring-blue-200',
  completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  cancelled: 'bg-red-50 text-red-700 ring-red-200',
};

function capitalize(s) {
  return s[0].toUpperCase() + s.slice(1);
}

export default function Bookings() {
  const { token } = useAdminAuth();
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await adminApi.fetchBookings(token, statusFilter || undefined);
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatusChange(id, status) {
    setUpdatingId(id);
    setError('');
    try {
      const updated = await adminApi.updateBookingStatus(token, id, status);
      setBookings((prev) => prev.map((b) => (b._id === id ? updated : b)));
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-brand-blue-950">Bookings</h1>
          <p className="mt-1 text-sm text-slate-500">
            {bookings.length} booking{bookings.length === 1 ? '' : 's'}
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input w-auto"
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {capitalize(s)}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {loading ? (
          <div className="grid place-items-center py-16">
            <Spinner className="h-6 w-6 text-brand-blue-500" />
          </div>
        ) : bookings.length === 0 ? (
          <p className="py-16 text-center text-sm text-slate-500">No bookings found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Trip</th>
                  <th className="px-4 py-3">Pickup date</th>
                  <th className="px-4 py-3">Vehicle</th>
                  <th className="px-4 py-3">Fare</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-brand-blue-950">{b.name}</p>
                      <p className="text-xs text-slate-500">{b.phone}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-brand-blue-950">
                        {b.pickup} &rarr; {b.drop}
                      </p>
                      <p className="text-xs capitalize text-slate-500">{b.tripType}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(b.pickupDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{b.vehicleType}</td>
                    <td className="px-4 py-3 font-medium text-brand-blue-950">₹{b.estimatedFare}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1 ring-inset ${STATUS_STYLES[b.status]}`}
                        >
                          {b.status}
                        </span>
                        <select
                          value={b.status}
                          disabled={updatingId === b._id}
                          onChange={(e) => handleStatusChange(b._id, e.target.value)}
                          className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs outline-none focus:border-brand-blue-400 disabled:opacity-50"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {capitalize(s)}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
