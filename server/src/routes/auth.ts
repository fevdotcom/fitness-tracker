import { Router } from 'express';
import {
  register,
  login,
  logout,
  me,
  verifyEmail,
  forgotPassword,
  resetPassword,
} from '../controllers/authController';
import { authMiddleware } from '../middleware/auth';
import {
  registerValidators,
  loginValidators,
  verifyEmailValidators,
  forgotPasswordValidators,
  resetPasswordValidators,
} from '../validators/authValidators';

const router = Router();

router.post('/register', registerValidators, register);
router.post('/login', loginValidators, login);
router.post('/logout', logout);
router.get('/me', authMiddleware, me);
router.post('/verify-email', verifyEmailValidators, verifyEmail);
router.post('/forgot-password', forgotPasswordValidators, forgotPassword);
router.post('/reset-password', resetPasswordValidators, resetPassword);

export default router;
