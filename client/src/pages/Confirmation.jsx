import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiMapPin, FiCalendar, FiTruck, FiAlertCircle, FiPhoneCall } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { getBooking } from '../lib/api';
import Spinner from '../components/common/Spinner';
import { BRAND } from '../data/constants';

function formatDate(value) {
  if (!value) return null;
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function buildWhatsAppLink(booking) {
  const lines = [
    'New Booking Request - RajToursTravels',
    `Booking ID: ${booking._id}`,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Trip: ${booking.pickup} -> ${booking.drop}`,
    `Type: ${booking.tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}`,
    `Pickup Date: ${formatDate(booking.pickupDate)}`,
    booking.returnDate ? `Return Date: ${formatDate(booking.returnDate)}` : null,
    `Vehicle: ${booking.vehicleType}`,
    `Distance: ${booking.distanceKm} km`,
    `Estimated Fare: Rs ${booking.estimatedFare?.toLocaleString('en-IN')}`,
  ].filter(Boolean);

  return `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export default function Confirmation() {
  const { id } = useParams();
  const location = useLocation();
  const [booking, setBooking] = useState(location.state?.booking || null);
  const [loading, setLoading] = useState(!location.state?.booking);
  const [error, setError] = useState('');

  useEffect(() => {
    if (booking) return;
    setLoading(true);
    getBooking(id)
      .then(setBooking)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, booking]);

  if (loading) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center pt-20">
        <Spinner className="h-8 w-8 text-brand-blue-600" />
        <p className="mt-4 text-sm text-slate-500">Loading your booking...</p>
      </section>
    );
  }

  if (error || !booking) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-20 text-center">
        <FiAlertCircle className="text-4xl text-red-500" />
        <h1 className="mt-4 text-xl font-bold text-brand-blue-950">Booking Not Found</h1>
        <p className="mt-2 max-w-sm text-sm text-slate-500">{error || "We couldn't find this booking."}</p>
        <Link to="/" className="mt-6 rounded-full bg-brand-yellow-400 px-6 py-3 text-sm font-bold text-brand-blue-950 shadow-md">
          Back to Home
        </Link>
      </section>
    );
  }

  const whatsappLink = buildWhatsAppLink(booking);

  return (
    <section className="flex min-h-[80vh] items-center justify-center px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl shadow-slate-900/5 ring-1 ring-slate-100 sm:p-8"
      >
        <div className="flex flex-col items-center text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-green-50 text-green-600">
            <FiCheckCircle className="text-3xl" />
          </span>
          <h1 className="mt-4 font-heading text-2xl font-bold text-brand-blue-950">Booking Received!</h1>
          <p className="mt-1 text-sm text-slate-500">
            Booking ID: <span className="font-mono font-semibold text-brand-blue-700">{booking._id}</span>
          </p>
          <span className="mt-3 rounded-full bg-brand-yellow-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand-yellow-700">
            Status: {booking.status}
          </span>
        </div>

        <div className="mt-7 space-y-4 border-t border-slate-100 pt-6 text-sm">
          <div className="flex items-start gap-3">
            <FiMapPin className="mt-0.5 shrink-0 text-brand-blue-500" />
            <div>
              <p className="font-semibold text-brand-blue-950">{booking.pickup} &rarr; {booking.drop}</p>
              <p className="text-xs text-slate-400">{booking.tripType === 'roundtrip' ? 'Round Trip' : 'One Way'} &bull; {booking.distanceKm} km</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FiCalendar className="mt-0.5 shrink-0 text-brand-blue-500" />
            <div>
              <p className="font-semibold text-brand-blue-950">{formatDate(booking.pickupDate)}</p>
              {booking.returnDate && <p className="text-xs text-slate-400">Return: {formatDate(booking.returnDate)}</p>}
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FiTruck className="mt-0.5 shrink-0 text-brand-blue-500" />
            <div>
              <p className="font-semibold text-brand-blue-950">{booking.vehicleType}</p>
              <p className="text-xs text-slate-400">Estimated fare</p>
            </div>
            <p className="ml-auto text-lg font-extrabold text-brand-blue-950">
              ₹{booking.estimatedFare?.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
          >
            <FaWhatsapp className="text-lg" /> Notify Us on WhatsApp
          </a>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-brand-blue-950 transition-colors hover:bg-slate-50"
          >
            <FiPhoneCall /> Call {BRAND.phone}
          </a>
          <Link
            to="/"
            className="block text-center text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-700"
          >
            Book Another Ride
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
