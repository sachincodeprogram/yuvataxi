import { Router } from 'express';
import { getRoutes, createRoute, updateRoute, deleteRoute } from '../controllers/routeController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

router.get('/', getRoutes);
router.post('/', createRoute);
router.put('/:id', updateRoute);
router.delete('/:id', deleteRoute);

export default router;
