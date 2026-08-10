import { Router } from 'express';
import { getVehicleRates, updateVehicleRate } from '../controllers/vehicleRateController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', getVehicleRates);
router.put('/:id', updateVehicleRate);

export default router;
