import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import bookingRoutes from './routes/bookingRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import fareRoutes from './routes/fareRoutes.js';
import authRoutes from './routes/authRoutes.js';
import routeRoutes from './routes/routeRoutes.js';
import publicRouteRoutes from './routes/publicRouteRoutes.js';
import vehicleRateRoutes from './routes/vehicleRateRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'RajToursTravels API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/fare', fareRoutes);
app.use('/api/routes', routeRoutes);
app.use('/api/public/routes', publicRouteRoutes);
app.use('/api/vehicle-rates', vehicleRateRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
