import mongoose from 'mongoose';

export const PHONE_REGEX = /^\d{10}$/;

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: (v) => PHONE_REGEX.test(v),
        message: 'Phone number must be exactly 10 digits.',
      },
    },
    email: { type: String, trim: true, lowercase: true },
    pickup: { type: String, required: true, trim: true },
    drop: { type: String, required: true, trim: true },
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date },
    vehicleType: { type: String, required: true, trim: true },
    tripType: { type: String, enum: ['oneway', 'roundtrip'], required: true },
    passengers: { type: Number, min: 1 },
    distanceKm: { type: Number, required: true },
    durationText: { type: String, trim: true },
    ratePerKm: { type: Number },
    estimatedFare: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.model('Booking', bookingSchema);
