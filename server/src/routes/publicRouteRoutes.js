import { Router } from 'express';
import { getPublicRoutes, getPublicRouteBySlug } from '../controllers/routeController.js';

const router = Router();

router.get('/', getPublicRoutes);
router.get('/:slug', getPublicRouteBySlug);

export default router;
