import VehicleRate from '../models/VehicleRate.js';
import { getDistance, FareApiError } from '../services/googleMaps.js';

export async function estimateFare(req, res, next) {
  try {
    const { from, to, tripType } = req.body;

    if (!from || !to) {
      throw new FareApiError('Both "from" and "to" locations are required.', 400);
    }

    if (!['oneway', 'roundtrip'].includes(tripType)) {
      throw new FareApiError('"tripType" must be either "oneway" or "roundtrip".', 400);
    }

    const distance = await getDistance(from, to);
    const multiplier = tripType === 'roundtrip' ? 2 : 1;
    const billedDistanceKm = Math.round(distance.distanceKm * multiplier * 10) / 10;

    const rates = await VehicleRate.find({ active: true }).sort({ ratePerKm: 1 });

    const vehicles = rates.map((v) => ({
      id: v._id,
      name: v.name,
      category: v.category,
      seats: v.seats,
      ratePerKm: v.ratePerKm,
      price: Math.round(v.ratePerKm * billedDistanceKm),
    }));

    res.json({
      from: distance.originAddress,
      to: distance.destinationAddress,
      tripType,
      distanceKm: distance.distanceKm,
      billedDistanceKm,
      distanceText: distance.distanceText,
      durationText: distance.durationText,
      vehicles,
    });
  } catch (err) {
    next(err);
  }
}
