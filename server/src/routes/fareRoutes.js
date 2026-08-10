import { Router } from 'express';
import { estimateFare } from '../controllers/fareController.js';

const router = Router();

router.post('/estimate', estimateFare);

export default router;
