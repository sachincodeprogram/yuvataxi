import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiPhone, FiMail, FiAlertCircle } from 'react-icons/fi';
import Modal from '../common/Modal';
import Spinner from '../common/Spinner';
import { createBooking } from '../../lib/api';

const PHONE_REGEX = /^\d{10}$/;

export default function BookingModal({ open, onClose, vehicle, tripContext }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!PHONE_REGEX.test(form.phone.trim())) {
      setError('Phone number must be exactly 10 digits.');
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBooking({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        pickup: tripContext.pickup,
        drop: tripContext.drop,
        pickupDate: tripContext.pickupDate,
        returnDate: tripContext.tripType === 'roundtrip' ? tripContext.returnDate : undefined,
        vehicleType: vehicle.name,
        tripType: tripContext.tripType,
        passengers: tripContext.passengers ? Number(tripContext.passengers) : undefined,
        distanceKm: tripContext.distanceKm,
        durationText: tripContext.durationText,
        ratePerKm: vehicle.ratePerKm,
        estimatedFare: vehicle.price,
      });
      navigate(`/confirmation/${booking._id}`, { state: { booking } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!vehicle) return null;

  return (
    <Modal open={open} onClose={onClose} title="Confirm Your Details">
      <p className="mt-1 text-sm text-slate-500">
        Booking <span className="font-semibold text-brand-blue-950">{vehicle.name}</span> for{' '}
        <span className="font-semibold text-brand-blue-950">₹{vehicle.price?.toLocaleString('en-IN')}</span>
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        <label className="flex flex-col gap-1.5 text-left">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <FiUser /> Full Name
          </span>
          <input required value={form.name} onChange={update('name')} placeholder="Your name" className="input" />
        </label>

        <label className="flex flex-col gap-1.5 text-left">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <FiPhone /> Phone Number
          </span>
          <input
            required
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={form.phone}
            onChange={update('phone')}
            placeholder="10-digit mobile number"
            className="input"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-left">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <FiMail /> Email (optional)
          </span>
          <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className="input" />
        </label>

        {error && (
          <p className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600">
            <FiAlertCircle className="shrink-0" /> {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow-400 px-5 py-3.5 text-sm font-bold text-brand-blue-950 shadow-md shadow-brand-yellow-500/30 transition-transform hover:scale-[1.02] hover:bg-brand-yellow-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
        >
          {submitting ? <Spinner /> : 'Confirm Booking'}
        </button>
      </form>
    </Modal>
  );
}
