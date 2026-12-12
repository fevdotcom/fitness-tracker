import { Router } from 'express';
import { getProfile, updateProfile, getDietTargets } from '../controllers/profileController';
import { authMiddleware } from '../middleware/auth';
import { profileValidators } from '../validators/profileValidators';

const router = Router();

router.get('/', authMiddleware, getProfile);
router.put('/', authMiddleware, profileValidators, updateProfile);
router.get('/diet-targets', authMiddleware, getDietTargets);

export default router;
