import VehicleRate from '../models/VehicleRate.js';

export const VEHICLE_RATE_SEED = [
  { name: 'Dzire', category: 'Sedan', seats: 4, ratePerKm: 11 },
  { name: 'Ertiga', category: 'MUV', seats: 6, ratePerKm: 15 },
  { name: 'Innova', category: 'SUV', seats: 6, ratePerKm: 16 },
  { name: 'Innova Crysta', category: 'Premium SUV', seats: 6, ratePerKm: 18 },
  { name: 'Tempo Traveller', category: 'Group Travel', seats: 12, ratePerKm: 25 },
  { name: 'Fortuner', category: 'Luxury SUV', seats: 6, ratePerKm: 45 },
  { name: 'AC Coach', category: 'Coach', seats: 35, ratePerKm: 56 },
];

export async function seedVehicleRates() {
  const count = await VehicleRate.countDocuments();
  if (count > 0) return;

  await VehicleRate.insertMany(VEHICLE_RATE_SEED);
  console.log(`Seeded ${VEHICLE_RATE_SEED.length} vehicle rates`);
}
