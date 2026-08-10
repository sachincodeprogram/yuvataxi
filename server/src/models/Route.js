import mongoose from 'mongoose';

export function slugify(from, to) {
  const clean = (s) =>
    String(s)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  return `${clean(from)}-to-${clean(to)}`;
}

const routeSchema = new mongoose.Schema(
  {
    from: { type: String, required: true, trim: true },
    to: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    distanceKm: { type: Number, required: true, min: 0 },
    startingFare: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model('Route', routeSchema);
