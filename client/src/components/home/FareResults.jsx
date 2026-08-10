import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiUsers } from 'react-icons/fi';
import BookingModal from './BookingModal';

export default function FareResults({ result, tripType, bookingDetails }) {
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-6 border-t border-slate-100 pt-6"
      >
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <span className="flex items-center gap-1.5">
            <FiMapPin className="text-brand-blue-500" /> {result.from} &rarr; {result.to}
          </span>
          <span className="flex items-center gap-1.5">
            <FiMapPin className="text-brand-blue-500" /> {result.distanceText}
            {tripType === 'roundtrip' && ' (one way)'}
          </span>
          <span className="flex items-center gap-1.5">
            <FiClock className="text-brand-blue-500" /> {result.durationText}
            {tripType === 'roundtrip' && ' (one way)'}
          </span>
        </div>

        <p className="mt-4 text-sm font-semibold text-brand-blue-950">Choose your ride:</p>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.vehicles.map((v) => (
            <div
              key={v.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-heading text-sm font-bold text-brand-blue-950">{v.name}</p>
                    <p className="text-xs text-slate-400">{v.category}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <FiUsers /> {v.seats}
                  </span>
                </div>
                <p className="mt-3 text-2xl font-extrabold text-brand-blue-950">
                  ₹{v.price.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-slate-400">₹{v.ratePerKm}/km</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedVehicle(v)}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-brand-blue-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-blue-700"
              >
                Book This Ride
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      <BookingModal
        open={Boolean(selectedVehicle)}
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        tripContext={{
          pickup: result.from,
          drop: result.to,
          pickupDate: bookingDetails.pickupDate,
          returnDate: bookingDetails.dropDate,
          tripType,
          distanceKm: result.billedDistanceKm,
          durationText: result.durationText,
          passengers: bookingDetails.passengers,
        }}
      />
    </>
  );
}
