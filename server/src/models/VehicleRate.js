import mongoose from 'mongoose';

const vehicleRateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    category: { type: String, trim: true },
    seats: { type: Number, required: true },
    ratePerKm: { type: Number, required: true },
    image: { type: String, trim: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('VehicleRate', vehicleRateSchema);
