import { useState } from 'react';
import { FiMapPin, FiCalendar, FiUsers, FiTruck, FiArrowRight } from 'react-icons/fi';
import BookingModal from '../home/BookingModal';

export default function RouteBookingForm({ route }) {
  const [tripType, setTripType] = useState('oneway');
  const [form, setForm] = useState({
    from: route.from,
    to: route.to,
    pickupDate: '',
    dropDate: '',
    passengers: 1,
    vehicleId: route.vehicles[0]?.id || '',
  });
  const [modalOpen, setModalOpen] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const selectedVehicle = route.vehicles.find((v) => v.id === form.vehicleId) || route.vehicles[0];

  function handleSubmit(e) {
    e.preventDefault();
    setModalOpen(true);
  }

  return (
    <>
      <div className="flex w-fit gap-2 rounded-full bg-slate-100 p-1">
        {[
          { key: 'oneway', label: 'One Way' },
          { key: 'roundtrip', label: 'Round Trip' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTripType(t.key)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              tripType === t.key ? 'bg-brand-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-brand-blue-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <Field label="From" icon={<FiMapPin />}>
          <input required value={form.from} onChange={update('from')} className="input" />
        </Field>
        <Field label="To" icon={<FiMapPin />}>
          <input required value={form.to} onChange={update('to')} className="input" />
        </Field>
        <Field label="Pickup Date" icon={<FiCalendar />}>
          <input required type="date" value={form.pickupDate} onChange={update('pickupDate')} className="input" />
        </Field>
        {tripType === 'roundtrip' && (
          <Field label="Drop Date" icon={<FiCalendar />}>
            <input required type="date" value={form.dropDate} onChange={update('dropDate')} className="input" />
          </Field>
        )}
        <Field label="Passengers" icon={<FiUsers />}>
          <input type="number" min={1} max={40} value={form.passengers} onChange={update('passengers')} className="input" />
        </Field>
        <Field
          label="Vehicle Type"
          icon={<FiTruck />}
          className={tripType === 'roundtrip' ? 'sm:col-span-2 lg:col-span-1' : ''}
        >
          <select value={form.vehicleId} onChange={update('vehicleId')} className="input">
            {route.vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} - ₹{v.price.toLocaleString('en-IN')}
              </option>
            ))}
          </select>
        </Field>

        <div className="flex items-end">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow-400 px-5 py-3.5 text-sm font-bold text-brand-blue-950 shadow-md shadow-brand-yellow-500/30 transition-transform hover:scale-[1.03] hover:bg-brand-yellow-300"
          >
            Book Now <FiArrowRight />
          </button>
        </div>
      </form>

      <BookingModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        vehicle={selectedVehicle}
        tripContext={{
          pickup: form.from,
          drop: form.to,
          pickupDate: form.pickupDate,
          returnDate: tripType === 'roundtrip' ? form.dropDate : undefined,
          tripType,
          distanceKm: route.distanceKm,
          passengers: form.passengers,
        }}
      />
    </>
  );
}

function Field({ label, icon, children, className = '' }) {
  return (
    <label className={`flex flex-col gap-1.5 text-left ${className}`}>
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
        {icon} {label}
      </span>
      {children}
    </label>
  );
}
