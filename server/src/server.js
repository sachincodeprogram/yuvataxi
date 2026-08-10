import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedVehicleRates } from './seed/vehicleRates.js';
import { seedRoutes } from './seed/routes.js';

const PORT = process.env.PORT || 5000;

connectDB().then(async () => {
  if (mongoose.connection.readyState === 1) {
    await seedVehicleRates();
    await seedRoutes();
  }

  app.listen(PORT, () => {
    console.log(`RajToursTravels API running on port ${PORT}`);
  });
});
