import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiUsers, FiTruck, FiArrowRight, FiAlertCircle } from 'react-icons/fi';
import { usePlacesAutocomplete } from '../../hooks/usePlacesAutocomplete';
import { estimateFare } from '../../lib/api';
import Spinner from '../common/Spinner';
import FareResults from './FareResults';

const VEHICLES = ['Sedan (Dzire)', 'MUV (Ertiga)', 'SUV (Innova)', 'Innova Crysta', 'Fortuner', 'Tempo Traveller'];

const SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80',
    alt: 'Mountain road',
    caption: 'Outstation Trips Across India',
  },
  {
    src: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80',
    alt: 'Taj Mahal, Agra',
    caption: 'Delhi – Agra Same Day Tours',
  },
  {
    src: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80',
    alt: 'Airplane wing in the sky',
    caption: 'On-Time Airport Transfers',
  },
  {
    src: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1920&q=80',
    alt: 'Car on highway at dusk',
    caption: 'Premium Fleet, Professional Drivers',
  },
];

const SLIDE_INTERVAL_MS = 5000;

export default function Hero() {
  const [tripType, setTripType] = useState('oneway');
  const [form, setForm] = useState({
    from: '', to: '', pickupDate: '', dropDate: '', passengers: 1, vehicle: VEHICLES[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const fromRef = useRef(null);
  const toRef = useRef(null);

  usePlacesAutocomplete(fromRef, (value) => setForm((f) => ({ ...f, from: value })));
  usePlacesAutocomplete(toRef, (value) => setForm((f) => ({ ...f, to: value })));

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const data = await estimateFare({ from: form.from, to: form.to, tripType });
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="booking"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-40 sm:pt-28 sm:pb-52"
    >
      <div className="absolute inset-0 -z-10">
        <AnimatePresence>
          <motion.img
            key={slide}
            src={SLIDES[slide].src}
            alt={SLIDES[slide].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue-950/85 via-brand-blue-950/70 to-brand-blue-950/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-950/60 via-transparent to-brand-blue-950/60" />
      </div>

      <div className="absolute right-5 top-24 z-10 hidden flex-col items-end gap-3 sm:top-28 md:flex lg:right-10">
        <AnimatePresence mode="wait">
          <motion.span
            key={slide}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.45 }}
            className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm"
          >
            {SLIDES[slide].caption}
          </motion.span>
        </AnimatePresence>
        <div className="flex gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === slide ? 'w-6 bg-brand-yellow-400' : 'w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-yellow-300 backdrop-blur-sm">
            150+ Cities &bull; 500+ Vehicles
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your Trusted Taxi Partner<br className="hidden sm:block" /> for Every Journey
          </h1>
          <p className="mt-5 max-w-lg text-base text-slate-200 sm:text-lg">
            Outstation, airport & local cabs with professional drivers, transparent pricing and 24x7 support &mdash; book in under a minute.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-10 rounded-2xl bg-white p-5 shadow-2xl shadow-black/30 sm:p-7"
        >
          <div className="flex gap-2 rounded-full bg-slate-100 p-1 w-fit">
            {[
              { key: 'oneway', label: 'One Way' },
              { key: 'roundtrip', label: 'Round Trip' },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => { setTripType(t.key); setResult(null); }}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  tripType === t.key ? 'bg-brand-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-brand-blue-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <Field label="From" icon={<FiMapPin />} className="lg:col-span-1">
              <input
                required
                ref={fromRef}
                value={form.from}
                onChange={update('from')}
                placeholder="Pickup city"
                autoComplete="off"
                className="input"
              />
            </Field>
            <Field label="To" icon={<FiMapPin />} className="lg:col-span-1">
              <input
                required
                ref={toRef}
                value={form.to}
                onChange={update('to')}
                placeholder="Drop city"
                autoComplete="off"
                className="input"
              />
            </Field>
            <Field label="Pickup Date" icon={<FiCalendar />} className="lg:col-span-1">
              <input
                required
                type="date"
                value={form.pickupDate}
                onChange={update('pickupDate')}
                className="input"
              />
            </Field>
            {tripType === 'roundtrip' && (
              <Field label="Drop Date" icon={<FiCalendar />} className="lg:col-span-1">
                <input
                  required
                  type="date"
                  value={form.dropDate}
                  onChange={update('dropDate')}
                  className="input"
                />
              </Field>
            )}
            <Field label="Passengers" icon={<FiUsers />} className="lg:col-span-1">
              <input
                type="number"
                min={1}
                max={40}
                value={form.passengers}
                onChange={update('passengers')}
                className="input"
              />
            </Field>
            <Field label="Vehicle Type" icon={<FiTruck />} className={tripType === 'roundtrip' ? 'sm:col-span-2 lg:col-span-1' : 'lg:col-span-1'}>
              <select value={form.vehicle} onChange={update('vehicle')} className="input">
                {VEHICLES.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </Field>

            <div className={`flex items-end ${tripType === 'roundtrip' ? 'sm:col-span-2 lg:col-span-1' : 'lg:col-span-1'}`}>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow-400 px-5 py-3.5 text-sm font-bold text-brand-blue-950 shadow-md shadow-brand-yellow-500/30 transition-transform hover:scale-[1.03] hover:bg-brand-yellow-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
              >
                {loading ? <Spinner /> : <>Get Instant Quote <FiArrowRight /></>}
              </button>
            </div>
          </form>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600"
            >
              <FiAlertCircle className="shrink-0" /> {error}
            </motion.p>
          )}

          {result && (
            <FareResults
              result={result}
              tripType={tripType}
              bookingDetails={{
                pickupDate: form.pickupDate,
                dropDate: form.dropDate,
                passengers: form.passengers,
              }}
            />
          )}
        </motion.div>
      </div>
    </section>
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
