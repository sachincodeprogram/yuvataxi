import { Router } from 'express';
import {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
} from '../controllers/bookingController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', requireAuth, getBookings);
router.get('/:id', getBookingById);
router.post('/', createBooking);
router.patch('/:id/status', requireAuth, updateBookingStatus);

export default router;
