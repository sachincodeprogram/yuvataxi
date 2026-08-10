import Booking, { PHONE_REGEX } from '../models/Booking.js';

export const BOOKING_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];

function validateBookingInput(body) {
  const errors = [];

  if (!body.name?.trim()) errors.push('Name is required.');
  if (!body.phone || !PHONE_REGEX.test(String(body.phone).trim())) {
    errors.push('Phone number must be exactly 10 digits.');
  }
  if (!body.pickup?.trim()) errors.push('Pickup location is required.');
  if (!body.drop?.trim()) errors.push('Drop location is required.');
  if (!body.pickupDate) errors.push('Pickup date is required.');
  if (!body.vehicleType?.trim()) errors.push('Vehicle type is required.');
  if (!['oneway', 'roundtrip'].includes(body.tripType)) {
    errors.push('Trip type must be "oneway" or "roundtrip".');
  }
  if (body.tripType === 'roundtrip' && !body.returnDate) {
    errors.push('Return date is required for round trips.');
  }
  if (body.distanceKm === undefined || body.distanceKm === null || body.distanceKm === '') {
    errors.push('Distance is required.');
  }
  if (body.estimatedFare === undefined || body.estimatedFare === null || body.estimatedFare === '') {
    errors.push('Estimated fare is required.');
  }

  return errors;
}

export async function createBooking(req, res, next) {
  try {
    const errors = validateBookingInput(req.body);
    if (errors.length) {
      return res.status(400).json({ message: errors[0], errors });
    }

    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
}

export async function getBookings(req, res, next) {
  try {
    const { status } = req.query;
    const filter = {};

    if (status) {
      if (!BOOKING_STATUSES.includes(status)) {
        return res.status(400).json({ message: `Status must be one of: ${BOOKING_STATUSES.join(', ')}.` });
      }
      filter.status = status;
    }

    const bookings = await Booking.find(filter).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
}

export async function updateBookingStatus(req, res, next) {
  try {
    const { status } = req.body;

    if (!BOOKING_STATUSES.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${BOOKING_STATUSES.join(', ')}.` });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    res.json(booking);
  } catch (err) {
    next(err);
  }
}

export async function getBookingById(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }
    res.json(booking);
  } catch (err) {
    next(err);
  }
}
